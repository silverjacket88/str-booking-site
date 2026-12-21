"use client";

import { useState } from "react";
import { MAX_NIGHTS } from "@/lib/stay/config";
import { nightsBetween, todayAtCabins } from "@/lib/stay/trip";
import s from "@/components/StayFunnel.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Tap a check-in day, then a check-out day. Every upcoming day looks open on
 *  purpose: the live check happens after the guest has chosen. One month at a
 *  time keeps every day a comfortable thumb target. */
export default function StayCalendar({
  checkIn,
  checkOut,
  onSelect,
}: {
  checkIn: string;
  checkOut: string;
  onSelect: (checkIn: string, checkOut: string) => void;
}) {
  const [today] = useState(todayAtCabins);
  const [thisYear, thisMonth] = today.split("-").map(Number);
  const [offset, setOffset] = useState(() => {
    // Late in the month most days are past, so open on the next, wide-open one.
    if (!checkIn) return Number(today.slice(8)) > 15 ? 1 : 0;
    const [y, m] = checkIn.split("-").map(Number);
    return Math.max(0, (y - thisYear) * 12 + (m - thisMonth));
  });

  const monthStart = new Date(Date.UTC(thisYear, thisMonth - 1 + offset, 1));
  const year = monthStart.getUTCFullYear();
  const month = monthStart.getUTCMonth();
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const days = Array.from({ length: count }, (_, i) => `${year}-${pad(month + 1)}-${pad(i + 1)}`);
  const pickingOut = Boolean(checkIn && !checkOut);

  function tap(date: string) {
    if (pickingOut && date > checkIn && nightsBetween(checkIn, date) <= MAX_NIGHTS) {
      onSelect(checkIn, date);
    } else {
      onSelect(date, "");
    }
  }

  return (
    <div className={s.calendar}>
      <div className={s.calendarHead}>
        <button
          type="button"
          aria-label="Previous month"
          disabled={offset === 0}
          onClick={() => setOffset(offset - 1)}
        >
          &lsaquo;
        </button>
        <strong aria-live="polite">
          {monthStart.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </strong>
        <button
          type="button"
          aria-label="Next month"
          disabled={offset >= 18}
          onClick={() => setOffset(offset + 1)}
        >
          &rsaquo;
        </button>
      </div>
      <div className={s.grid}>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span key={d} className={s.weekday}>
            {d}
          </span>
        ))}
        {days.map((date, i) => {
          const edge = date === checkIn || date === checkOut;
          const inside = checkOut && date > checkIn && date < checkOut;
          return (
            <button
              key={date}
              type="button"
              disabled={date < today}
              style={i === 0 ? { gridColumnStart: monthStart.getUTCDay() + 1 } : undefined}
              className={`${s.day} ${edge ? s.edge : ""} ${inside ? s.inside : ""}`}
              aria-pressed={edge}
              aria-label={new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
              onClick={() => tap(date)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
