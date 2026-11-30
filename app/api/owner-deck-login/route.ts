import { NextRequest, NextResponse } from "next/server";
import { OWNER_DECK_COOKIE, OWNER_DECK_PASSWORD } from "@/lib/ownerDeck";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const password = typeof body?.password === "string" ? body.password : "";

  if (!OWNER_DECK_PASSWORD || password !== OWNER_DECK_PASSWORD) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(OWNER_DECK_COOKIE, OWNER_DECK_PASSWORD, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
  return response;
}
