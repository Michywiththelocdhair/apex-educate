"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setToolkitVersion } from "@/lib/learning-actions";

const OPTIONS = [["england", "England"], ["wales", "Wales (English)"], ["cymraeg", "Cymraeg"]] as const;

export function VersionSwitch({ current }: { current: "england" | "wales" | "cymraeg" }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <fieldset style={{ border: 0, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8, maxWidth: 560 }} aria-busy={pending}>
      <legend style={{ fontSize: 15, padding: 0, marginBottom: 8 }}>Which version do you need?</legend>
      <div style={{ display: "flex", gap: 4, padding: 4, border: "1px solid rgba(18,19,19,0.2)", borderRadius: 6, background: "#fff" }}>
        {OPTIONS.map(([v, label]) => (
          <label key={v} style={{ flex: "1 1 0", minHeight: 44, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 4, cursor: "pointer", fontSize: 15, whiteSpace: "nowrap", background: current === v ? "var(--navy)" : "#fff", color: current === v ? "#fff" : "var(--ink)", position: "relative", padding: "0 8px" }}>
            <input type="radio" name="version" value={v} checked={current === v} className="sr-only" onChange={() => start(async () => { await setToolkitVersion(v); router.refresh(); })} />
            {label}
          </label>
        ))}
      </div>
      <span className="small">Every document below switches to this version. We'll remember your choice.</span>
    </fieldset>
  );
}
