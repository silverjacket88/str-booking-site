import { NextRequest } from "next/server";
import { pms } from "@/lib/pms";
import { stayOffer } from "@/lib/stay/config";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const propertyId = searchParams.get("propertyId");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guests = Number(searchParams.get("guests") ?? "2");

  if (!propertyId || !checkIn || !checkOut) {
    return Response.json(
      { error: "propertyId, checkIn, and checkOut are required." },
      { status: 400 }
    );
  }

  try {
    const request = { propertyId, checkIn, checkOut, guests };
    // offer=1: this guest's first-choice cabin was booked and they switched.
    // The code replaces our automatic discounts, so only use it when it wins.
    const [quote, withCode] = await Promise.all([
      pms.getQuote(request),
      searchParams.get("offer") === "1"
        ? pms.getQuote({ ...request, discountCode: stayOffer.code }).catch(() => null)
        : null,
    ]);
    if (quote.available && withCode?.available && withCode.total < quote.total - 0.5) {
      const usual = new Set(quote.lineItems.map((i) => i.label));
      return Response.json({
        ...withCode,
        // OwnerRez labels this line with our internal note, so name it properly.
        lineItems: withCode.lineItems.map((i) =>
          i.amount < 0 && !usual.has(i.label)
            ? { ...i, label: `${stayOffer.percentOff}% off with ${stayOffer.code}` }
            : i
        ),
        offer: stayOffer,
      });
    }
    return Response.json(quote);
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Unable to price this stay." },
      { status: 500 }
    );
  }
}
