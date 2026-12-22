import { NextRequest } from "next/server";
import { canBook, checkCabins, codeLowersPrice, findAlternatives, Alternative } from "@/lib/stay/search";
import { MAX_PARTY, PAIR_IDS, stayOffer } from "@/lib/stay/config";
import { needsPair, parseTrip, splitPair } from "@/lib/stay/trip";

/** Live check of all cabins. Also says whether the code can be promised for
 *  these dates, and finds nearby open dates when nothing is free.
 *  With propertyId (a cabin's own page), nearby dates are for that cabin only,
 *  whenever it is booked, and the code is offered only for switching to another
 *  open cabin. offer=no skips the code
 *  check (and its two extra pricing calls) for pages that never show it. */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const trip = parseTrip(q.get("checkIn"), q.get("checkOut"), q.get("guests"), MAX_PARTY);
  if (!trip) return Response.json({ error: "Please pick valid dates and guests." }, { status: 400 });

  const focusId = q.get("propertyId");
  try {
    const cabins = await checkCabins(trip);
    if (focusId) {
      const focus = cabins.find((c) => c.id === focusId);
      if (!focus) return Response.json({ error: "Unknown cabin." }, { status: 400 });
      const isBooked = focus.status === "booked";
      const other = isBooked && !needsPair(trip.guests) && cabins.find((c) => c.status === "open");
      const [nearby, switchOffer] = await Promise.all([
        isBooked
          ? findAlternatives(trip, { onlyId: focusId }).catch((err) => {
              console.error("Stay alternatives failed:", err);
              return [];
            })
          : [],
        other
          ? codeLowersPrice(other.id, trip).catch((err) => {
              console.error("Stay offer pricing failed:", err);
              return false;
            })
          : false,
      ]);
      return Response.json({ cabins, alternatives: nearby, offer: switchOffer ? stayOffer : null });
    }
    const firstOpen = canBook(trip, cabins) && cabins.find((c) => c.status === "open");
    let alternatives: Alternative[] = [];
    let codeWorks = false;

    // Both extras are allowed to fail: the guest still sees the right screen.
    if (firstOpen && q.get("offer") !== "no") {
      // The code's date limits are the same for every cabin, so one is enough.
      const [id, guests] = needsPair(trip.guests)
        ? [PAIR_IDS[0], splitPair(trip.guests)[0]]
        : [firstOpen.id, trip.guests];
      codeWorks = await codeLowersPrice(id, { ...trip, guests }).catch((err) => {
        console.error("Stay offer pricing failed:", err);
        return false;
      });
    } else if (!firstOpen) {
      alternatives = await findAlternatives(trip).catch((err) => {
        console.error("Stay alternatives failed:", err);
        return [];
      });
    }
    return Response.json({ cabins, alternatives, offer: codeWorks ? stayOffer : null });
  } catch (err) {
    console.error("Stay search failed:", err);
    return Response.json({ error: "calendar_unreachable" }, { status: 502 });
  }
}
