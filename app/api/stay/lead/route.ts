import { NextRequest } from "next/server";
import { ghlAddNote, ghlAddTags, ghlFindByPhone, ghlRemoveTags, ghlUpsertContact } from "@/lib/ghl";
import { properties } from "@/lib/data/properties";
import { MAX_GROUP, MAX_PARTY, PAIR_IDS, stayFields, stayTags } from "@/lib/stay/config";
import { encodeWaitlistKey, longRange, needsPair, parseTrip, tripFields } from "@/lib/stay/trip";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (v: unknown, max = 80) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** kind "waitlist": tell me if my dates open. kind "offer": email me the code. */
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam check. A hidden "bots only" box used to be here, but browser autofill
  // filled it on real guests' devices and their requests were silently dropped.
  // Now the page's own code marks each request, which autofill can't change.
  if (body.human !== true) {
    console.warn("Stay lead: request without the page's marker, ignored");
    return Response.json({ ok: true });
  }

  const isWaitlist = body.kind === "waitlist";
  const trip = parseTrip(
    body.checkIn,
    body.checkOut,
    body.guests,
    isWaitlist ? MAX_PARTY : MAX_GROUP
  );
  const asked = Array.isArray(body.propertyIds) ? body.propertyIds.map(String) : [];
  // A big group always waits for both cabins of the pair.
  const ids = trip && needsPair(trip.guests) ? PAIR_IDS : asked;
  const cabins = properties.filter((p) => ids.includes(p.id));
  const firstName = text(body.firstName);
  const lastName = text(body.lastName);
  const email = text(body.email, 160).toLowerCase();
  const digits = text(body.phone, 30).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const smsOk = body.smsConsent === true && digits.length === 10;

  if (!trip || !cabins.length) {
    return Response.json({ error: "Please pick your dates again." }, { status: 400 });
  }
  if (email && !EMAIL_RE.test(email)) {
    return Response.json({ error: "That email doesn't look right." }, { status: 400 });
  }
  if (digits && digits.length !== 10) {
    return Response.json({ error: "Please enter a 10-digit US phone number." }, { status: 400 });
  }
  if (!firstName || (isWaitlist && !lastName)) {
    return Response.json({ error: "Please add your first and last name." }, { status: 400 });
  }
  if (!email && !(isWaitlist && smsOk)) {
    return Response.json(
      { error: isWaitlist ? "Add an email, or a phone number with the text box checked." : "Add your email." },
      { status: 400 }
    );
  }

  const source = text(body.source, 30).toLowerCase().replace(/[^a-z0-9-]/g, "") || "direct";
  const dates = longRange(trip.checkIn, trip.checkOut);
  const names = cabins.map((c) => c.name).join(", ");

  try {
    const { id: contactId, phone: savedPhone } = await ghlUpsertContact({
      firstName,
      lastName: lastName || undefined,
      email: email || undefined,
      phone: digits ? `+1${digits}` : undefined,
      source: `Stay funnel (${source})`,
      fields: {
        ...tripFields(trip, names, isWaitlist ? "waitlist" : "saved-offer", cabins.map((c) => c.id)),
        ...(isWaitlist ? { [stayFields.key]: encodeWaitlistKey(trip, cabins.map((c) => c.id)) } : {}),
      },
    });

    const mainTag = isWaitlist ? stayTags.waitlist : stayTags.offerSaved;
    // Clear old tags first: GHL only fires "tag added" when the tag is new, so
    // without this a returning guest's second request would be silent.
    await ghlRemoveTags(
      contactId,
      isWaitlist ? [mainTag, stayTags.opened, stayTags.expired, stayTags.smsOk] : [mainTag]
    );
    if (isWaitlist && smsOk) await ghlAddTags(contactId, [stayTags.smsOk]);
    await ghlAddTags(contactId, [`src-${source}`, mainTag]);

    // GHL keeps one contact per phone number. If this phone already sits on a
    // different contact (say a guest who once texted us), GHL drops it from this
    // one without an error, and the "dates opened" text would go nowhere.
    // Flag it so Harry can merge the two in GHL.
    let phoneNote = "";
    if (digits && savedPhone?.replace(/\D/g, "").slice(-10) !== digits) {
      const owner = await ghlFindByPhone(`+1${digits}`).catch(() => null);
      if (owner && owner.id !== contactId) {
        await ghlAddTags(contactId, [stayTags.phoneConflict]).catch(() => {});
        phoneNote = ` Their phone (${digits}) is on another GHL contact (${owner.id}), so texts can't reach this one. Merge the two contacts.`;
      }
    }

    const consent = smsOk ? ` Agreed to texts about these dates at ${new Date().toISOString()}.` : "";
    await ghlAddNote(
      contactId,
      `${isWaitlist ? "Joined waitlist" : "Asked for the code by email"}: ${dates}, ${trip.guests} guests, ${names}. Came from: ${source}.${consent}${phoneNote}`
    ).catch((err) => console.error("Stay note failed:", err));

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Stay lead failed:", err);
    return Response.json({ error: "That didn't go through. Please try again." }, { status: 500 });
  }
}
