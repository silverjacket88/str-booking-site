import { NextRequest } from "next/server";
import { checkCabins, checkoutUrl } from "@/lib/stay/search";
import { stayOffer } from "@/lib/stay/config";
import { parseTrip } from "@/lib/stay/trip";

/** Last live check of the chosen cabin, then the OwnerRez checkout link. The
 *  code always goes along: OwnerRez ignores it on dates it doesn't cover. */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const trip = parseTrip(q.get("checkIn"), q.get("checkOut"), q.get("guests"));
  const propertyId = q.get("propertyId") ?? "";
  if (!trip) return Response.json({ error: "Please pick valid dates and guests." }, { status: 400 });

  try {
    const cabin = (await checkCabins(trip)).find((c) => c.id === propertyId);
    if (!cabin) return Response.json({ error: "Unknown cabin." }, { status: 400 });
    if (cabin.status !== "open") return Response.json({ available: false });
    return Response.json({
      available: true,
      checkoutUrl: checkoutUrl(propertyId, trip, stayOffer.code),
    });
  } catch (err) {
    console.error("Stay reserve failed:", err);
    return Response.json({ error: "calendar_unreachable" }, { status: 502 });
  }
}
