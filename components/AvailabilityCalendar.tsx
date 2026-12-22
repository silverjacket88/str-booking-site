"use client";

import { useEffect, useState } from "react";
import { DayRate } from "@/lib/pms/types";
import { MAX_NIGHTS } from "@/lib/stay/config";
import { nightsBetween, todayAtCabins } from "@/lib/stay/trip";

const MONTHS_AHEAD = 18;
const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => d.toISOString().slice(0, 10);

/**
 * One month (two on tablets), with arrows. Booked nights are crossed out but can
 * still be tapped: the booking panel then offers the other cabins, nearby
 * dates or the waitlist, instead of the guest hitting a wall here.
 */
export default function AvailabilityCalendar({
  propertyId,
  checkIn,
  checkOut,
  onSelect,
}: {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  onSelect: (checkIn: string, checkOut: string) => void;
}) {
  const [today] = useState(todayAtCabins);
  const [thisYear, thisMonth] = today.split("-").map(Number);
  const [offset, setOffset] = useState(() => {
    if (!checkIn) return 0;
    const [y, m] = checkIn.split("-").map(Number);
    return Math.min(MONTHS_AHEAD, Math.max(0, (y - thisYear) * 12 + (m - thisMonth)));
  });
  // Nights already loaded, by window, so going back a month is instant.
  const [loaded, setLoaded] = useState<Record<number, Record<string, DayRate>>>({});
  const [failed, setFailed] = useState<number | null>(null);

  const months = [0, 1].map((i) => new Date(Date.UTC(thisYear, thisMonth - 1 + offset + i, 1)));
  const from = offset === 0 ? today : iso(months[0]);
  const to = iso(new Date(Date.UTC(thisYear, thisMonth - 1 + offset + 2, 1)));
  const days = loaded[offset];

  useEffect(() => {
    if (days) return;
    let cancelled = false;
    fetch(`/api/availability?propertyId=${propertyId}&start=${from}&end=${to}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load availability");
        return res.json();
      })
      .then((data: { days: DayRate[] }) => {
        if (cancelled) return;
        setFailed(null);
        setLoaded((all) => ({
          ...all,
          [offset]: Object.fromEntries(data.days.map((d) => [d.date, d])),
        }));
      })
      .catch(() => {
        if (!cancelled) setFailed(offset);
      });
    return () => {
      cancelled = true;
    };
  }, [days, propertyId, from, to, offset]);

  function tap(date: string) {
    const pickingOut = checkIn && !checkOut;
    if (pickingOut && date > checkIn && nightsBetween(checkIn, date) <= MAX_NIGHTS) {
      onSelect(checkIn, date);
    } else {
      onSelect(date, "");
    }
  }

  const arrow =
    "flex h-9 w-9 items-center justify-center rounded-full border border-line text-lg text-ink transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Earlier months"
          className={arrow}
          disabled={offset === 0}
          onClick={() => setOffset(offset - 1)}
        >
          &lsaquo;
        </button>
        <p className="text-sm font-medium text-ink" aria-live="polite">
          {!checkIn ? "Tap your check-in" : !checkOut ? "Now tap your check-out" : "Your dates"}
        </p>
        <button
          type="button"
          aria-label="Later months"
          className={arrow}
          disabled={offset >= MONTHS_AHEAD}
          onClick={() => setOffset(offset + 1)}
        >
          &rsaquo;
        </button>
      </div>

      <div className="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
        {months.map((month, i) => (
          <MonthGrid
            key={iso(month)}
            className={i ? "hidden sm:block lg:hidden" : ""}
            month={month}
            days={days ?? {}}
            today={today}
            checkIn={checkIn}
            checkOut={checkOut}
            onTap={tap}
          />
        ))}
      </div>

      {failed === offset && !days ? (
        <p className="mt-3 text-xs text-red-700">
          We couldn&apos;t load booked nights just now. Pick your dates and we&apos;ll check them
          live.
        </p>
      ) : (
        <p className="mt-3 text-xs text-ink-soft">
          {days
            ? "Crossed-out nights are booked. Pick them anyway and we'll show you what's open."
            : "Loading booked nights…"}
        </p>
      )}
    </div>
  );
}

function MonthGrid({
  className,
  month,
  days,
  today,
  checkIn,
  checkOut,
  onTap,
}: {
  className: string;
  month: Date;
  days: Record<string, DayRate>;
  today: string;
  checkIn: string;
  checkOut: string;
  onTap: (date: string) => void;
}) {
  const year = month.getUTCFullYear();
  const m = month.getUTCMonth();
  const count = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();

  return (
    <div className={className}>
      <p className="font-display text-lg text-ink">
        {month.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}
      </p>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-ink-soft">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i}>{d}</div>
        ))}
        {Array.from({ length: count }, (_, i) => {
          const date = `${year}-${pad(m + 1)}-${pad(i + 1)}`;
          const past = date < today;
          const booked = days[date]?.available === false;
          const edge = date === checkIn || date === checkOut;
          const inside = Boolean(checkOut) && date > checkIn && date < checkOut;
          const label = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          });
          return (
            <button
              key={date}
              type="button"
              disabled={past}
              onClick={() => onTap(date)}
              aria-pressed={edge}
              aria-label={booked ? `${label}, booked` : label}
              style={i === 0 ? { gridColumnStart: month.getUTCDay() + 1 } : undefined}
              className={`aspect-square rounded-md text-xs transition-colors ${
                booked && !past ? "line-through" : ""
              } ${
                edge
                  ? "bg-forest text-cream"
                  : inside
                    ? "bg-forest/20 text-ink"
                    : past
                      ? "cursor-not-allowed text-ink-soft/30"
                      : booked
                        ? "text-ink-soft/50 hover:bg-cream-dark"
                        : "text-ink hover:bg-cream-dark"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
