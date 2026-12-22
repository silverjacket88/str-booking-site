import { properties } from "@/lib/data/properties";
import { OWNERREZ_PROPERTY_KEYS, OWNERREZ_WIDGET_ID, ownerRezFetch } from "@/lib/pms/ownerrez";
import { PAIR_IDS, stayOffer } from "@/lib/stay/config";
import { Trip, addDays, needsPair, nightsBetween, todayAtCabins } from "@/lib/stay/trip";

/**
 * open      - bookable right now for these exact dates
 * rule      - dates are free but break a stay rule (e.g. minimum nights)
 * booked    - at least one night is taken or blocked
 * too_small - the group is larger than the cabin allows
 */
export type CabinStatus = "open" | "rule" | "booked" | "too_small";

export interface CabinResult {
  id: string;
  status: CabinStatus;
  reason?: string;
}

export interface Alternative {
  checkIn: string;
  checkOut: string;
  cabins: string[];
}

interface SearchItem {
  id: number;
  rule_violations?: string[];
}

async function freeCabins(checkIn: string, checkOut: string): Promise<Map<string, string[]>> {
  const q = new URLSearchParams({
    available_from: checkIn,
    available_to: checkOut,
    evaluate_rules: "true",
    limit: "100",
  });
  // OwnerRez leaves `items` out completely when nothing is free.
  const data = await ownerRezFetch<{ items?: SearchItem[] }>(`/v2/propertysearch?${q}`);
  return new Map((data.items ?? []).map((i) => [String(i.id), i.rule_violations ?? []]));
}

/** Live status of every cabin. Throws if OwnerRez can't be reached: a failed
 *  check must never look like "sold out". For a group that needs the pair, each
 *  of those two cabins gets its own status and the group needs both open. */
export async function checkCabins(trip: Trip): Promise<CabinResult[]> {
  const free = await freeCabins(trip.checkIn, trip.checkOut);
  return properties.map((p): CabinResult => {
    const fits = needsPair(trip.guests) ? PAIR_IDS.includes(p.id) : trip.guests <= p.maxGuests;
    if (!fits) return { id: p.id, status: "too_small" };
    const violations = free.get(p.id);
    if (!violations) return { id: p.id, status: "booked" };
    if (violations.length) return { id: p.id, status: "rule", reason: violations.join(" ") };
    return { id: p.id, status: "open" };
  });
}

interface CalendarNight {
  date: string;
  status: string;
  rules?: {
    min_nights?: number;
    max_nights?: number;
    is_arrival_disallowed?: boolean;
    is_departure_disallowed?: boolean;
    is_stay_disallowed?: boolean;
  };
}

export function stayFits(nights: Map<string, CalendarNight>, checkIn: string, count: number): boolean {
  const first = nights.get(checkIn);
  if (!first || first.rules?.is_arrival_disallowed) return false;
  if ((first.rules?.min_nights ?? 1) > count || (first.rules?.max_nights ?? 999) < count) return false;
  if (nights.get(addDays(checkIn, count))?.rules?.is_departure_disallowed) return false;
  for (let i = 0; i < count; i++) {
    const n = nights.get(addDays(checkIn, i));
    if (!n || n.status !== "available" || n.rules?.is_stay_disallowed) return false;
  }
  return true;
}

/** True when this group can book now: any open cabin, or both of the pair. */
export function canBook(trip: Trip, cabins: CabinResult[]): boolean {
  const open = cabins.filter((c) => c.status === "open").length;
  return needsPair(trip.guests) ? open === PAIR_IDS.length : open > 0;
}

/** Same number of nights, as close as possible to what they asked for.
 *  With onlyId, looks at that one cabin (a guest on its own page). */
export async function findAlternatives(
  trip: Trip,
  { windowDays = 14, max = 2, onlyId }: { windowDays?: number; max?: number; onlyId?: string } = {}
): Promise<Alternative[]> {
  const count = nightsBetween(trip.checkIn, trip.checkOut);
  const today = todayAtCabins();
  const earliest = addDays(trip.checkIn, -windowDays);
  const from = earliest > today ? earliest : addDays(today, 1);
  const to = addDays(trip.checkOut, windowDays);
  const pair = needsPair(trip.guests);
  const fits = properties.filter((p) =>
    pair ? PAIR_IDS.includes(p.id) : p.maxGuests >= trip.guests && (!onlyId || p.id === onlyId)
  );

  const calendars = await Promise.all(
    fits.map(async (p) => {
      const data = await ownerRezFetch<{ days?: CalendarNight[] }>(
        `/v2/calendar/${p.id}?from=${from}&to=${to}`
      );
      return new Map((data.days ?? []).map((d) => [d.date, d]));
    })
  );

  const found: string[] = [];
  for (let off = 1; off <= windowDays && found.length < max; off++) {
    for (const shift of [off, -off]) {
      const checkIn = addDays(trip.checkIn, shift);
      if (checkIn < from || found.length >= max) continue;
      const works = (nights: Map<string, CalendarNight>) => stayFits(nights, checkIn, count);
      if (pair ? calendars.every(works) : calendars.some(works)) found.push(checkIn);
    }
  }

  // The calendar feed can lag, so confirm each one before offering it.
  const checked = await Promise.all(
    found.map(async (checkIn): Promise<Alternative> => {
      const checkOut = addDays(checkIn, count);
      const results = await checkCabins({ ...trip, checkIn, checkOut });
      return {
        checkIn,
        checkOut,
        cabins: results
          .filter((r) => r.status === "open" && (!onlyId || r.id === onlyId))
          .map((r) => r.id),
      };
    })
  );
  return checked.filter((a) => a.cabins.length >= (pair ? PAIR_IDS.length : 1)).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
}

export function checkoutUrl(propertyId: string, trip: Trip, code?: string): string {
  const url = new URL(`https://app.ownerrez.com/widgets/${OWNERREZ_WIDGET_ID}`);
  url.searchParams.set("view", "form"); // see createBooking in lib/pms/ownerrez.ts
  url.searchParams.set("propertyKey", OWNERREZ_PROPERTY_KEYS[propertyId]);
  url.searchParams.set("or_arrival", trip.checkIn);
  url.searchParams.set("or_departure", trip.checkOut);
  url.searchParams.set("or_adults", String(trip.guests));
  if (code) url.searchParams.set("or_code", code);
  return url.toString();
}

async function quoteTotal(propertyId: string, trip: Trip, code?: string): Promise<number> {
  const data = await ownerRezFetch<{ charges: { amount: number }[] }>("/v2/quotes", {
    method: "POST",
    body: JSON.stringify({
      property_id: Number(propertyId),
      arrival: trip.checkIn,
      departure: trip.checkOut,
      adults: trip.guests,
      generate_charges: true,
      validate_rules: true,
      discount_code: code,
      test: true, // priced and validated, never saved
    }),
  });
  return data.charges.reduce((sum, c) => sum + c.amount, 0);
}

/** OwnerRez ignores a code that doesn't exist or doesn't qualify, without an
 *  error. Pricing the stay both ways is the only honest way to know. */
export async function codeLowersPrice(propertyId: string, trip: Trip): Promise<boolean> {
  const [plain, discounted] = await Promise.all([
    quoteTotal(propertyId, trip),
    quoteTotal(propertyId, trip, stayOffer.code),
  ]);
  return discounted < plain - 0.5;
}

/** The code to pass to checkout, or undefined when the guest does better without
 *  it. SMOKIES10 replaces every automatic discount, so on a last-minute stay
 *  sending it could raise the price. If pricing can't be read, keep the code:
 *  the guest may have been promised it. */
export async function codeToSend(propertyId: string, trip: Trip): Promise<string | undefined> {
  const helps = await codeLowersPrice(propertyId, trip).catch((err) => {
    console.error("Checkout code pricing failed:", err);
    return true;
  });
  return helps ? stayOffer.code : undefined;
}
