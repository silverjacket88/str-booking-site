/**
 * OwnerRez PMS adapter — REAL INTEGRATION, verified against OwnerRez's live
 * API reference at https://api.ownerrez.com (checked directly, not guessed).
 *
 * Setup checklist:
 *  1. In OwnerRez: Settings -> Developer / API Settings -> "Generate New
 *     Token" under Personal Access Tokens.
 *  2. Auth is HTTP Basic: username = your OwnerRez account EMAIL,
 *     password = that Personal Access Token. (Not two separate "API key +
 *     token" values — just your email and the one token.)
 *  3. Map each listing's OwnerRez `property_id` to the `id` field on the
 *     objects in `lib/data/properties.ts` (or fetch properties directly
 *     from OwnerRez via `listPropertyIds` and drop the local sample data
 *     once you're live).
 *  4. Payments: don't collect card numbers on this site. OwnerRez's API
 *     does support POST /v2/bookings directly, but confirm with OwnerRez
 *     how payment capture works for API-created bookings before relying
 *     on it — the safer default (what `createBooking` does below) is to
 *     deep-link to OwnerRez's own hosted checkout, which keeps this app
 *     out of PCI scope entirely.
 *
 * Endpoints/fields below match OwnerRez's own interactive docs as of this
 * writing (https://api.ownerrez.com/help/v2/...). Re-check there if
 * anything starts returning unexpected shapes — this is a real third-party
 * API and can change.
 */

import {
  BookingConfirmation,
  BookingRequest,
  DayRate,
  PmsAdapter,
  Quote,
  QuoteRequest,
} from "@/lib/pms/types";

const OWNERREZ_BASE_URL = "https://api.ownerrez.com";

/**
 * OwnerRez returns structured validation errors, e.g. requesting a quote
 * for dates that conflict with an existing booking returns HTTP 400 with
 * `{ code: "validation_failed", messages: ["The arrival and departure
 * dates conflict with existing bookings.", ...] }`. Confirmed against a
 * real account — this is real API behavior, not a guess.
 */
class OwnerRezApiError extends Error {
  status: number;
  messages?: string[];

  constructor(status: number, body: string) {
    let messages: string[] | undefined;
    try {
      const parsed = JSON.parse(body);
      if (Array.isArray(parsed.messages)) messages = parsed.messages;
    } catch {
      // Body wasn't JSON (or didn't have `messages`) — fall through with
      // just the raw body in the error message below.
    }
    super(messages ? messages.join(" ") : `OwnerRez API ${status}: ${body}`);
    this.status = status;
    this.messages = messages;
  }
}

function authHeader(): string {
  const email = process.env.OWNERREZ_ACCOUNT_EMAIL;
  const token = process.env.OWNERREZ_PERSONAL_ACCESS_TOKEN;
  if (!email || !token) {
    throw new Error(
      "OWNERREZ_ACCOUNT_EMAIL / OWNERREZ_PERSONAL_ACCESS_TOKEN are not set. Add them to .env.local before using the OwnerRez adapter."
    );
  }
  const basic = Buffer.from(`${email}:${token}`).toString("base64");
  return `Basic ${basic}`;
}

export async function ownerRezFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${OWNERREZ_BASE_URL}${path}`, {
    ...init,
    headers: {
      Authorization: authHeader(),
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init?.headers,
    },
    // Availability/pricing changes constantly — don't let Next.js cache it.
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new OwnerRezApiError(res.status, body);
  }

  return res.json() as Promise<T>;
}

function nightsBetween(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}

// --- Shapes below match OwnerRez's documented models -----------------

interface PropertyViewModel {
  id: number;
  [key: string]: unknown;
}

interface PageableListOfPropertyViewModel {
  count: number;
  items: PropertyViewModel[];
}

interface CalendarDayModel {
  date: string;
  status: "available" | "booked" | "blocked" | "gap" | "unavailable";
  rate?: { amount: number; rent: number; is_spot_rate: boolean };
  rules?: {
    min_nights?: number;
    max_nights?: number;
    is_stay_disallowed?: boolean;
    is_arrival_disallowed?: boolean;
    is_departure_disallowed?: boolean;
  };
  booking_id?: number;
}

interface CalendarPropertyModel {
  currency_code: string;
  days: CalendarDayModel[];
}

export interface QuoteChargeModel {
  type: "rent" | "surcharge" | "tax" | "tax_other" | "surcharge_other";
  description?: string;
  amount: number;
  is_taxable: boolean;
  rate: number;
  rate_is_percent: boolean;
}

interface QuoteViewModel {
  arrival: string;
  departure: string;
  property_id: number;
  charges: QuoteChargeModel[];
}

// All 3 cabins share ONE widget definition in OwnerRez (Settings -> Widgets
// -> "Booking/Inquiry", which is where the custom CSS/logo is configured) —
// only the propertyKey differs per cabin, read from OwnerRez's own "Generate
// Code" tool for each property. Exported so the /book embed page (see
// app/book/[propertyId]/page.tsx) can render OwnerRez's official widget.js
// embed with the same ids.
export const OWNERREZ_WIDGET_ID = "27897ef225cd464eb791fbeda7b32845";
export const OWNERREZ_PROPERTY_KEYS: Record<string, string> = {
  "411998": "2e573ca29680483b956f01634ee15081",
  "480455": "6e8229a102f94317a7eb02acceb90675",
  "361555": "4a53f63795f04414b14eb3d6bb6b5b0c",
};

/**
 * Raw OwnerRez quote charges for a stay, or null if the dates aren't
 * available/bookable. Exposed separately from `getQuote` (which flattens
 * charges into display-ready line items) because the direct-vs-channel
 * price comparison feature needs the structured per-charge detail
 * (is_taxable, rate, rate_is_percent) to recompute channel markup math -
 * see lib/pricing/channelMarkup.ts.
 */
export async function getQuoteCharges(
  request: QuoteRequest
): Promise<{ charges: QuoteChargeModel[]; nights: number } | null> {
  const nights = nightsBetween(request.checkIn, request.checkOut);
  try {
    const data = await ownerRezFetch<QuoteViewModel>("/v2/quotes", {
      method: "POST",
      body: JSON.stringify({
        property_id: Number(request.propertyId),
        arrival: request.checkIn,
        departure: request.checkOut,
        adults: request.guests,
        generate_charges: true,
        test: true,
      }),
    });
    return { charges: data.charges, nights };
  } catch {
    return null;
  }
}

export const ownerRezPmsAdapter: PmsAdapter = {
  async listPropertyIds() {
    const data = await ownerRezFetch<PageableListOfPropertyViewModel>(
      "/v2/properties"
    );
    return data.items.map((p) => String(p.id));
  },

  async getAvailability(propertyId, startDate, endDate) {
    // GET /v2/calendar/{property_id}?from=&to= — each entry is one night.
    // Nights outside the booking window or without data are simply
    // omitted from `days`, so a missing date here doesn't mean "blocked."
    const data = await ownerRezFetch<CalendarPropertyModel>(
      `/v2/calendar/${propertyId}?from=${startDate}&to=${endDate}`
    );

    return (data.days ?? []).map(
      (d): DayRate => ({
        date: d.date,
        available: d.status === "available",
        minStayNights: d.rules?.min_nights ?? 1,
        price: d.rate?.amount ?? null,
      })
    );
  },

  async getQuote(request: QuoteRequest): Promise<Quote> {
    const nights = nightsBetween(request.checkIn, request.checkOut);

    try {
      // POST /v2/quotes — the response has no single "total" field; it
      // returns a `charges` array (rent/surcharge/tax line items) that we
      // sum ourselves. Confirmed against a real account: requesting a
      // conflicting/invalid date range returns HTTP 400 with a structured
      // `messages` array (see OwnerRezApiError above), caught below and
      // surfaced as `unavailableReason`.
      //
      // `test: true` because `guest_id` is otherwise required (per
      // OwnerRez's own /v2/quotes docs) and we don't have a guest yet at
      // this point — this call is only a non-binding price preview. A test
      // quote is still validated and priced, just not persisted. The real
      // booking/checkout happens separately on OwnerRez's own hosted
      // widget (see createBooking below), which collects guest info itself.
      const data = await ownerRezFetch<QuoteViewModel>("/v2/quotes", {
        method: "POST",
        body: JSON.stringify({
          property_id: Number(request.propertyId),
          arrival: request.checkIn,
          departure: request.checkOut,
          adults: request.guests,
          generate_charges: true,
          discount_code: request.discountCode,
          test: true,
        }),
      });

      const total = data.charges.reduce((sum, c) => sum + c.amount, 0);
      const rentTotal = data.charges
        .filter((c) => c.type === "rent")
        .reduce((sum, c) => sum + c.amount, 0);

      const lineItems = data.charges.map((c) => ({
        label: c.description || c.type,
        amount: c.amount,
      }));

      return {
        propertyId: request.propertyId,
        checkIn: request.checkIn,
        checkOut: request.checkOut,
        nights,
        nightlyAverage: nights > 0 ? Math.round(rentTotal / nights) : 0,
        lineItems,
        total,
        currency: "USD",
        available: true,
      };
    } catch (err) {
      return {
        propertyId: request.propertyId,
        checkIn: request.checkIn,
        checkOut: request.checkOut,
        nights,
        nightlyAverage: 0,
        lineItems: [],
        total: 0,
        currency: "USD",
        available: false,
        unavailableReason:
          err instanceof Error ? err.message : "Unable to price this stay.",
      };
    }
  },

  async createBooking(request: BookingRequest): Promise<BookingConfirmation> {
    // Same-tab redirect to OwnerRez's own hosted widget PAGE (`view=form`),
    // not the bare widget URL. That `view=form` wrapper page loads its own
    // copy of widget.js around the actual form (which lives in a nested
    // iframe), and widget.js is what catches the form's "checkout ready"
    // postMessage and completes `window.top.location = url`. The bare URL
    // (what this used to point to) has nothing to catch that message, so
    // checkout hangs forever on "Booking prepared!" — confirmed by testing
    // both this exact URL shape AND OwnerRez's own reference customer site
    // (getawayandstay.com, which uses this identical `view=form` pattern)
    // side by side against the bare URL.
    const propertyKey = OWNERREZ_PROPERTY_KEYS[request.propertyId];
    if (!propertyKey) {
      throw new Error(
        `No OwnerRez propertyKey configured for property ${request.propertyId}. Add it to OWNERREZ_PROPERTY_KEYS in lib/pms/ownerrez.ts.`
      );
    }

    const widgetUrl = new URL(`https://app.ownerrez.com/widgets/${OWNERREZ_WIDGET_ID}`);
    widgetUrl.searchParams.set("view", "form");
    widgetUrl.searchParams.set("propertyKey", propertyKey);
    widgetUrl.searchParams.set("or_arrival", request.checkIn);
    widgetUrl.searchParams.set("or_departure", request.checkOut);
    widgetUrl.searchParams.set("or_adults", String(request.guests));
    if (request.discountCode) widgetUrl.searchParams.set("or_code", request.discountCode);

    return {
      bookingId: widgetUrl.toString(),
      status: "pending_payment",
      confirmationCode: "REDIRECT",
    };
  },
};
