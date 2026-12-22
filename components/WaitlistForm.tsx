"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { smsConsentText } from "@/lib/stay/config";
import { Trip, needsPair, shortRange } from "@/lib/stay/trip";

/** The main site's look for the same waitlist /stay uses, so the daily check
 *  and the GHL emails cover these guests too. */
export default function WaitlistForm({ trip, propertyIds }: { trip: Trip; propertyIds: string[] }) {
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  // The form is taller than the message that replaces it, so make sure the guest
  // actually sees it. Without this some submit twice.
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state === "sent") done.current?.scrollIntoView({ block: "center" });
  }, [state]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/stay/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "waitlist",
          ...trip,
          propertyIds,
          source: "website",
          firstName: f.get("firstName"),
          lastName: f.get("lastName"),
          email: f.get("email"),
          phone: f.get("phone"),
          smsConsent: f.get("smsConsent") === "on",
          human: true, // see the spam note in app/api/stay/lead/route.ts
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      setState("sent");
    } catch (err) {
      setError(
        (err instanceof Error && err.message) || "That didn't go through. Please try again."
      );
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div
        ref={done}
        role="status"
        className="mt-3 rounded-lg bg-linear-135 from-open to-lake px-5 py-6 text-center text-white"
      >
        <p className="font-display text-3xl font-bold italic">You&apos;re on the list!</p>
        <p className="mt-2 text-base">
          We&apos;ve got your info. The day{" "}
          <span className="whitespace-nowrap">{shortRange(trip.checkIn, trip.checkOut)}</span> opens
          {needsPair(trip.guests) ? " at both cabins" : ""}, we&apos;ll send your booking link. Move
          fast, the first to book gets it!
        </p>
      </div>
    );
  }

  const label = "block text-xs font-medium text-ink-soft";
  const input =
    "mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink focus:border-forest focus:outline-none sm:text-sm";

  return (
    <form onSubmit={submit} noValidate className="mt-3 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className={label}>
          First name
          <input name="firstName" autoComplete="given-name" className={input} />
        </label>
        <label className={label}>
          Last name
          <input name="lastName" autoComplete="family-name" className={input} />
        </label>
      </div>
      <label className={label}>
        Email
        <input name="email" type="email" inputMode="email" autoComplete="email" className={input} />
      </label>
      <label className={label}>
        Mobile phone
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={input} />
      </label>
      <label className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
        <input name="smsConsent" type="checkbox" className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{smsConsentText}</span>
      </label>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full rounded-lg bg-forest px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-forest-dark disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Tell me if it opens"}
      </button>
    </form>
  );
}
