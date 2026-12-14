import "server-only";
import { eq } from "drizzle-orm";
import { db, preferences } from "./db";

export async function toolkitVersion(userId: string) {
  const [p] = await db.select().from(preferences).where(eq(preferences.userId, userId)).limit(1);
  return p?.toolkitVersion ?? "england";
}
