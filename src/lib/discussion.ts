import "server-only";
import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { db, discussionPosts, users, licences, licenceMembers } from "./db";
import { accessTo } from "./access";

// Who can see each discussion space.
export const spaces = {
  "equilead-2026": { title: "Cohort discussion", product: "equilead", edition: null, back: "/learning/equilead", path: "/learning/equilead/discussion", topics: ["This month's toolkit", "Questions for Rachel", "General"] },
  gems: { title: "GEMS staff discussion", product: "hri", edition: "gems", back: "/learning/handling-racist-incidents", path: "/learning/handling-racist-incidents/discussion", topics: ["Responding to incidents", "Questions for Rachel", "General"] },
} as const;
export type SpaceId = keyof typeof spaces;

export async function canUseSpace(userId: string, space: SpaceId, isAdmin = false) {
  if (isAdmin) return true;
  const cfg = spaces[space];
  const licence = await accessTo(userId, cfg.product);
  if (!licence) return false;
  return !cfg.edition || licence.edition === cfg.edition || licence.edition === "standalone";
}

export async function postsIn(space: SpaceId) {
  const threads = await db
    .select({ post: discussionPosts, author: { name: users.name, organisation: users.organisation, isAdmin: users.isAdmin } })
    .from(discussionPosts)
    .innerJoin(users, eq(users.id, discussionPosts.userId))
    .where(and(eq(discussionPosts.space, space), isNull(discussionPosts.parentId)))
    .orderBy(desc(discussionPosts.createdAt))
    .limit(50);
  const ids = threads.map((t) => t.post.id);
  const replies = ids.length
    ? await db
        .select({ post: discussionPosts, author: { name: users.name, organisation: users.organisation, isAdmin: users.isAdmin } })
        .from(discussionPosts)
        .innerJoin(users, eq(users.id, discussionPosts.userId))
        .where(inArray(discussionPosts.parentId, ids))
        .orderBy(discussionPosts.createdAt)
    : [];
  return threads.map((t) => ({ ...t, replies: replies.filter((r) => r.post.parentId === t.post.id) }));
}

export async function cohortSize(product: string) {
  const rows = await db.select({ userId: licenceMembers.userId, org: licences.organisation }).from(licenceMembers).innerJoin(licences, eq(licences.id, licenceMembers.licenceId)).where(eq(licences.productId, product));
  return { leaders: new Set(rows.map((r) => r.userId)).size, schools: new Set(rows.map((r) => r.org).filter(Boolean)).size };
}
