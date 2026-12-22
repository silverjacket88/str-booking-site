import { PAIR_IDS } from "@/lib/stay/config";
import type { CabinResult } from "@/lib/stay/search";
import type { Trip } from "@/lib/stay/trip";

/**
 * A big group books two cabins, one after the other. Once the first is booked,
 * a fresh check shows it as "booked", by them. Remembering which checkouts this
 * browser opened lets us say "now reserve the other one" instead of turning
 * them away halfway through.
 */
const keyFor = (t: Trip) => `pair:${t.checkIn}:${t.checkOut}:${t.guests}`;

export function openedCheckouts(trip: Trip | null): string[] {
  if (!trip || typeof window === "undefined") return [];
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(keyFor(trip)) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id) => PAIR_IDS.includes(id)) : [];
  } catch {
    return [];
  }
}

export function rememberCheckout(trip: Trip, id: string): string[] {
  const next = [...new Set([...openedCheckouts(trip), id])];
  try {
    sessionStorage.setItem(keyFor(trip), JSON.stringify(next));
  } catch {
    // Private mode: the page still works, it just can't remember after a reload.
  }
  return next;
}

/** The cabin still to reserve, when the other one is booked and this browser
 *  opened its checkout. Otherwise undefined. */
export function secondHalf(cabins: CabinResult[], opened: string[]): string | undefined {
  const status = (id: string) => cabins.find((c) => c.id === id)?.status;
  return PAIR_IDS.find(
    (id, i) =>
      status(id) === "open" && status(PAIR_IDS[1 - i]) === "booked" && opened.includes(PAIR_IDS[1 - i])
  );
}

/** Link behind each numbered Reserve button. See app/api/stay/go/route.ts. */
export function pairCheckoutHref(
  trip: Trip,
  id: string,
  share: number,
  opened: string[],
  extra: Record<string, string> = {}
): string {
  const other = PAIR_IDS.find((p) => p !== id)!;
  return `/api/stay/go?${new URLSearchParams({
    propertyId: id,
    checkIn: trip.checkIn,
    checkOut: trip.checkOut,
    guests: String(share),
    party: String(trip.guests),
    ...(opened.includes(other) ? {} : { with: other }),
    ...extra,
  })}`;
}
