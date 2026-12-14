"use server";

import { eq } from "drizzle-orm";
import { db, users } from "@/lib/db";
import { createPasswordToken } from "@/lib/auth";
import { sendEmail, siteUrl } from "@/lib/email";
import { resetEmail } from "@/lib/emails/templates";

export type ResetState = { sentTo?: string };

export async function requestReset(_: ResetState, form: FormData): Promise<ResetState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  // We always show the same message, so nobody can use this form to find out who has an account.
  if (user) {
    const token = await createPasswordToken(user.id, "reset");
    await sendEmail({ to: user.email, ...resetEmail(`${siteUrl()}/set-password?token=${token}`) });
  }
  return { sentTo: email };
}
