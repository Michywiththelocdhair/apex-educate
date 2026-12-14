"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, users } from "@/lib/db";
import { checkPassword, startSession, endSession } from "@/lib/auth";

export type LoginState = { error?: string; email?: string };

export async function login(_: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const next = String(form.get("next") ?? "");
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!user?.passwordHash || !(await checkPassword(password, user.passwordHash))) {
    return { error: "That email and password don't match. Check them and try again, or reset your password.", email };
  }
  await startSession(user.id);
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/learning");
}

export async function logout() {
  await endSession();
  redirect("/login?signed-out=1");
}
