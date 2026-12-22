import { siteConfig } from "@/lib/config";
import { properties } from "@/lib/data/properties";
import { MAX_GROUP, MAX_NIGHTS, PAIR_IDS, stayFields } from "@/lib/stay/config";

// Dates are plain yyyy-mm-dd strings everywhere; math is done in UTC so a
// guest's own time zone can never shift a night.

export interface Trip {
  checkIn: string;
  checkOut: string;
  guests: number;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isDate(v: unknown): v is string {
  return (
    typeof v === "string" &&
    DATE_RE.test(v) &&
    !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) &&
    new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) === v
  );
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function nightsBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/** Today at the cabins, not wherever the server or guest is. */
export function todayAtCabins(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

/** Too big for any one cabin, so it needs both cabins in PAIR_IDS. */
export function needsPair(guests: number): boolean {
  return guests > MAX_GROUP;
}

/** How many of the group go in each cabin of the pair, in PAIR_IDS order. */
export function splitPair(guests: number): number[] {
  const first = Math.min(guests, properties.find((p) => p.id === PAIR_IDS[0])!.maxGuests);
  return [first, guests - first];
}

/** Returns a valid trip, or null if anything about it can't be a real stay.
 *  Pass MAX_PARTY as maxGuests only where the two-cabin pair is handled. */
export function parseTrip(
  checkIn: unknown,
  checkOut: unknown,
  guests: unknown,
  maxGuests = MAX_GROUP
): Trip | null {
  if (!isDate(checkIn) || !isDate(checkOut)) return null;
  const nights = nightsBetween(checkIn, checkOut);
  const count = Number(guests);
  if (nights < 1 || nights > MAX_NIGHTS || checkIn < todayAtCabins()) return null;
  if (!Number.isInteger(count) || count < 1 || count > maxGuests) return null;
  return { checkIn, checkOut, guests: count };
}

function fmt(date: string, opts: Intl.DateTimeFormatOptions): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
}

export function shortRange(checkIn: string, checkOut: string): string {
  const sameMonth = checkIn.slice(0, 7) === checkOut.slice(0, 7);
  const from = fmt(checkIn, { month: "short", day: "numeric" });
  const to = fmt(checkOut, sameMonth ? { day: "numeric" } : { month: "short", day: "numeric" });
  return `${from} \u2013 ${to}`;
}

export function longRange(checkIn: string, checkOut: string): string {
  const day: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" };
  return `${fmt(checkIn, day)} to ${fmt(checkOut, { ...day, year: "numeric" })}`;
}

export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

/** One line the waitlist check can read back: "in|out|guests|id,id". */
export function encodeWaitlistKey(trip: Trip, propertyIds: string[]): string {
  return [trip.checkIn, trip.checkOut, trip.guests, propertyIds.join(",")].join("|");
}

const KEY_RE = /^(\d{4}-\d{2}-\d{2})\|(\d{4}-\d{2}-\d{2})\|(\d{1,2})\|(\d+(?:,\d+)*)$/;

export function decodeWaitlistKey(value: unknown): (Trip & { propertyIds: string[] }) | null {
  const m = typeof value === "string" ? value.trim().match(KEY_RE) : null;
  if (!m) return null;
  return { checkIn: m[1], checkOut: m[2], guests: Number(m[3]), propertyIds: m[4].split(",") };
}

/**
 * The email photo panel for exactly these cabins. Files live in public/stay/email,
 * named by property id in site order (River, Sunset, WTH), one per combination, so a
 * guest only ever sees the photos of the cabins named in their email.
 */
export function tripPhoto(cabinIds: string[]): string {
  const slug = properties.filter((p) => cabinIds.includes(p.id)).map((p) => p.id).join("-");
  return new URL(`/stay/email/${slug || "dawn"}.jpg`, siteConfig.url).toString();
}

/** The trip details GHL emails merge in. */
export function tripFields(trip: Trip, cabinNames: string, src: string, cabinIds: string[]): Record<string, string> {
  // /stay handles one cabin at a time, so big groups go to the pair on /cabins.
  const pair = needsPair(trip.guests);
  const link = new URL(pair ? "/cabins" : "/stay", siteConfig.url);
  link.search = new URLSearchParams({
    [pair ? "checkIn" : "in"]: trip.checkIn,
    [pair ? "checkOut" : "out"]: trip.checkOut,
    guests: String(trip.guests),
    src,
  }).toString();
  return {
    [stayFields.dates]: longRange(trip.checkIn, trip.checkOut),
    [stayFields.guests]: String(trip.guests),
    [stayFields.cabins]: cabinNames,
    [stayFields.link]: link.toString(),
    [stayFields.photo]: tripPhoto(cabinIds),
  };
}
