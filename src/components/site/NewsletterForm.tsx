"use client";

import { useState } from "react";

// Sends the email address to /api/newsletter, which adds it to MailerLite.
export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const email = new FormData(e.currentTarget).get("email");
    const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    setState(res.ok ? "done" : "error");
  }

  if (state === "done") return <p role="status" style={{ margin: 0, fontSize: 15, color: dark ? "#e6e7e3" : "var(--ink)" }}>Thanks. Please check your inbox to confirm.</p>;

  return (
    <form onSubmit={onSubmit} className="stack" style={{ ["--gap" as string]: "8px", maxWidth: 380, marginTop: 8 }}>
      <label htmlFor="newsletter-email" style={{ fontSize: 14, color: dark ? "#e6e7e3" : "var(--ink)" }}>Get Rachel's newsletter</label>
      <div style={{ display: "flex", gap: 8 }}>
        <input id="newsletter-email" name="email" type="email" required autoComplete="email" className="input" placeholder="Your email" />
        <button className={dark ? "btn btn--light" : "btn"} disabled={state === "sending"}>Sign up</button>
      </div>
      {state === "error" && <span className="error" style={{ color: dark ? "#f3b49a" : undefined }}>Something went wrong. Please try again.</span>}
    </form>
  );
}
