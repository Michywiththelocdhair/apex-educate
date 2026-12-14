"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db, users, licences, licenceMembers } from "@/lib/db";
import { createPasswordToken, getUser } from "@/lib/auth";
import { findPlan } from "@/lib/products";
import { sendEmail, siteUrl } from "@/lib/email";
import { inviteEmail } from "@/lib/emails/templates";

export type FormState = { ok?: string; error?: string };

export async function updateDetails(_: FormState, form: FormData): Promise<FormState> {
  const user = await getUser();
  if (!user) return { error: "Please log in again." };
  const name = String(form.get("name") ?? "").trim();
  const organisation = String(form.get("organisation") ?? "").trim();
  await db.update(users).set({ name, organisation: organisation || null }).where(eq(users.id, user.id));
  revalidatePath("/account");
  return { ok: "Saved." };
}

async function ownedLicence(licenceId: string) {
  const user = await getUser();
  if (!user) throw new Error("Not logged in");
  const [l] = await db.select().from(licences).where(and(eq(licences.id, licenceId), eq(licences.ownerId, user.id))).limit(1);
  if (!l) throw new Error("Not your plan");
  return { user, licence: l };
}

export async function inviteMember(_: FormState, form: FormData): Promise<FormState> {
  const parsed = z.object({ licenceId: z.string().uuid(), email: z.email() }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: "Enter a valid email address." };
  const { user, licence } = await ownedLicence(parsed.data.licenceId);
  const members = await db.select().from(licenceMembers).where(eq(licenceMembers.licenceId, licence.id));
  if (members.length >= licence.seats + 1) return { error: `All ${licence.seats} places on this plan are used. Remove someone, or get in touch to add more places.` };

  const email = parsed.data.email.toLowerCase();
  let [invitee] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  invitee ??= (await db.insert(users).values({ email, organisation: licence.organisation }).returning())[0];
  if (members.some((m) => m.userId === invitee.id)) return { error: "That person is already on your team." };
  await db.insert(licenceMembers).values({ licenceId: licence.id, userId: invitee.id, role: "member" });

  const product = findPlan(licence.productId, licence.planId)?.product.name ?? "Apex Educate";
  const inviter = user.name || user.email;
  const link = invitee.passwordHash ? `${siteUrl()}/login` : `${siteUrl()}/set-password?token=${await createPasswordToken(invitee.id, "invite", inviter)}`;
  await sendEmail({ to: email, ...inviteEmail(inviter, licence.organisation, product, link) });
  revalidatePath("/account");
  return { ok: `Invite sent to ${email}.` };
}

export async function removeMember(form: FormData) {
  const licenceId = String(form.get("licenceId"));
  const userId = String(form.get("userId"));
  const { user } = await ownedLicence(licenceId);
  if (userId === user.id) return;
  await db.delete(licenceMembers).where(and(eq(licenceMembers.licenceId, licenceId), eq(licenceMembers.userId, userId)));
  revalidatePath("/account");
}
