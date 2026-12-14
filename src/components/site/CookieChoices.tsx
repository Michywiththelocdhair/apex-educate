"use client";

import { useEffect, useState } from "react";
import { readConsent, saveConsent, type Consent } from "./consent";

// The live cookie choices box on the /cookies page.
export function CookieChoices() {
  const [c, setC] = useState<Consent>({ video: false, analytics: false });
  const [saved, setSaved] = useState(false);
  useEffect(() => { const x = readConsent(); if (x) setC(x); }, []);

  const save = (next: Consent) => { saveConsent(next); setC(next); setSaved(true); };
  const row = (label: string, desc: string, control: React.ReactNode) => (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
      <span style={{ display: "flex", flexDirection: "column", gap: 4 }}><span style={{ fontSize: 17 }}>{label}</span><span style={{ fontSize: 15, lineHeight: 1.55, color: "var(--body)" }}>{desc}</span></span>
      {control}
    </div>
  );
  const sw = (key: keyof Consent, label: string) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <input id={`ck-${key}`} type="checkbox" role="switch" checked={c[key]} onChange={(e) => { setC({ ...c, [key]: e.target.checked }); setSaved(false); }} style={{ width: 44, height: 24, accentColor: "var(--navy)", margin: 0 }} aria-label={label} />
      <span style={{ fontSize: 14, color: "var(--muted)" }}>{c[key] ? "On" : "Off"}</span>
    </span>
  );

  return (
    <div className="card card--cream" style={{ gap: 14 }}>
      <h3 className="h3" style={{ fontSize: 22 }}>Your cookie choices</h3>
      <div style={{ borderBottom: "1px solid var(--line)" }}>
        {row("Strictly necessary", "Keep you logged in, remember your cookie choices and keep checkout secure.", <span className="small">Always on</span>)}
        {row("Video", "Let course videos play from our video provider (Bunny Stream), which may set its own cookies.", sw("video", "Video cookies"))}
        {row("Analytics", "Help us see which pages are useful. Off unless you turn it on.", sw("analytics", "Analytics cookies"))}
      </div>
      <div className="row" style={{ ["--gap" as string]: "12px" }}>
        <button className="btn" onClick={() => save(c)}>Save my choices</button>
        <button className="btn btn--outline" onClick={() => save({ video: false, analytics: false })}>Reject all optional</button>
        {saved && <span role="status" className="small">Saved.</span>}
      </div>
    </div>
  );
}
