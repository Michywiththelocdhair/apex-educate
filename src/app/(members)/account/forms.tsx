"use client";

import { useActionState } from "react";
import { updateDetails, inviteMember, type FormState } from "./actions";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function DetailsForm({ name, email, organisation }: { name: string; email: string; organisation: string }) {
  const [state, action] = useActionState<FormState, FormData>(updateDetails, {});
  return (
    <form action={action} className="stack" style={{ ["--gap" as string]: "16px" }}>
      <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" defaultValue={name} className="input" autoComplete="name" /></div>
      <div className="field"><label htmlFor="email">Email</label><input id="email" value={email} readOnly className="input" style={{ background: "var(--cream)" }} /><span className="hint">To change your email, contact admin@apex-educate.co.uk.</span></div>
      <div className="field"><label htmlFor="organisation">School or organisation <span className="small">(optional)</span></label><input id="organisation" name="organisation" defaultValue={organisation} className="input" autoComplete="organization" /></div>
      <div className="row"><SubmitButton className="btn" pendingText="Saving…">Save changes</SubmitButton>{state.ok && <span role="status" className="small">✓ {state.ok}</span>}</div>
    </form>
  );
}

export function InviteForm({ licenceId }: { licenceId: string }) {
  const [state, action] = useActionState<FormState, FormData>(inviteMember, {});
  return (
    <form action={action} className="stack" style={{ ["--gap" as string]: "10px" }}>
      <input type="hidden" name="licenceId" value={licenceId} />
      <label htmlFor={`invite-${licenceId}`}>Invite a team member by email</label>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input id={`invite-${licenceId}`} name="email" type="email" required className="input" style={{ flex: "1 1 240px" }} />
        <SubmitButton className="btn" pendingText="Sending…">Send invite</SubmitButton>
      </div>
      {state.error && <span role="alert" className="error">{state.error}</span>}
      {state.ok && <span role="status" className="small">✓ {state.ok}</span>}
    </form>
  );
}
