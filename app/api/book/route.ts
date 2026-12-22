import { NextRequest } from "next/server";
import { pms } from "@/lib/pms";
import { stayOffer } from "@/lib/stay/config";
import { checkCabins, codeToSend } from "@/lib/stay/search";
import { parseTrip } from "@/lib/stay/trip";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { propertyId, checkIn, checkOut, guests, offer } = body as Record<string, unknown>;

  if (
    typeof propertyId !== "string" ||
    !propertyId ||
    typeof checkIn !== "string" ||
    !checkIn ||
    typeof checkOut !== "string" ||
    !checkOut
  ) {
    return Response.json({ error: "Missing required booking fields." }, { status: 400 });
  }

  const guestCount = Number(guests);
  const safeGuests = Number.isFinite(guestCount) && guestCount > 0 ? Math.floor(guestCount) : 2;

  const trip = parseTrip(checkIn, checkOut, safeGuests);
  if (!trip) return Response.json({ error: "Please pick valid dates and guests." }, { status: 400 });

  try {
    // Last live check, so nobody is sent to checkout for nights that just went.
    const cabin = (await checkCabins(trip)).find((c) => c.id === propertyId);
    if (cabin?.status !== "open") return Response.json({ error: "taken" }, { status: 409 });

    const confirmation = await pms.createBooking({
      propertyId,
      checkIn,
      checkOut,
      guests: safeGuests,
      discountCode: offer === stayOffer.code ? await codeToSend(propertyId, trip) : undefined,
    });
    return Response.json(confirmation);
  } catch (err) {
    // Log full detail server-side only; the client gets a generic message
    // so we don't leak internal file paths / env var names to callers.
    console.error("createBooking failed:", err);
    return Response.json({ error: "Unable to complete booking." }, { status: 500 });
  }
}
