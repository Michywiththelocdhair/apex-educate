"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestReset, type ResetState } from "./actions";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function ResetForm() {
  const [state, action] = useActionState<ResetState, FormData>(requestReset, {});
  if (state.sentTo)
    return (
      <div className="stack" style={{ ["--gap" as string]: "12px" }} role="status">
        <p className="eyebrow eyebrow--orange">Check your email</p>
        <h1 className="h2">We've sent you a link</h1>
        <p className="p">If <strong>{state.sentTo}</strong> has an account, the email will arrive in a minute or two. The link works for 1 hour.</p>
        <p className="small" style={{ margin: 0 }}>Nothing there? Check your junk folder, or <Link href="/reset-password">send it again</Link>. Still stuck? Email <a href="mailto:admin@apex-educate.co.uk">admin@apex-educate.co.uk</a>.</p>
      </div>
    );
  return (
    <>
      <div className="stack" style={{ ["--gap" as string]: "12px" }}>
        <p className="eyebrow">Members</p>
        <h1 className="h1">Reset your password</h1>
        <p className="lead">Enter the email you use to log in. We'll send you a link to choose a new password.</p>
      </div>
      <form action={action} className="stack" style={{ ["--gap" as string]: "18px" }}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="input" />
        </div>
        <SubmitButton pendingText="Sending…">Send reset link</SubmitButton>
        <Link href="/login" style={{ fontSize: 14 }}>← Back to log in</Link>
      </form>
    </>
  );
}
