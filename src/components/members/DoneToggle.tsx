"use client";

import { useOptimistic, useTransition } from "react";
import { setDone } from "@/lib/learning-actions";

export function DoneToggle({ itemKey, done, label = "Mark as done", doneLabel = "Done", path, asButton = false }: { itemKey: string; done: boolean; label?: string; doneLabel?: string; path?: string; asButton?: boolean }) {
  const [optimistic, setOptimistic] = useOptimistic(done);
  const [, start] = useTransition();
  const toggle = (v: boolean) => start(async () => { setOptimistic(v); await setDone(itemKey, v, path); });
  if (asButton)
    return (
      <button type="button" className={optimistic ? "btn btn--outline" : "btn"} onClick={() => toggle(!optimistic)} aria-pressed={optimistic}>
        {optimistic ? `✓ ${doneLabel}` : label}
      </button>
    );
  return (
    <label style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, minHeight: 44 }}>
      <input type="checkbox" checked={optimistic} onChange={(e) => toggle(e.target.checked)} style={{ width: 20, height: 20, margin: 0, accentColor: "var(--navy)" }} />
      {label}
    </label>
  );
}
