"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db, discussionPosts } from "./db";
import { getUser } from "./auth";
import { canUseSpace, spaces, type SpaceId } from "./discussion";

const schema = z.object({ space: z.enum(Object.keys(spaces) as [SpaceId, ...SpaceId[]]), parentId: z.string().uuid().optional().or(z.literal("")), title: z.string().trim().max(160).optional(), topic: z.string().optional(), body: z.string().trim().min(1).max(8000) });

export async function addPost(form: FormData) {
  const user = await getUser();
  if (!user) throw new Error("Not logged in");
  const d = schema.parse(Object.fromEntries(form));
  if (!(await canUseSpace(user.id, d.space, user.isAdmin))) throw new Error("No access");
  await db.insert(discussionPosts).values({ space: d.space, userId: user.id, parentId: d.parentId || null, title: d.parentId ? null : d.title || null, topic: d.topic || null, body: d.body });
  revalidatePath(spaces[d.space].path);
}
