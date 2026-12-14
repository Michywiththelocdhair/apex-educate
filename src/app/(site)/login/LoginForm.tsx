"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, type LoginState } from "./actions";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const [state, action] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="stack" style={{ ["--gap" as string]: "18px" }}>
      {notice && <div role="status" className="notice">{notice}</div>}
      {state.error && <div role="alert" className="notice notice--warn">{state.error}</div>}
      <input type="hidden" name="next" value={next ?? ""} />
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.email} className="input" />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="input" />
      </div>
      <Link href="/reset-password" style={{ alignSelf: "flex-end", fontSize: 14, marginTop: -8 }}>Forgot your password?</Link>
      <SubmitButton pendingText="Logging in…">Log in</SubmitButton>
      <p className="small" style={{ margin: 0 }}>Your account can be logged in on one device at a time. Logging in here signs you out anywhere else.</p>
    </form>
  );
}
