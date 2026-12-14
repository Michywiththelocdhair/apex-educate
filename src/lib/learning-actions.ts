"use server";
// Saving progress, task answers, quiz attempts and anonymous surveys from the member area.
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { db, progress, responses, quizAttempts, surveyResponses, preferences } from "./db";
import { getUser } from "./auth";
import { findModule } from "@/content";

async function me() {
  const user = await getUser();
  if (!user) throw new Error("Not logged in");
  return user;
}

export async function setDone(itemKey: string, done: boolean, path?: string) {
  const user = await me();
  if (done) await db.insert(progress).values({ userId: user.id, itemKey }).onConflictDoNothing();
  else await db.delete(progress).where(and(eq(progress.userId, user.id), eq(progress.itemKey, itemKey)));
  if (path) revalidatePath(path);
}

export async function saveAnswers(itemKey: string, data: Record<string, string>) {
  const user = await me();
  await db
    .insert(responses)
    .values({ userId: user.id, itemKey, data })
    .onConflictDoUpdate({ target: [responses.userId, responses.itemKey], set: { data, updatedAt: new Date() } });
  return { savedAt: new Date().toISOString() };
}

export async function submitQuiz(courseSlug: string, moduleId: string, answers: Record<string, string>) {
  const user = await me();
  const mod = findModule(courseSlug, moduleId);
  if (!mod?.quiz) throw new Error("No quiz");
  const results = mod.quiz.map((q) => ({ id: q.id, correct: Number(answers[q.id]) === q.answer, answer: q.answer, explanation: q.explanation ?? "" }));
  const score = results.filter((r) => r.correct).length;
  await db.insert(quizAttempts).values({ userId: user.id, quizKey: `${courseSlug}/${moduleId}/quiz`, score, total: results.length, answers });
  await db.insert(progress).values({ userId: user.id, itemKey: `${courseSlug}/${moduleId}/quiz` }).onConflictDoNothing();
  return { score, total: results.length, results };
}

/** Anonymous: the answers are stored without the person's id. We only record that they've sent it. */
export async function submitSurvey(surveyKey: string, data: Record<string, string>) {
  const user = await me();
  await db.insert(surveyResponses).values({ surveyKey, organisation: user.organisation, data });
  await db.insert(progress).values({ userId: user.id, itemKey: `${surveyKey}/sent` }).onConflictDoNothing();
}

export async function setToolkitVersion(version: "england" | "wales" | "cymraeg") {
  const user = await me();
  await db.insert(preferences).values({ userId: user.id, toolkitVersion: version }).onConflictDoUpdate({ target: preferences.userId, set: { toolkitVersion: version } });
}
