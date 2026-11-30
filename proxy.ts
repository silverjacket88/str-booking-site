import { NextRequest, NextResponse } from "next/server";
import { OWNER_DECK_COOKIE, OWNER_DECK_PASSWORD } from "@/lib/ownerDeck";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/owner-deck/login") {
    return NextResponse.next();
  }

  if (OWNER_DECK_PASSWORD && request.cookies.get(OWNER_DECK_COOKIE)?.value === OWNER_DECK_PASSWORD) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/owner-deck/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/owner-deck", "/owner-deck/:path*"],
};
