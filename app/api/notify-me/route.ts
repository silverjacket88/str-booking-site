import { NextRequest } from "next/server";
import { ghlUpsertContactWithTags } from "@/lib/ghl";
import { properties } from "@/lib/data/properties";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { email: rawEmail, propertyId, date } = body as Record<string, unknown>;
  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";

  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const property =
    typeof propertyId === "string" ? properties.find((p) => p.id === propertyId) : undefined;

  const tags = ["Waitlist", "Source: Calendar Notify Me"];
  if (property) tags.push(`Property: ${property.name}`);
  if (typeof date === "string" && date) tags.push(`Requested date: ${date}`);

  try {
    await ghlUpsertContactWithTags({
      email,
      source: "Website Calendar Notify Me",
      tags,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Notify-me signup failed:", err);
    return Response.json({ error: "Unable to sign up right now. Please try again." }, { status: 500 });
  }
}
