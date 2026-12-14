import "server-only";
import { and, eq, like, inArray } from "drizzle-orm";
import { db, progress, responses } from "./db";

export async function doneKeys(userId: string, prefix: string) {
  const rows = await db.select({ key: progress.itemKey }).from(progress).where(and(eq(progress.userId, userId), like(progress.itemKey, `${prefix}%`)));
  return new Set(rows.map((r) => r.key));
}

export async function savedAnswers(userId: string, itemKey: string) {
  const [row] = await db.select().from(responses).where(and(eq(responses.userId, userId), eq(responses.itemKey, itemKey))).limit(1);
  return (row?.data ?? {}) as Record<string, string>;
}

/** For team owners: which items each colleague has finished. Never their answers. */
export async function completionFor(userIds: string[], prefix: string) {
  if (!userIds.length) return new Map<string, Set<string>>();
  const rows = await db.select().from(progress).where(and(inArray(progress.userId, userIds), like(progress.itemKey, `${prefix}%`)));
  const map = new Map<string, Set<string>>();
  for (const r of rows) (map.get(r.userId) ?? map.set(r.userId, new Set()).get(r.userId)!).add(r.itemKey);
  return map;
}
