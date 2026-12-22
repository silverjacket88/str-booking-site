"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import WaitlistForm from "@/components/WaitlistForm";
import { siteConfig } from "@/lib/config";
import { properties } from "@/lib/data/properties";
import { MAX_PARTY, PAIR_IDS, stayPhotos } from "@/lib/stay/config";
import { openedCheckouts, pairCheckoutHref, rememberCheckout, secondHalf } from "@/lib/stay/pairProgress";
import type { Alternative, CabinResult } from "@/lib/stay/search";
import { Trip, plural, shortRange, splitPair } from "@/lib/stay/trip";

const pair = PAIR_IDS.map((id) => properties.find((p) => p.id === id)!);

/** Groups of 13 to 20: two cabins across the street from each other, shown as
 *  photo + photo so it's obvious the group gets both. */
export default function PairCard({
  guests,
  trip,
  cabins,
  alternatives,
  onPickDates,
}: {
  guests: number;
  trip: Trip | null;
  cabins: CabinResult[] | null; // null until a live check has come back
  alternatives: Alternative[];
  onPickDates: (checkIn: string, checkOut: string) => void;
}) {
  const [opened, setOpened] = useState(() => openedCheckouts(trip));
  const split = splitPair(guests);
  const statuses = pair.map((p) => cabins?.find((c) => c.id === p.id));
  const booked = pair.filter((_, i) => statuses[i]?.status === "booked");
  const reasons = [...new Set(statuses.map((s) => s?.reason).filter(Boolean))];
  const bothOpen = statuses.every((s) => s?.status === "open");
  const half = cabins ? secondHalf(cabins, opened) : undefined;
  const toReserve = half ? pair.filter((p) => p.id === half) : pair;
  const range = trip ? shortRange(trip.checkIn, trip.checkOut) : "";
  const stay = trip ? `checkIn=${trip.checkIn}&checkOut=${trip.checkOut}` : "";

  return (
    <section className="mt-6 max-w-3xl overflow-hidden rounded-lg border border-line bg-paper">
      <div className="p-5 sm:p-6">
        <h2 className="font-display text-2xl text-ink sm:text-3xl">
          {guests} guests? Take both cabins.
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          They&apos;re right across the street from each other.
        </p>
      </div>

      <div className="relative grid grid-cols-2 gap-1">
        {pair.map((p, i) => (
            <Link
              key={p.id}
              href={`/cabins/${p.slug}${stay ? `?${stay}&guests=${split[i]}` : ""}`}
              className="relative block aspect-square sm:aspect-[4/3]"
              aria-label={`See ${p.name}`}
            >
              <Image
                src={stayPhotos[p.id].src}
                alt={stayPhotos[p.id].alt}
                fill
                sizes="(min-width: 768px) 384px, 50vw"
                className="object-cover"
              />
              {(statuses[i]?.status === "booked" || statuses[i]?.status === "open") && (
                <span
                  className={`absolute right-2 top-2 rounded-full px-3 py-1 text-xs font-medium shadow-sm ${
                    statuses[i]?.status === "booked"
                      ? "bg-booked text-white"
                      : "bg-open text-white"
                  }`}
                >
                  {statuses[i]?.status === "booked" ? "Booked" : "Open"}
                </span>
              )}
            </Link>
        ))}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-paper bg-forest text-cream sm:h-20 sm:w-20"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-10 sm:w-10" fill="none">
            <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1 text-center">
        {pair.map((p) => (
          <div key={p.id} className="px-2 py-4">
            <p className="font-display text-2xl text-ink sm:text-3xl">Sleeps {p.maxGuests}</p>
            <p className="mt-1 text-sm font-medium text-ink">{p.name}</p>
            <p className="mt-0.5 text-xs text-ink-soft">
              {p.bedrooms} bedrooms · From ${p.basePrice} / night
            </p>
          </div>
        ))}
      </div>
      <p className="bg-cream-dark px-4 py-3 text-center font-display text-xl text-ink">
        Together: sleeps {MAX_PARTY}
      </p>

      <div className="p-5 text-sm text-ink-soft sm:p-6">
        {!trip ? (
          <p className="text-base text-ink">
            Pick your dates above and we&apos;ll check both cabins live.
          </p>
        ) : !cabins ? null : bothOpen || half ? (
          <>
            <p className="font-display text-2xl text-ink">
              {half ? `One more to go for ${range}` : `Both are open ${range}`}
            </p>
            {half ? (
              <p className="mt-2">
                If you just booked {booked[0].name}, reserve{" "}
                <strong className="text-ink">{toReserve[0].name}</strong> now to fit your whole
                group.
              </p>
            ) : (
              <p className="mt-2">
                This takes <strong className="text-ink">two bookings, one for each cabin</strong>,
                so reserve both. Each has its own checkout and cleaning fee.
              </p>
            )}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {toReserve.map((p) => {
                const i = pair.indexOf(p);
                return (
                <a
                  key={p.id}
                  href={pairCheckoutHref(trip, p.id, split[i], opened)}
                  target="_blank"
                  rel="noopener"
                  onClick={() => setOpened(rememberCheckout(trip, p.id))}
                  className="flex items-center gap-3 rounded-lg bg-forest px-4 py-3 text-cream transition-colors hover:bg-forest-dark"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-lg font-semibold text-forest-dark">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-medium">Reserve {p.name}</span>
                    <span className="block text-xs text-cream/80">
                      {opened.includes(p.id)
                        ? "Opened in a new tab"
                        : `for ${plural(split[i], "guest")}`}
                    </span>
                  </span>
                </a>
                );
              })}
            </div>
            {opened.length === 1 && !half && (
              <p role="status" className="mt-3 rounded-lg bg-forest/10 p-3 text-forest-dark">
                Finished that one? Come back here and reserve{" "}
                {pair.find((p) => !opened.includes(p.id))!.name} too. You need both.
              </p>
            )}
            <p className="mt-4">
              Rather have us set up both? Call{" "}
              <a href={`tel:+${siteConfig.whatsappNumber}`} className="underline hover:text-forest">
                {siteConfig.supportPhoneDisplay}
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <p className="font-display text-2xl text-ink">
              {booked.length === 2
                ? `Both are booked ${range}`
                : booked.length === 1
                  ? `${booked[0].name} is booked ${range}`
                  : `${range} needs a small change`}
            </p>
            {booked.length === 1 && (
              <p className="mt-2">A group of {guests} needs both cabins on the same nights.</p>
            )}
            {booked.length === 0 && (
              <p className="mt-2">
                {reasons.join(" ")} Pick different dates above and we&apos;ll check again.
              </p>
            )}
            {alternatives.length > 0 && (
              <>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide">
                  Alternate dates for both cabins
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {alternatives.map((a) => (
                    <button
                      key={a.checkIn}
                      type="button"
                      onClick={() => onPickDates(a.checkIn, a.checkOut)}
                      className="rounded-full border border-forest px-4 py-2 font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
                    >
                      {shortRange(a.checkIn, a.checkOut)}
                    </button>
                  ))}
                </div>
              </>
            )}
            {booked.length > 0 && (
              <div className="mt-6 border-t border-line pt-4">
                <p className="font-medium text-ink">
                  Set on these dates? We&apos;ll tell you when both cabins are open.
                </p>
                <WaitlistForm trip={trip} propertyIds={PAIR_IDS} />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
