"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, users } from "@/lib/db";
import { findPasswordToken, hashPassword, passwordProblems, startSession, usePasswordToken } from "@/lib/auth";

export type SetPasswordState = { errors?: string[] };

export async function setPassword(_: SetPasswordState, form: FormData): Promise<SetPasswordState> {
  const token = String(form.get("token") ?? "");
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  const found = await findPasswordToken(token);
  if (!found) return { errors: ["This link has expired or has already been used. Ask for a new one below."] };
  const problems = passwordProblems(password, found.user.email);
  if (password !== confirm) problems.push("The two passwords don't match.");
  if (problems.length) return { errors: problems };
  if (!(await usePasswordToken(token))) return { errors: ["This link has already been used."] };
  await db.update(users).set({ passwordHash: await hashPassword(password) }).where(eq(users.id, found.user.id));
  await startSession(found.user.id);
  redirect("/learning?welcome=1");
}
