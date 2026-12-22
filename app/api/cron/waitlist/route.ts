import { NextRequest } from "next/server";
import { ghlAddTags, ghlFindByTag, ghlRemoveTags, ghlUpdateFields } from "@/lib/ghl";
import { properties } from "@/lib/data/properties";
import { stayTags } from "@/lib/stay/config";
import { CabinResult, checkCabins } from "@/lib/stay/search";
import { decodeWaitlistKey, needsPair, todayAtCabins, tripFields } from "@/lib/stay/trip";

export const maxDuration = 60;

/**
 * Runs on the schedule in vercel.json. For everyone tagged trip-waitlist it
 * re-checks their dates in OwnerRez. When a cabin they want has opened, the
 * tag swaps to trip-opened, and GHL's workflow sends the message.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const summary = { waiting: 0, opened: 0, expired: 0, unreadable: 0, failed: 0 };
  try {
    const contacts = await ghlFindByTag(stayTags.waitlist);
    const today = todayAtCabins();
    const cache = new Map<string, CabinResult[]>(); // one OwnerRez call per unique trip

    for (const contact of contacts) {
      try {
        const trip = contact.customFields?.map((f) => decodeWaitlistKey(f.value)).find(Boolean);
        if (!trip) {
          summary.unreadable++; // usually means the "Waitlist Key" field is missing in GHL
          continue;
        }
        if (trip.checkIn <= today) {
          await ghlAddTags(contact.id, [stayTags.expired]);
          await ghlRemoveTags(contact.id, [stayTags.waitlist]);
          summary.expired++;
          continue;
        }

        const cacheKey = `${trip.checkIn}|${trip.checkOut}|${trip.guests}`;
        const results = cache.get(cacheKey) ?? (await checkCabins(trip));
        cache.set(cacheKey, results);
        const open = results.filter((r) => r.status === "open" && trip.propertyIds.includes(r.id));
        // A big group needs both cabins, so one opening isn't news yet.
        if (!open.length || (needsPair(trip.guests) && open.length < trip.propertyIds.length)) {
          summary.waiting++;
          continue;
        }

        const names = properties.filter((p) => open.some((o) => o.id === p.id)).map((p) => p.name);
        // Rewrites every trip field, because the guest may have looked at other
        // dates since joining and the email must describe the ones that opened.
        await ghlUpdateFields(contact.id, tripFields(trip, names.join(" and "), "waitlist", open.map((o) => o.id)));
        await ghlAddTags(contact.id, [stayTags.opened]);
        await ghlRemoveTags(contact.id, [stayTags.waitlist]);
        summary.opened++;
      } catch (err) {
        summary.failed++;
        console.error(`Waitlist check failed for contact ${contact.id}:`, err);
      }
    }
    if (summary.unreadable) console.error("Waitlist contacts without a readable Waitlist Key:", summary);
    return Response.json(summary, { status: summary.failed || summary.unreadable ? 500 : 200 });
  } catch (err) {
    console.error("Waitlist run failed:", err);
    return Response.json({ error: "Waitlist run failed." }, { status: 500 });
  }
}
