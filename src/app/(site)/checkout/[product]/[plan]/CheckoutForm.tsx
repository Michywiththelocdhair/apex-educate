"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { startCheckout, type CheckoutState } from "./actions";
import { SubmitButton } from "@/components/ui/SubmitButton";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset style={{ border: 0, margin: 0, padding: "28px 0 0", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 18 }}>
      <legend style={{ display: "flex", gap: 12, alignItems: "center", padding: 0, marginBottom: 4 }}>
        <span style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--navy)", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{n}</span>
        <span className="h3" style={{ fontSize: 22 }}>{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

export function CheckoutForm({ productId, planId, quantity, payLabel, cancelled }: { productId: string; planId: string; quantity: number; payLabel: string; cancelled: boolean }) {
  const [state, action] = useActionState<CheckoutState, FormData>(startCheckout, {});
  const [forWhom, setForWhom] = useState<"me" | "someone-else">("me");
  const e = state.errors ?? {};
  const err = (k: string) => (e[k] ? <span className="error" id={`${k}-error`}>{e[k]}</span> : null);
  const input = (name: string, label: string, opts: { type?: string; optional?: boolean; autoComplete?: string; hint?: string } = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}{opts.optional && <span className="small"> (optional)</span>}</label>
      <input id={name} name={name} type={opts.type ?? "text"} autoComplete={opts.autoComplete} required={!opts.optional} aria-invalid={!!e[name]} aria-describedby={e[name] ? `${name}-error` : undefined} className="input" />
      {opts.hint && <span className="hint">{opts.hint}</span>}
      {err(name)}
    </div>
  );

  return (
    <form action={action} className="stack" style={{ ["--gap" as string]: "28px" }} noValidate>
      {cancelled && <div role="status" className="notice">Payment was cancelled. Nothing has been charged. You can try again below.</div>}
      {e.form && <div role="alert" className="notice notice--warn">{e.form}</div>}
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="planId" value={planId} />
      <input type="hidden" name="quantity" value={quantity} />

      <Step n={1} title="Your details">
        <div className="form-grid">
          {input("firstName", "First name", { autoComplete: "given-name" })}
          {input("lastName", "Last name", { autoComplete: "family-name" })}
        </div>
        {input("email", "Email address", { type: "email", autoComplete: "email", hint: "Your login and receipt go here." })}
        <div className="form-grid">
          {input("organisation", "Organisation or school", { optional: true, autoComplete: "organization" })}
          {input("jobTitle", "Job title", { optional: true, autoComplete: "organization-title" })}
        </div>
      </Step>

      <Step n={2} title="Who is it for?">
        <div className="stack" style={{ ["--gap" as string]: "4px" }} role="radiogroup" aria-label="Who is it for?">
          {[
            ["me", "Me. I'll use it myself"],
            ["someone-else", "Someone else. I'm buying it for a colleague"],
          ].map(([v, l]) => (
            <label key={v} style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 44, fontSize: 15 }}>
              <input type="radio" name="forWhom" value={v} checked={forWhom === v} onChange={() => setForWhom(v as "me" | "someone-else")} style={{ width: 20, height: 20, accentColor: "var(--navy)", margin: 0 }} />
              {l}
            </label>
          ))}
        </div>
        {forWhom === "someone-else" && input("learnerEmail", "Learner's email", { type: "email", hint: "We'll send them their login." })}
      </Step>

      <Step n={3} title="Payment">
        <p className="p" style={{ fontSize: 15 }}>
          Next, you'll pay securely with Stripe by card, Apple Pay or Google Pay. You can add your billing address, a VAT number and a purchase order number there. We never see or store your card details.
        </p>
        <label className="checkbox">
          <input type="checkbox" name="terms" required aria-invalid={!!e.terms} />
          <span>I agree to the <Link href="/terms" target="_blank">terms and licence</Link>. I understand access starts straight away, so the 14-day cancellation right ends once I start using it.</span>
        </label>
        {err("terms")}
        <label className="checkbox">
          <input type="checkbox" name="newsletter" />
          <span>Send me Rachel's occasional newsletter. You can unsubscribe at any time.</span>
        </label>
        <SubmitButton className="btn btn--orange btn--full" pendingText="Taking you to payment…">{payLabel}</SubmitButton>
        <p className="small" style={{ margin: 0 }}>
          Need to pay by invoice? <Link href="/contact?topic=invoice">Request an invoice</Link> instead. We use your details as set out in our <Link href="/privacy">privacy notice</Link>.
        </p>
      </Step>
    </form>
  );
}
