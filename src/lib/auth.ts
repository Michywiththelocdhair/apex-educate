// Logins, sessions and password links.
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { and, eq, gt, isNull, ne } from "drizzle-orm";
import { db, users, sessions, passwordTokens } from "./db";

const SESSION_COOKIE = "apex_session";
const SESSION_DAYS = 30;

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");
const newToken = () => randomBytes(32).toString("base64url");

export const hashPassword = (password: string) => bcrypt.hash(password, 12);
export const checkPassword = (password: string, hash: string) => bcrypt.compare(password, hash);

export function passwordProblems(password: string, email: string) {
  const problems: string[] = [];
  if (password.length < 10) problems.push("Use at least 10 characters.");
  if (password.toLowerCase() === email.toLowerCase()) problems.push("Don't use your email address.");
  if (COMMON.has(password.toLowerCase())) problems.push("That password is too common.");
  return problems;
}
const COMMON = new Set(["password12", "password123", "1234567890", "qwertyuiop", "letmein123", "iloveyou12", "welcome123", "apexeducate"]);

/** Logs a user in on this browser and signs them out everywhere else. */
export async function startSession(userId: string) {
  const token = newToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 864e5);
  await db.delete(sessions).where(eq(sessions.userId, userId));
  await db.insert(sessions).values({ id: sha256(token), userId, expiresAt });
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires: expiresAt });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.delete(sessions).where(eq(sessions.id, sha256(token)));
  jar.delete(SESSION_COOKIE);
}

/** The logged-in user, or null. Cached for the length of one request. */
export const getUser = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const rows = await db
    .select({ user: users })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.id, sha256(token)), gt(sessions.expiresAt, new Date())))
    .limit(1);
  return rows[0]?.user ?? null;
});

/** Use at the top of any member page. Sends people to /login if they aren't logged in. */
export async function requireUser(next?: string) {
  const user = await getUser();
  if (!user) redirect(next ? `/login?next=${encodeURIComponent(next)}` : "/login");
  return user;
}

/** Was this browser signed out because the account logged in somewhere else? */
export async function hasStaleSessionCookie() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return !!token && !(await getUser());
}

/** Creates a single-use link token. Reset links last 1 hour, invites 7 days. */
export async function createPasswordToken(userId: string, purpose: "reset" | "invite", invitedBy?: string) {
  const token = newToken();
  const hours = purpose === "reset" ? 1 : 24 * 7;
  await db.insert(passwordTokens).values({ id: sha256(token), userId, purpose, invitedBy, expiresAt: new Date(Date.now() + hours * 36e5) });
  return token;
}

export async function findPasswordToken(token: string) {
  const rows = await db
    .select({ token: passwordTokens, user: users })
    .from(passwordTokens)
    .innerJoin(users, eq(users.id, passwordTokens.userId))
    .where(and(eq(passwordTokens.id, sha256(token)), gt(passwordTokens.expiresAt, new Date()), isNull(passwordTokens.usedAt)))
    .limit(1);
  return rows[0] ?? null;
}

export async function usePasswordToken(token: string) {
  const id = sha256(token);
  const [row] = await db.update(passwordTokens).set({ usedAt: new Date() }).where(and(eq(passwordTokens.id, id), isNull(passwordTokens.usedAt))).returning();
  if (row) await db.update(passwordTokens).set({ usedAt: new Date() }).where(and(eq(passwordTokens.userId, row.userId), ne(passwordTokens.id, id), isNull(passwordTokens.usedAt)));
  return row ?? null;
}

export function initials(name: string, email: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return (parts[0] ?? email).slice(0, 2).toUpperCase();
}
