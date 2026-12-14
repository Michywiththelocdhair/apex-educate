// Adds an email address to MailerLite. Set MAILERLITE_API_KEY and MAILERLITE_GROUP_ID in .env.local.
import { NextResponse } from "next/server";
import { z } from "zod";

export async function POST(req: Request) {
  const parsed = z.object({ email: z.email() }).safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });

  const key = process.env.MAILERLITE_API_KEY;
  if (!key) {
    console.log("Newsletter sign-up (MailerLite not set up yet):", parsed.data.email);
    return NextResponse.json({ ok: true });
  }
  const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email: parsed.data.email, groups: process.env.MAILERLITE_GROUP_ID ? [process.env.MAILERLITE_GROUP_ID] : [] }),
  });
  if (!res.ok) return NextResponse.json({ error: "Sign-up failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
