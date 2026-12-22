"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import StayCalendar from "@/components/StayCalendar";
import { siteConfig } from "@/lib/config";
import { properties } from "@/lib/data/properties";
import { MAX_GROUP, stayOffer, stayPhotos } from "@/lib/stay/config";
import type { Alternative, CabinResult } from "@/lib/stay/search";
import { Trip, nightsBetween, plural, shortRange } from "@/lib/stay/trip";
import s from "@/components/StayFunnel.module.css";

type Step = "dates" | "checking" | "results" | "saved" | "error";
type Offer = { code: string; percentOff: number } | null;

const cabinById = (id: string) => properties.find((p) => p.id === id)!;
/** "Chasing Sunset Cabin" reads better as "Chasing Sunset"; WTH keeps its full name. */
const shortName = (id: string) => {
  const name = cabinById(id).name;
  return name.startsWith("The ") ? name : name.replace(/ Cabin$/, "");
};
const listNames = (ids: string[]) =>
  ids.length === properties.length
    ? `any of our ${properties.length} cabins`
    : ids.map(shortName).join(" or ");

const phoneHref = `tel:+${siteConfig.whatsappNumber}`;
const tripQuery = (t: Trip) => `checkIn=${t.checkIn}&checkOut=${t.checkOut}&guests=${t.guests}`;

/** Long enough to read each cabin's name light up, short enough not to lose anyone. */
const CHECK_MS = 2400;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function StayFunnel({
  initialTrip,
  source,
}: {
  initialTrip: Trip | null;
  source: string;
}) {
  const [step, setStep] = useState<Step>(initialTrip ? "checking" : "dates");
  const [checkIn, setCheckIn] = useState(initialTrip?.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(initialTrip?.checkOut ?? "");
  const [guests, setGuests] = useState(initialTrip?.guests ?? 4);
  const [cabins, setCabins] = useState<CabinResult[]>([]);
  const [alternatives, setAlternatives] = useState<Alternative[]>([]);
  const [offer, setOffer] = useState<Offer>(null);
  const [reserving, setReserving] = useState("");
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState<"" | "watch" | "code" | "code-sent">("");
  const panel = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const trip: Trip = { checkIn, checkOut, guests };
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;
  const dates = nights ? shortRange(checkIn, checkOut) : "";

  const search = useCallback(async (next: Trip, message = "") => {
    setCheckIn(next.checkIn);
    setCheckOut(next.checkOut);
    setGuests(next.guests);
    setNotice(message);
    setForm("");
    setStep("checking");
    try {
      const [res] = await Promise.all([fetch(`/api/stay/search?${tripQuery(next)}`), wait(CHECK_MS)]);
      if (!res.ok) throw new Error(String(res.status));
      const data: { cabins: CabinResult[]; alternatives: Alternative[]; offer: Offer } =
        await res.json();
      setCabins(data.cabins);
      setAlternatives(data.alternatives);
      setOffer(data.offer);
      setStep("results");
    } catch {
      setStep("error");
    }
  }, []);

  // Links in our own emails carry the trip, so they go straight to the check.
  useEffect(() => {
    if (!initialTrip || started.current) return;
    started.current = true;
    void search(initialTrip);
  }, [initialTrip, search]);

  // Each screen starts at its top, and screen readers land on it.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    panel.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step]);

  async function reserve(id: string) {
    setReserving(id);
    try {
      const res = await fetch(`/api/stay/reserve?propertyId=${id}&${tripQuery(trip)}`);
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (data.available) {
        window.location.href = data.checkoutUrl;
        setTimeout(() => setReserving(""), 4000); // in case they come back
        return;
      }
      setReserving("");
      await search(trip, `${shortName(id)} was just taken for these dates.`);
    } catch {
      setReserving("");
      setStep("error");
    }
  }

  const of = (status: CabinResult["status"]) => cabins.filter((c) => c.status === status);
  const open = of("open");
  const rule = of("rule");
  const booked = of("booked").map((c) => c.id);
  const tooSmall = of("too_small").map((c) => c.id);

  if (step === "dates") {
    return (
      <div className={`${s.page} ${s.landing}`}>
        <div className={s.hero}>
          <Image
            src="/stay/dawn.jpg"
            alt="Dawn over the ridges from the deck of The WTH Cabin"
            fill
            priority
            sizes="(min-width: 960px) 55vw, 100vw"
          />
          <div className={s.names}>
            <p>Smoky&apos;s Finest Three</p>
            <ul>
              {properties.map((p) => (
                <li key={p.id}>{shortName(p.id)}</li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={panel} tabIndex={-1} className={s.pick}>
          <h1>
            Three cabins.
            <br />
            Which nights are yours?
          </h1>
          <StayCalendar
            checkIn={checkIn}
            checkOut={checkOut}
            onSelect={(a, b) => {
              setCheckIn(a);
              setCheckOut(b);
            }}
          />
          <div className={s.guests}>
            <span id="guests-label">Guests</span>
            <div role="group" aria-labelledby="guests-label">
              <button
                type="button"
                aria-label="One fewer guest"
                disabled={guests <= 1}
                onClick={() => setGuests(guests - 1)}
              >
                &minus;
              </button>
              <output>{guests}</output>
              <button
                type="button"
                aria-label="One more guest"
                disabled={guests >= MAX_GROUP}
                onClick={() => setGuests(guests + 1)}
              >
                +
              </button>
            </div>
          </div>
          <div className={s.sticky}>
            <button
              type="button"
              className={s.gold}
              disabled={!nights}
              onClick={() => search(trip)}
            >
              {nights
                ? `Check ${plural(nights, "night")}`
                : checkIn
                  ? "Now tap your check-out"
                  : "Tap your check-in"}
            </button>
          </div>
          <p className={s.tease}>
            <strong>{stayOffer.percentOff}% off*</strong> select dates when you book direct
            <small>*Not valid on holidays or in high season.</small>
          </p>
          <BrandFooter />
        </div>
      </div>
    );
  }

  return (
    <div className={`${s.page} ${s.night} ${step === "checking" ? s.isChecking : ""}`}>
      {step === "checking" ? (
        <div ref={panel} tabIndex={-1} className={s.checking} role="status">
          <p className={s.checkDates}>
            {dates}, {plural(guests, "guest")}
          </p>
          <h1>Checking your dates now</h1>
          <ul>
            {properties.map((p) => (
              <li key={p.id}>{shortName(p.id)}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div ref={panel} tabIndex={-1} className={s.panel}>
          <div className={s.bar}>
            <button type="button" className={s.link} onClick={() => setStep("dates")}>
              Change dates
            </button>
            <span>Smoky&apos;s Finest Three</span>
          </div>

          {step === "error" && (
            <div className={s.narrow}>
              <h1>We couldn&apos;t reach the live calendar</h1>
              <p className={s.lead}>
                Your dates may still be open. Try again, or call and we&apos;ll check for you.
              </p>
              <button type="button" className={s.ivory} onClick={() => search(trip)}>
                Try again
              </button>
              <a className={s.outline} href={phoneHref}>
                Call {siteConfig.supportPhoneDisplay}
              </a>
            </div>
          )}

          {step === "results" && open.length > 0 && (
            <>
              <div className={s.narrow}>
                {notice && <p className={s.notice}>{notice}</p>}
                <h1>
                  {dates}
                  <br />
                  is open
                </h1>
                <p className={s.lead}>
                  {offer && (
                    <>
                      {offer.percentOff}% off* with <strong>{offer.code}</strong>, filled in for you
                      at checkout.{" "}
                    </>
                  )}
                  The first to reserve gets it.
                </p>
              </div>
              <ul className={s.cabins}>
                {open.map((c) => {
                  const photo = stayPhotos[c.id];
                  return (
                    <li key={c.id}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 960px) 33vw, 100vw"
                      />
                      <div>
                        <div>
                          <h2>{cabinById(c.id).name}</h2>
                          <p>
                            Sleeps {cabinById(c.id).maxGuests} · {photo.line}
                          </p>
                        </div>
                        <button
                          type="button"
                          className={s.ivory}
                          aria-label={`Reserve ${cabinById(c.id).name}`}
                          disabled={Boolean(reserving)}
                          onClick={() => reserve(c.id)}
                        >
                          {reserving === c.id ? "One moment" : "Reserve"}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className={s.narrow}>
                {rule.map((c) => (
                  <p key={c.id} className={s.other}>
                    {shortName(c.id)} is free, but not for this exact stay. {c.reason}
                  </p>
                ))}
                {tooSmall.length > 0 && (
                  <p className={s.other}>
                    {tooSmall.map(shortName).join(" and ")} {tooSmall.length > 1 ? "sleep" : "sleeps"}{" "}
                    up to {cabinById(tooSmall[0]).maxGuests}, too small for your group.
                  </p>
                )}
                {booked.length > 0 && form !== "watch" && (
                  <p className={s.other}>
                    {booked.map(shortName).join(" and ")} {booked.length > 1 ? "are" : "is"} booked.{" "}
                    <button type="button" className={s.link} onClick={() => setForm("watch")}>
                      Tell me if {booked.length > 1 ? "one" : "it"} opens
                    </button>
                  </p>
                )}
                {form === "watch" && (
                  <LeadForm
                    kind="waitlist"
                    trip={trip}
                    propertyIds={booked}
                    source={source}
                    onDone={() => setStep("saved")}
                  />
                )}
                {offer && form === "" && (
                  <button type="button" className={s.link} onClick={() => setForm("code")}>
                    Not ready yet? Email me this code
                  </button>
                )}
                {form === "code" && (
                  <LeadForm
                    kind="offer"
                    trip={trip}
                    propertyIds={open.map((c) => c.id)}
                    source={source}
                    onDone={() => setForm("code-sent")}
                  />
                )}
                {form === "code-sent" && (
                  <p className={s.notice}>
                    On its way. Check your inbox for the code and your link back.
                  </p>
                )}
                {offer && (
                  <p className={s.fine}>
                    *Valid on select dates only. Not valid on holidays or in high season. Your dates
                    qualify.
                  </p>
                )}
              </div>
            </>
          )}

          {step === "results" && open.length === 0 && (
            <div className={s.narrow}>
              {notice && <p className={s.notice}>{notice}</p>}
              <h1>
                {dates}
                <br />
                {rule.length ? "needs a small change" : "is taken"}
              </h1>
              {rule.map((c) => (
                <p key={c.id} className={s.lead}>
                  {shortName(c.id)} is free, but not for this exact stay. {c.reason}
                </p>
              ))}
              {rule.length > 0 && (
                <button type="button" className={s.ivory} onClick={() => setStep("dates")}>
                  Change my dates
                </button>
              )}
              {rule.length === 0 && booked.length > 0 && (
                <>
                  <p className={s.lead}>
                    Plans change. Leave your details and we&apos;ll send you the booking link if a
                    cabin opens.
                  </p>
                  <LeadForm
                    kind="waitlist"
                    trip={trip}
                    propertyIds={booked}
                    source={source}
                    onDone={() => setStep("saved")}
                  />
                </>
              )}
              {alternatives.map((a) => (
                <button
                  key={a.checkIn}
                  type="button"
                  className={s.outline}
                  onClick={() => search({ checkIn: a.checkIn, checkOut: a.checkOut, guests })}
                >
                  Or take {shortRange(a.checkIn, a.checkOut)}, open now
                </button>
              ))}
            </div>
          )}

          {step === "saved" && (
            <div className={s.narrow}>
              <h1>
                You&apos;re on the list
                <br />
                for {dates}
              </h1>
              <p className={s.lead}>
                If a cabin opens, the booking link comes straight to you. We don&apos;t hold dates,
                so the first to book gets it.
              </p>
              <button type="button" className={s.ivory} onClick={() => setStep("dates")}>
                See other dates
              </button>
            </div>
          )}

          <BrandFooter />
        </div>
      )}
    </div>
  );
}

function BrandFooter() {
  return (
    <footer className={s.foot}>
      <Link href="/">Alderford Homes Hospitality</Link>
      <span>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </span>
    </footer>
  );
}

function LeadForm({
  kind,
  trip,
  propertyIds,
  source,
  onDone,
}: {
  kind: "waitlist" | "offer";
  trip: Trip;
  propertyIds: string[];
  source: string;
  onDone: () => void;
}) {
  const waitlist = kind === "waitlist";
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/stay/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          ...trip,
          propertyIds,
          source,
          firstName: f.get("firstName"),
          lastName: f.get("lastName"),
          email: f.get("email"),
          phone: f.get("phone"),
          smsConsent: f.get("smsConsent") === "on",
          // Only this page's own code sends this. Bots posting straight to the
          // API don't, and browser autofill can't touch it.
          human: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      onDone();
    } catch (err) {
      setError(
        (err instanceof Error && err.message) || "That didn't go through. Please try again."
      );
      setSending(false);
    }
  }

  return (
    <form className={s.form} onSubmit={submit} noValidate>
      {waitlist && (
        <p className={s.summary}>
          <strong>{shortRange(trip.checkIn, trip.checkOut)}</strong>
          <span>
            {plural(trip.guests, "guest")}, {listNames(propertyIds)}
          </span>
        </p>
      )}
      <div className={waitlist ? s.pair : undefined}>
        <label>
          First name
          <input name="firstName" autoComplete="given-name" />
        </label>
        {waitlist && (
          <label>
            Last name
            <input name="lastName" autoComplete="family-name" />
          </label>
        )}
      </div>
      <label>
        Email
        <input name="email" type="email" inputMode="email" autoComplete="email" />
      </label>
      {waitlist && (
        <>
          <label>
            Mobile phone
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" />
          </label>
          <label className={s.consent}>
            <input name="smsConsent" type="checkbox" />
            <span>
              Text me if these dates open. I agree to receive text messages from Alderford Homes
              Hospitality about this request. Message frequency varies. Message and data rates may
              apply. Reply HELP for help, STOP to opt out. Not required to book.
            </span>
          </label>
        </>
      )}
      {error && (
        <p className={s.error} role="alert">
          {error}
        </p>
      )}
      <button type="submit" className={s.ivory} disabled={sending}>
        {sending ? "Sending" : waitlist ? "Tell me if it opens" : "Email me the code"}
      </button>
    </form>
  );
}
