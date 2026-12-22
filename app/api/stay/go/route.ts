import { NextRequest } from "next/server";
import { PAIR_IDS } from "@/lib/stay/config";
import { checkCabins, checkoutUrl, codeToSend } from "@/lib/stay/search";
import { parseTrip } from "@/lib/stay/trip";

/**
 * The two numbered buttons for big groups. Each opens in its own tab, so this
 * is a plain link that re-checks live and then forwards to OwnerRez checkout.
 * The first one tapped also passes `with` (the other cabin), so nobody pays for
 * one half of the pair after the other half has gone. If anything isn't open, the
 * guest lands back on the pair, which shows the current state.
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const trip = parseTrip(q.get("checkIn"), q.get("checkOut"), q.get("guests"));
  const id = q.get("propertyId") ?? "";
  const other = q.get("with");
  const fromStay = q.get("from") === "stay"; // the social funnel, which offers the code
  const back = new URL(fromStay ? "/stay" : "/cabins", request.nextUrl.origin);
  if (!trip || !PAIR_IDS.includes(id)) return Response.redirect(back.toString(), 302);

  back.search = new URLSearchParams({
    [fromStay ? "in" : "checkIn"]: trip.checkIn,
    [fromStay ? "out" : "checkOut"]: trip.checkOut,
    guests: q.get("party") ?? String(trip.guests),
    ...(fromStay && q.get("src") ? { src: q.get("src")! } : {}),
  }).toString();

  try {
    // Availability only. The group was already split to fit each cabin.
    const cabins = await checkCabins({ ...trip, guests: 1 });
    const isOpen = (cabinId: string) => cabins.some((c) => c.id === cabinId && c.status === "open");
    if (!isOpen(id) || (other && !isOpen(other))) return Response.redirect(back.toString(), 302);
    const code = fromStay ? await codeToSend(id, trip) : undefined;
    return Response.redirect(checkoutUrl(id, trip, code), 302);
  } catch (err) {
    console.error("Pair checkout check failed:", err);
    return Response.redirect(back.toString(), 302);
  }
}
