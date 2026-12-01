import { NextRequest } from "next/server";
import { ghlUpsertContactWithTags } from "@/lib/ghl";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { email: rawEmail } = body as Record<string, unknown>;
  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";

  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    await ghlUpsertContactWithTags({
      email,
      source: "Website Footer Newsletter",
      tags: ["Newsletter Subscriber", "Source: Website Footer"],
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Newsletter signup failed:", err);
    return Response.json({ error: "Unable to sign up right now. Please try again." }, { status: 500 });
  }
}
