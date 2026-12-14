// Who can open what. A person can use a product if they belong to a licence for it that is
// active, lifetime, or within its 14-day grace period after a failed renewal.
import "server-only";
import { and, eq } from "drizzle-orm";
import { db, licences, licenceMembers } from "./db";

export type Licence = typeof licences.$inferSelect;
export type AccessState = "active" | "grace" | "paused";

export function accessState(l: Licence, now = new Date()): AccessState {
  if (l.status === "cancelled") return "paused";
  if (l.lifetime) return "active";
  // Stripe renewals can take a little while to confirm, so allow 2 days' leeway at the end of a period.
  const leeway = l.source === "stripe" ? 2 * 864e5 : 0;
  if (l.status === "active" && (!l.currentPeriodEnd || l.currentPeriodEnd.getTime() + leeway > now.getTime())) return "active";
  if (l.status === "past_due" && l.graceUntil && l.graceUntil > now) return "grace";
  return "paused";
}

export async function licencesFor(userId: string) {
  const rows = await db
    .select({ licence: licences, role: licenceMembers.role })
    .from(licenceMembers)
    .innerJoin(licences, eq(licences.id, licenceMembers.licenceId))
    .where(eq(licenceMembers.userId, userId));
  return rows.map((r) => ({ ...r.licence, role: r.role, state: accessState(r.licence) }));
}

/** The licence that gives this person access to a product, or null. */
export async function accessTo(userId: string, productId: string) {
  const rows = await db
    .select({ licence: licences, role: licenceMembers.role })
    .from(licenceMembers)
    .innerJoin(licences, eq(licences.id, licenceMembers.licenceId))
    .where(and(eq(licenceMembers.userId, userId), eq(licences.productId, productId)));
  const usable = rows.map((r) => ({ ...r.licence, role: r.role, state: accessState(r.licence) })).filter((l) => l.state !== "paused");
  return usable.sort((a, b) => (a.state === "active" ? -1 : 1) - (b.state === "active" ? -1 : 1))[0] ?? null;
}
