"use client";

import Image from "next/image";
import Link from "next/link";
import WaitlistForm from "@/components/WaitlistForm";
import { properties } from "@/lib/data/properties";
import { stayPhotos } from "@/lib/stay/config";
import type { Alternative, CabinResult } from "@/lib/stay/search";
import { Trip, shortRange } from "@/lib/stay/trip";
import { Property } from "@/lib/types";

/** Shown on a cabin's page when that cabin can't take the dates: other open
 *  cabins first, then nearby dates here, then the waitlist. */
export default function BookedOptions({
  property,
  trip,
  cabins,
  alternatives,
  offer,
  onPickDates,
}: {
  property: Property;
  trip: Trip;
  cabins: CabinResult[];
  alternatives: Alternative[];
  offer: { code: string; percentOff: number } | null;
  onPickDates: (checkIn: string, checkOut: string) => void;
}) {
  const here = cabins.find((c) => c.id === property.id);
  const others = properties.filter((p) => cabins.some((c) => c.id === p.id && c.status === "open"));
  const range = shortRange(trip.checkIn, trip.checkOut);
  const query = `checkIn=${trip.checkIn}&checkOut=${trip.checkOut}&guests=${trip.guests}${offer ? "&offer=1" : ""}`;
  const heading = "text-xs font-semibold uppercase tracking-wide text-ink-soft";

  return (
    <div className="space-y-6">
      {here?.status === "rule" ? (
        <p className="text-sm text-ink">
          <span className="font-display text-lg">These nights are free, with one catch.</span>
          <span className="mt-1 block text-ink-soft">
            {here.reason} Pick different dates above and we&apos;ll check again.
          </span>
        </p>
      ) : (
        <p className="text-sm text-ink">
          <span className="font-display text-lg">
            {property.name} is booked {range}.
          </span>
        </p>
      )}

      {others.length > 0 && (
        <div>
          <p className={heading}>Open for your dates</p>
          {offer && (
            <p className="mt-2 rounded-lg bg-open px-4 py-3 text-sm text-white">
              <strong className="block text-base">
                Book one of these instead and take {offer.percentOff}% off*
              </strong>
              Code {offer.code} is filled in for you.
            </p>
          )}
          <ul className="mt-2 space-y-3">
            {others.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/cabins/${p.slug}?${query}#book`}
                  className="group flex items-center gap-3 overflow-hidden rounded-lg border border-line bg-paper pr-3 transition-colors hover:border-forest"
                >
                  <span className="relative h-20 w-24 shrink-0">
                    <Image
                      src={stayPhotos[p.id].src}
                      alt={stayPhotos[p.id].alt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </span>
                  <span className="flex-1 py-2">
                    <span className="block text-sm font-medium text-ink group-hover:text-forest">
                      {p.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-soft">
                      Sleeps {p.maxGuests} · {stayPhotos[p.id].line}
                    </span>
                  </span>
                  <span aria-hidden className="text-forest">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {offer && (
            <p className="mt-2 text-xs text-ink-soft">
              *Valid on select dates only. Not valid on holidays or in high season. Your dates
              qualify. Replaces any other discount.
            </p>
          )}
        </div>
      )}

      {alternatives.length > 0 && (
        <div>
          <p className={heading}>Alternate dates for this cabin</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {alternatives.map((a) => (
              <button
                key={a.checkIn}
                type="button"
                onClick={() => onPickDates(a.checkIn, a.checkOut)}
                className="rounded-full border border-forest px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                {shortRange(a.checkIn, a.checkOut)}
              </button>
            ))}
          </div>
        </div>
      )}

      {here?.status === "booked" && (
        <details className="border-t border-line pt-4" open={!others.length && !alternatives.length}>
          <summary className="cursor-pointer text-sm font-medium text-ink">
            Only want this cabin? Hear if {range} opens
          </summary>
          <WaitlistForm trip={trip} propertyIds={[property.id]} />
        </details>
      )}
    </div>
  );
}
