"use client";

import { useActionState, useState } from "react";
import { setPassword, type SetPasswordState } from "./actions";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function SetPasswordForm({ token, email }: { token: string; email: string }) {
  const [state, action] = useActionState<SetPasswordState, FormData>(setPassword, {});
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const rules = [
    { ok: pw.length >= 10, text: "At least 10 characters" },
    { ok: pw.length > 0 && pw.toLowerCase() !== email.toLowerCase(), text: "Not your email address" },
  ];
  return (
    <form action={action} className="stack" style={{ ["--gap" as string]: "18px" }}>
      {state.errors && <div role="alert" className="notice notice--warn">{state.errors.join(" ")}</div>}
      <input type="hidden" name="token" value={token} />
      <div className="field">
        <label htmlFor="password">New password</label>
        <div style={{ position: "relative" }}>
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="new-password" required className="input" style={{ paddingRight: 76 }} value={pw} onChange={(e) => setPw(e.target.value)} />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} style={{ position: "absolute", right: 4, top: 4, height: 40, padding: "0 12px", border: 0, background: "transparent", color: "var(--navy)", fontFamily: "inherit", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>{show ? "Hide" : "Show"}</button>
        </div>
      </div>
      <ul aria-label="Password rules" style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
        {rules.map((r) => (
          <li key={r.text} style={{ fontSize: 14, color: r.ok ? "var(--ink)" : "var(--muted)" }}>{r.ok ? "✓" : "○"} {r.text}</li>
        ))}
      </ul>
      <div className="field">
        <label htmlFor="confirm">Type it again</label>
        <input id="confirm" name="confirm" type={show ? "text" : "password"} autoComplete="new-password" required className="input" />
      </div>
      <SubmitButton pendingText="Saving…">Save and log in</SubmitButton>
    </form>
  );
}
