"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import PairCard from "@/components/PairCard";
import PropertyCard from "@/components/PropertyCard";
import WaitlistForm from "@/components/WaitlistForm";
import { siteConfig } from "@/lib/config";
import { properties } from "@/lib/data/properties";
import { MAX_PARTY, guestChoices } from "@/lib/stay/config";
import type { Alternative, CabinResult } from "@/lib/stay/search";
import { addDays, needsPair, parseTrip, shortRange, todayAtCabins } from "@/lib/stay/trip";
import { AmenityTag, SearchFilters } from "@/lib/types";

/** "error" means we couldn't tell. It must never read as "booked". */
type Check = { cabins: CabinResult[]; alternatives: Alternative[] } | "error";

const pill =
  "mt-3 rounded-full border border-forest px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-cream";

type SortOption = "bedrooms-desc" | "bedrooms-asc" | "guests-desc";

export default function CabinsBrowser({
  initial,
  ratings,
}: {
  initial: SearchFilters & { tag?: string };
  /** Live guest rating by property id. */
  ratings: Record<string, number>;
}) {
  const router = useRouter();

  const [bedrooms, setBedrooms] = useState(String(initial.minBedrooms ?? 0));
  const [guests, setGuests] = useState(String(initial.minGuests ?? 0));
  const [checkIn, setCheckIn] = useState(initial.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(initial.checkOut ?? "");
  const [sort, setSort] = useState<SortOption>(initial.sort ?? "bedrooms-desc");
  const [activeTag, setActiveTag] = useState<AmenityTag | "">(
    (initial.tag as AmenityTag) ?? ""
  );

  const [today] = useState(todayAtCabins);
  // Too many for one cabin: show the two across the street from each other.
  const pair = needsPair(Number(guests)) && Number(guests) <= MAX_PARTY;
  const hasDates = Boolean(checkIn && checkOut);
  const trip = hasDates ? parseTrip(checkIn, checkOut, Number(guests) || 2, MAX_PARTY) : null;
  const query = trip
    ? `checkIn=${trip.checkIn}&checkOut=${trip.checkOut}&guests=${trip.guests}&offer=no`
    : "";

  const [attempt, setAttempt] = useState(0); // bumped to check the same dates again
  const requestKey = query && `${query}#${attempt}`;
  const [checked, setChecked] = useState<{ key: string; result: Check } | null>(null);
  const result = requestKey && checked?.key === requestKey ? checked.result : null;
  const live = result && result !== "error" ? result : null;
  const statusOf = (id: string) => live?.cabins.find((c) => c.id === id);

  useEffect(() => {
    if (!requestKey) return;
    let cancelled = false;
    fetch(`/api/stay/search?${query}`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .catch(() => "error" as const)
      .then((next: Check) => {
        if (!cancelled) setChecked({ key: requestKey, result: next });
      });
    return () => {
      cancelled = true;
    };
  }, [requestKey, query]);

  function syncUrl(next: {
    bedrooms?: string;
    guests?: string;
    checkIn?: string;
    checkOut?: string;
    sort?: string;
    tag?: string;
  }) {
    const merged = { bedrooms, guests, checkIn, checkOut, sort, tag: activeTag, ...next };
    const params = new URLSearchParams();
    if (merged.bedrooms && merged.bedrooms !== "0") params.set("bedrooms", merged.bedrooms);
    if (merged.guests && merged.guests !== "0") params.set("guests", merged.guests);
    if (merged.checkIn) params.set("checkIn", merged.checkIn);
    if (merged.checkOut) params.set("checkOut", merged.checkOut);
    if (merged.sort) params.set("sort", merged.sort);
    if (merged.tag) params.set("tag", merged.tag);
    router.replace(`/cabins?${params.toString()}`, { scroll: false });
  }

  const filtered = useMemo(() => {
    let list = properties.filter((p) => {
      if (Number(bedrooms) && p.bedrooms < Number(bedrooms)) return false;
      if (Number(guests) && p.maxGuests < Number(guests)) return false;
      if (activeTag && !p.tags.includes(activeTag)) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === "bedrooms-desc") return b.bedrooms - a.bedrooms;
      if (sort === "bedrooms-asc") return a.bedrooms - b.bedrooms;
      return b.maxGuests - a.maxGuests;
    });

    if (live) {
      const rank = { open: 0, rule: 1, booked: 2, too_small: 3 };
      const rankOf = (id: string) => rank[live.cabins.find((c) => c.id === id)?.status ?? "booked"];
      list = [...list].sort((a, b) => rankOf(a.id) - rankOf(b.id));
    }

    return list;
  }, [bedrooms, guests, activeTag, sort, live]);

  const byStatus = (status: CabinResult["status"]) =>
    filtered.filter((p) => statusOf(p.id)?.status === status);
  const open = byStatus("open");
  const rule = byStatus("rule");
  const booked = byStatus("booked");
  const openOutsideFilters =
    live && !open.length
      ? properties.filter((p) => statusOf(p.id)?.status === "open")
      : [];
  const cabinWord = filtered.length === 1 ? "cabin" : "cabins";

  function pickDates(nextIn: string, nextOut: string) {
    setCheckIn(nextIn);
    setCheckOut(nextOut);
    syncUrl({ checkIn: nextIn, checkOut: nextOut });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 border-b border-line/60 pb-6">
        <select
          value={bedrooms}
          onChange={(e) => {
            setBedrooms(e.target.value);
            syncUrl({ bedrooms: e.target.value });
          }}
          className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink focus:border-forest focus:outline-none"
        >
          <option value="0">Bedrooms: Any</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}+ beds
            </option>
          ))}
        </select>

        <select
          value={guests}
          onChange={(e) => {
            setGuests(e.target.value);
            syncUrl({ guests: e.target.value });
          }}
          className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink focus:border-forest focus:outline-none"
        >
          <option value="0">Guests: Any</option>
          {guestChoices.map(({ n, label }) => (
            <option key={n} value={n}>
              {label}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={checkIn}
          min={today}
          onChange={(e) => {
            const next = e.target.value;
            pickDates(next, checkOut && checkOut <= next ? "" : checkOut);
          }}
          className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink focus:border-forest focus:outline-none"
          aria-label="Check-in"
        />
        <input
          type="date"
          value={checkOut}
          min={checkIn ? addDays(checkIn, 1) : today}
          onChange={(e) => pickDates(checkIn, e.target.value)}
          className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink focus:border-forest focus:outline-none"
          aria-label="Check-out"
        />

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as SortOption);
            syncUrl({ sort: e.target.value });
          }}
          className="ml-auto rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink focus:border-forest focus:outline-none"
        >
          <option value="bedrooms-desc">Most bedrooms first</option>
          <option value="bedrooms-asc">Fewest bedrooms first</option>
          <option value="guests-desc">Most guests first</option>
        </select>
      </div>

      {activeTag && !pair && (
        <div className="mt-4 flex items-center gap-2">
          <span className="rounded-full bg-forest px-3 py-1 text-xs font-medium text-cream">
            Filtered by tag: {activeTag.replace("-", " ")}
          </span>
          <button
            type="button"
            onClick={() => {
              setActiveTag("");
              syncUrl({ tag: "" });
            }}
            className="text-xs text-ink-soft underline hover:text-forest"
          >
            Clear
          </button>
        </div>
      )}

      <div aria-live="polite" className="mt-6 text-sm text-ink-soft">
        {!hasDates ? (
          !pair && (
            <p>
              {filtered.length} of {properties.length} cabins
            </p>
          )
        ) : !trip ? (
          <p>Those dates won&apos;t work. Pick an upcoming check-in and a later check-out.</p>
        ) : !result ? (
          <p>Checking your dates…</p>
        ) : result === "error" ? (
          <div>
            <p>
              We couldn&apos;t reach the live calendar. Your dates may still be open. Try again, or
              call{" "}
              <a href={`tel:+${siteConfig.whatsappNumber}`} className="underline hover:text-forest">
                {siteConfig.supportPhoneDisplay}
              </a>{" "}
              and we&apos;ll check for you.
            </p>
            <button type="button" onClick={() => setAttempt((n) => n + 1)} className={pill}>
              Try again
            </button>
          </div>
        ) : pair ? null : open.length > 0 ? (
          <p>
            {open.length} of {filtered.length} {cabinWord} open{" "}
            {shortRange(trip.checkIn, trip.checkOut)}
          </p>
        ) : openOutsideFilters.length > 0 ? (
          <div>
            <p>
              Nothing matching your filters is open {shortRange(trip.checkIn, trip.checkOut)}, but{" "}
              {openOutsideFilters.map((p) => p.name).join(" and ")}{" "}
              {openOutsideFilters.length > 1 ? "are" : "is"}.
            </p>
            <button
              type="button"
              onClick={() => {
                setBedrooms("0");
                setActiveTag("");
                syncUrl({ bedrooms: "0", tag: "" });
              }}
              className={pill}
            >
              Show {openOutsideFilters.length > 1 ? "them" : "it"}
            </button>
          </div>
        ) : filtered.length > 0 ? (
          <div className="max-w-xl rounded-lg border border-line bg-paper p-6">
            <p className="font-display text-2xl text-ink">
              {shortRange(trip.checkIn, trip.checkOut)}{" "}
              {rule.length ? "needs a small change" : "is booked"}
            </p>
            {rule.length > 0 && (
              <p className="mt-2">
                {[...new Set(rule.map((p) => statusOf(p.id)?.reason))].join(" ")} Pick different
                dates above and we&apos;ll check again.
              </p>
            )}
            {live && live.alternatives.length > 0 && (
              <>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide">
                  Alternate dates
                </p>
                <div className="flex flex-wrap gap-2">
                  {live.alternatives.map((a) => (
                    <button
                      key={a.checkIn}
                      type="button"
                      onClick={() => pickDates(a.checkIn, a.checkOut)}
                      className={pill}
                    >
                      {shortRange(a.checkIn, a.checkOut)}
                    </button>
                  ))}
                </div>
              </>
            )}
            {rule.length === 0 && booked.length > 0 && (
              <div className="mt-6 border-t border-line pt-4">
                <p className="font-medium text-ink">
                  Set on these dates? We&apos;ll tell you if{" "}
                  {booked.length > 1 ? "a cabin opens" : `${booked[0].name} opens`}.
                </p>
                <WaitlistForm
                  key={requestKey}
                  trip={trip}
                  propertyIds={booked.map((p) => p.id)}
                />
              </div>
            )}
          </div>
        ) : null}
      </div>

      {pair ? (
        <PairCard
          key={requestKey}
          guests={Number(guests)}
          trip={trip}
          cabins={live?.cabins ?? null}
          alternatives={live?.alternatives ?? []}
          onPickDates={pickDates}
        />
      ) : filtered.length === 0 ? (
        <p className="mt-10 text-ink-soft">
          No cabins match those filters yet. Try widening your search.
        </p>
      ) : (
        <div className="mt-6 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const here = statusOf(p.id);
            const status = here && here.status !== "too_small" ? here.status : undefined;
            return (
              <div key={p.id}>
                <PropertyCard
                  property={{ ...p, rating: ratings[p.id] ?? p.rating }}
                  checkIn={trip?.checkIn}
                  checkOut={trip?.checkOut}
                  guests={guests !== "0" ? guests : ""}
                  availability={status}
                />
                {status === "rule" && open.length > 0 && (
                  <p className="mt-2 text-sm text-ink-soft">{here?.reason}</p>
                )}
                {/* When everything is booked, the one form above covers them all. */}
                {trip && status === "booked" && (open.length > 0 || rule.length > 0) && (
                  <details key={requestKey} className="mt-3">
                    <summary className="cursor-pointer text-sm font-medium text-forest">
                      Tell me if it opens
                    </summary>
                    <WaitlistForm trip={trip} propertyIds={[p.id]} />
                  </details>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
