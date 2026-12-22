"use client";

import { useEffect, useRef, useState } from "react";
import { Property } from "@/lib/types";
import { BookingConfirmation, Quote } from "@/lib/pms/types";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import BookedOptions from "@/components/BookedOptions";
import { siteConfig } from "@/lib/config";
import type { Alternative, CabinResult } from "@/lib/stay/search";
import type { Trip } from "@/lib/stay/trip";

/** quote: this cabin is open. options: it isn't, here's what is.
 *  error: we couldn't tell, which must never read as "booked". */
type Result =
  | { kind: "quote"; quote: Quote }
  | {
      kind: "options";
      cabins: CabinResult[];
      alternatives: Alternative[];
      offer: { code: string; percentOff: number } | null;
    }
  | { kind: "error" };

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

async function checkStay(propertyId: string, trip: Trip, switched: boolean): Promise<Result> {
  const query = `propertyId=${propertyId}&checkIn=${trip.checkIn}&checkOut=${trip.checkOut}&guests=${trip.guests}`;
  try {
    const priced = await fetch(`/api/quote?${query}${switched ? "&offer=1" : ""}`);
    const quote: Quote | null = priced.ok ? await priced.json() : null;
    if (quote?.available) return { kind: "quote", quote };

    // No price can mean booked, a stay rule, or a hiccup. Ask which.
    const res = await fetch(`/api/stay/search?${query}`);
    if (!res.ok) return { kind: "error" };
    const data: Omit<Extract<Result, { kind: "options" }>, "kind"> = await res.json();
    const here = data.cabins.find((c) => c.id === propertyId);
    if (!here || here.status === "open") return { kind: "error" };
    return { kind: "options", ...data };
  } catch {
    return { kind: "error" };
  }
}

export default function BookingPanel({
  property,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  switched = false,
}: {
  property: Property;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  /** Their first-choice cabin was booked, so the code applies here if it helps. */
  switched?: boolean;
}) {
  const [checkIn, setCheckIn] = useState(initialCheckIn ?? "");
  const [checkOut, setCheckOut] = useState(initialCheckOut ?? "");
  const [guests, setGuests] = useState(
    Math.max(1, Math.min(property.maxGuests, initialGuests ?? 2))
  );
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [attempt, setAttempt] = useState(0); // bumped to check the same dates again
  const [calendarKey, setCalendarKey] = useState(0); // bumped to jump to the picked month

  const hasDates = Boolean(checkIn && checkOut);
  const requestKey = hasDates ? `${checkIn}-${checkOut}-${guests}-${attempt}` : "";

  const [checked, setChecked] = useState<{ key: string; result: Result } | null>(null);
  const result = hasDates && checked?.key === requestKey ? checked.result : null;
  const quote = result?.kind === "quote" ? result.quote : null;

  useEffect(() => {
    if (!hasDates) return;
    let cancelled = false;
    checkStay(property.id, { checkIn, checkOut, guests }, switched).then((next) => {
      if (!cancelled) setChecked({ key: requestKey, result: next });
    });
    return () => {
      cancelled = true;
    };
  }, [hasDates, requestKey, checkIn, checkOut, guests, property.id, switched]);

  // The answer lands under the calendar, often out of sight, so slide to it once
  // per set of dates. Changing guests doesn't move the page.
  const answer = useRef<HTMLDivElement>(null);
  const shownFor = useRef("");
  useEffect(() => {
    const el = answer.current;
    const dates = `${checkIn}-${checkOut}`;
    if (!result || !el || shownFor.current === dates) return;
    shownFor.current = dates;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = calm ? "auto" : "smooth";
    const box = el.closest("#book");
    if (box && box.scrollHeight > box.clientHeight + 1 && getComputedStyle(box).overflowY === "auto") {
      // Computers: the booking box scrolls inside itself.
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top;
      box.scrollTo({ top: box.scrollTop + top, behavior });
    } else if (el.getBoundingClientRect().top > window.innerHeight * 0.6) {
      el.scrollIntoView({ block: "start", behavior });
    }
  }, [result, checkIn, checkOut]);

  function pickDates(nextIn: string, nextOut: string) {
    setCheckIn(nextIn);
    setCheckOut(nextOut);
    setConfirmation(null);
  }

  function changeGuests(next: number) {
    setGuests(next);
    setConfirmation(null);
  }

  async function handleReserve() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: property.id,
          checkIn,
          checkOut,
          guests,
          offer: quote?.offer?.code,
        }),
      });
      if (res.ok) setConfirmation(await res.json());
      else if (res.status === 409) setAttempt((n) => n + 1); // just taken: show what's open
      else setChecked({ key: requestKey, result: { kind: "error" } });
    } catch {
      setChecked({ key: requestKey, result: { kind: "error" } });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-lg border border-line/60 bg-paper p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Check-in</p>
      <p className="font-display text-lg text-ink">{checkIn || "-"}</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">
        Check-out
      </p>
      <p className="font-display text-lg text-ink">{checkOut || "-"}</p>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Guests</p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => changeGuests(Math.max(1, guests - 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink"
            aria-label="Decrease guests"
          >
            −
          </button>
          <span className="w-4 text-center text-sm text-ink">{guests}</span>
          <button
            type="button"
            onClick={() => changeGuests(Math.min(property.maxGuests, guests + 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink"
            aria-label="Increase guests"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-6">
        <AvailabilityCalendar
          key={calendarKey}
          propertyId={property.id}
          checkIn={checkIn}
          checkOut={checkOut}
          onSelect={pickDates}
        />
      </div>

      <div
        ref={answer}
        className="mt-6 scroll-mt-24 border-t border-line pt-6"
        aria-live="polite"
      >
        {!hasDates ? (
          <p className="text-sm text-ink-soft">Select dates to see pricing.</p>
        ) : !result ? (
          <p className="text-sm text-ink-soft">Checking your dates…</p>
        ) : result.kind === "error" ? (
          <div className="text-sm text-ink-soft">
            <p>
              We couldn&apos;t reach the live calendar. Your dates may still be open. Try again, or
              call{" "}
              <a href={`tel:+${siteConfig.whatsappNumber}`} className="underline hover:text-forest">
                {siteConfig.supportPhoneDisplay}
              </a>{" "}
              and we&apos;ll check for you.
            </p>
            <button
              type="button"
              onClick={() => setAttempt((n) => n + 1)}
              className="mt-3 rounded-full border border-forest px-4 py-2 font-medium text-forest hover:bg-forest hover:text-cream"
            >
              Try again
            </button>
          </div>
        ) : result.kind === "options" ? (
          <BookedOptions
            key={requestKey}
            property={property}
            trip={{ checkIn, checkOut, guests }}
            cabins={result.cabins}
            alternatives={result.alternatives}
            offer={result.offer}
            onPickDates={(a, b) => {
              pickDates(a, b);
              setCalendarKey((n) => n + 1);
            }}
          />
        ) : quote ? (
          <div>
            <div className="space-y-2 text-sm text-ink-soft">
              {quote.lineItems.map((item) => (
                <div key={item.label} className="flex justify-between">
                  <span>{item.label}</span>
                  <span>{money(item.amount)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between border-t border-line pt-3 font-medium text-ink">
              <span>Total</span>
              <span>{money(quote.total)}</span>
            </div>
            {quote.offer && (
              <p className="mt-3 rounded-lg bg-open px-4 py-3 text-sm text-white">
                <strong>{quote.offer.percentOff}% off* is included.</strong> {quote.offer.code} goes
                with you to checkout.
                <span className="mt-1 block text-xs text-white/85">
                  *Valid on select dates only. Not valid on holidays or in high season. Your dates
                  qualify. Replaces any other discount.
                </span>
              </p>
            )}
          </div>
        ) : null}
      </div>

      {confirmation && confirmation.confirmationCode === "REDIRECT" ? (
        <div className="mt-6 rounded-lg bg-forest/10 p-4 text-sm text-forest-dark">
          {/* Same-tab navigation, not a popup or iframe - a plain
              top-level page navigating itself normally, so none of the
              cross-origin iframe navigation restrictions that broke the
              embedded version apply here. */}
          <a
            href={confirmation.bookingId}
            className="mt-3 inline-block w-full rounded-lg bg-forest px-5 py-2.5 text-center text-sm font-medium text-cream hover:bg-forest-dark"
          >
            Continue to secure checkout →
          </a>
        </div>
      ) : confirmation ? (
        <div className="mt-6 rounded-lg bg-forest/10 p-4 text-sm text-forest-dark">
          <p className="font-medium">Request received.</p>
          <p className="mt-1">
            Confirmation reference:{" "}
            <span className="font-mono">{confirmation.confirmationCode}</span>. We&apos;ll be
            in touch shortly to finalize payment.
          </p>
        </div>
      ) : result?.kind === "options" ? null : (
        <button
          type="button"
          disabled={!quote?.available || submitting}
          onClick={handleReserve}
          className="mt-6 w-full rounded-lg bg-forest px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Preparing…" : "Reserve"}
        </button>
      )}

      <div className="mt-6 rounded-lg border border-line/60 p-4 text-xs text-ink-soft">
        <p className="font-medium text-ink">Lowest price, guaranteed.</p>
        <p className="mt-1">
          Same home, same dates, less money - no platform fees added on top like Airbnb or
          Vrbo. Find these dates cheaper elsewhere and we&apos;ll match it.
        </p>
      </div>
    </div>
  );
}
