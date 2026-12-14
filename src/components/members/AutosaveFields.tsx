"use client";

import { useEffect, useRef, useState } from "react";
import { saveAnswers } from "@/lib/learning-actions";
import type { TextField } from "@/content/types";

// Text boxes that save as you type (about a second after you stop). Only the writer can see them.
export function AutosaveFields({ itemKey, fields, initial, numbered = false }: { itemKey: string; fields: TextField[]; initial: Record<string, string>; numbered?: boolean }) {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(Object.keys(initial).length ? "saved" : "idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (timer.current) clearTimeout(timer.current);
    setStatus("saving");
    timer.current = setTimeout(() => {
      saveAnswers(itemKey, values).then(() => setStatus("saved")).catch(() => setStatus("error"));
    }, 900);
  }, [values, itemKey]);

  return (
    <div className="stack" style={{ ["--gap" as string]: "20px" }}>
      <span aria-live="polite" className="small">
        {status === "saving" ? "Saving…" : status === "saved" ? "✓ Saved" : status === "error" ? "Couldn't save. Check your connection." : "Your answers save as you type."}
      </span>
      {fields.map((f, i) => (
        <div className="field" key={f.id}>
          <label htmlFor={`${itemKey}-${f.id}`} style={{ lineHeight: 1.5 }}>{numbered && !/^Task \d/.test(f.label) ? `${i + 1}. ` : ""}{f.label}</label>
          {f.type === "short" ? (
            <input id={`${itemKey}-${f.id}`} className="input" value={values[f.id] ?? ""} onChange={(e) => setValues({ ...values, [f.id]: e.target.value })} />
          ) : (
            <textarea id={`${itemKey}-${f.id}`} className="textarea" rows={4} value={values[f.id] ?? ""} onChange={(e) => setValues({ ...values, [f.id]: e.target.value })} />
          )}
          {f.hint && <span className="hint">{f.hint}</span>}
        </div>
      ))}
    </div>
  );
}
