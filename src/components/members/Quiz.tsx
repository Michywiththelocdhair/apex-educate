"use client";

import { useState, useTransition } from "react";
import { submitQuiz } from "@/lib/learning-actions";
import type { QuizQuestion } from "@/content/types";

type Result = Awaited<ReturnType<typeof submitQuiz>>;

export function Quiz({ courseSlug, moduleId, questions }: { courseSlug: string; moduleId: string; questions: Omit<QuizQuestion, "answer" | "explanation">[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [pending, start] = useTransition();
  const byId = new Map(result?.results.map((r) => [r.id, r]));

  return (
    <form
      className="stack"
      style={{ ["--gap" as string]: "24px" }}
      onSubmit={(e) => { e.preventDefault(); start(async () => setResult(await submitQuiz(courseSlug, moduleId, answers))); }}
    >
      {questions.map((q, qi) => {
        const r = byId.get(q.id);
        return (
          <fieldset key={q.id} style={{ border: 0, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
            <legend style={{ fontSize: 16, lineHeight: 1.5, marginBottom: 8 }}>{qi + 1}. {q.question}</legend>
            {q.options.map((o, oi) => {
              const id = `${moduleId}-${q.id}-${oi}`;
              const isAnswer = r && r.answer === oi;
              return (
                <label key={id} htmlFor={id} style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 44, padding: "0 12px", borderRadius: 6, background: r ? (isAnswer ? "var(--pale)" : answers[q.id] === String(oi) ? "var(--orange-pale)" : "transparent") : "transparent" }}>
                  <input id={id} type="radio" name={q.id} value={oi} disabled={!!r} checked={answers[q.id] === String(oi)} onChange={() => setAnswers({ ...answers, [q.id]: String(oi) })} style={{ width: 20, height: 20, margin: 0, accentColor: "var(--navy)" }} />
                  <span style={{ fontSize: 15 }}>{o}</span>
                  {isAnswer && <span className="small" style={{ marginLeft: "auto" }}>Right answer</span>}
                </label>
              );
            })}
            {r?.explanation && <p className="small" style={{ margin: "4px 0 0" }}>{r.explanation}</p>}
          </fieldset>
        );
      })}
      {result ? (
        <div className="row" role="status">
          <strong style={{ fontWeight: 600 }}>You got {result.score} out of {result.total}.</strong>
          <button type="button" className="btn btn--outline" onClick={() => { setResult(null); setAnswers({}); }}>Try again</button>
        </div>
      ) : (
        <div><button className="btn" disabled={pending || Object.keys(answers).length < questions.length}>{pending ? "Checking…" : "Check my answers"}</button></div>
      )}
    </form>
  );
}
