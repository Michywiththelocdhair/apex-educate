"use client";

import { useState, useTransition } from "react";
import { submitSurvey, saveAnswers } from "@/lib/learning-actions";
import type { SurveyQuestion } from "@/content/types";

// mode "anonymous": answers go to the Apex team with no name attached.
// mode "private": answers are saved to the person's account (e.g. the leadership survey) and scored.
export function Survey({ surveyKey, questions, sent, mode = "anonymous", initial = {}, submitLabel }: { surveyKey: string; questions: SurveyQuestion[]; sent?: boolean; mode?: "anonymous" | "private"; initial?: Record<string, string>; submitLabel?: string }) {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [done, setDone] = useState(!!sent);
  const [pending, start] = useTransition();
  const scaleQs = questions.filter((q) => q.type === "scale");
  const score = scaleQs.reduce((t, q) => t + (Number(values[q.id]) || 0), 0);

  if (done && mode === "anonymous") return <p role="status" className="notice">Thank you. Your answers have been sent anonymously.</p>;

  return (
    <form
      className="stack"
      style={{ ["--gap" as string]: "22px" }}
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          if (mode === "anonymous") await submitSurvey(surveyKey, values);
          else await saveAnswers(surveyKey, values);
          setDone(true);
        });
      }}
    >
      {questions.map((q) =>
        q.type === "scale" ? (
          <fieldset key={q.id} style={{ border: 0, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            <legend style={{ fontSize: 16, lineHeight: 1.5, marginBottom: 8 }}>{q.question}</legend>
            <div style={{ display: "flex", gap: 8 }}>
              {[1, 2, 3, 4, 5].map((n) => {
                const on = values[q.id] === String(n);
                return (
                  <label key={n} style={{ width: 48, height: 48, borderRadius: 6, border: `1px solid ${on ? "var(--navy)" : "var(--field)"}`, background: on ? "var(--navy)" : "#fff", color: on ? "#fff" : "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
                    <input type="radio" name={q.id} value={n} checked={on} onChange={() => setValues({ ...values, [q.id]: String(n) })} className="sr-only" />
                    {n}
                  </label>
                );
              })}
            </div>
            {(q.low || q.high) && <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 272, fontSize: 13, color: "var(--muted)" }}><span>{q.low}</span><span>{q.high}</span></div>}
          </fieldset>
        ) : q.type === "choice" ? (
          <fieldset key={q.id} style={{ border: 0, margin: 0, padding: 0 }}>
            <legend style={{ fontSize: 16, marginBottom: 8 }}>{q.question}</legend>
            {q.options.map((o) => (
              <label key={o} style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 44 }}>
                <input type="radio" name={q.id} value={o} checked={values[q.id] === o} onChange={() => setValues({ ...values, [q.id]: o })} style={{ width: 20, height: 20, margin: 0 }} /> {o}
              </label>
            ))}
          </fieldset>
        ) : (
          <div className="field" key={q.id}>
            <label htmlFor={`${surveyKey}-${q.id}`}>{q.question}{q.optional && <span className="small"> (optional)</span>}</label>
            <textarea id={`${surveyKey}-${q.id}`} className="textarea" rows={3} value={values[q.id] ?? ""} onChange={(e) => setValues({ ...values, [q.id]: e.target.value })} />
          </div>
        ),
      )}
      {mode === "private" && scaleQs.length > 0 && (
        <p className="notice" role="status">Your score: <strong style={{ marginLeft: 6 }}>{score} out of {scaleQs.length * 5}</strong></p>
      )}
      <div className="row">
        <button className="btn" disabled={pending}>{pending ? "Sending…" : submitLabel ?? (mode === "anonymous" ? "Send anonymously" : "Save my answers")}</button>
        {done && mode === "private" && <span className="small" role="status">✓ Saved</span>}
      </div>
    </form>
  );
}
