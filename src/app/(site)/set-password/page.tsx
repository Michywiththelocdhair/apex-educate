import Link from "next/link";
import { AuthShell } from "@/components/ui/AuthShell";
import { findPasswordToken } from "@/lib/auth";
import { SetPasswordForm } from "./SetPasswordForm";

export const metadata = { title: "Choose a password" };

export default async function SetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  const found = token ? await findPasswordToken(token) : null;

  if (!token || !found)
    return (
      <AuthShell>
        <p className="eyebrow eyebrow--orange">Link expired</p>
        <h1 className="h2">This link has expired or has already been used</h1>
        <p className="p">Password links only work once and for a limited time. Ask for a new one and we'll email it straight away.</p>
        <Link href="/reset-password" className="btn btn--full">Send me a new link</Link>
      </AuthShell>
    );

  const invite = found.token.purpose === "invite";
  return (
    <AuthShell>
      <div className="stack" style={{ ["--gap" as string]: "12px" }}>
        <p className="eyebrow">Members</p>
        <h1 className="h1">Choose a password</h1>
        <p className="lead">You'll use this with <strong>{found.user.email}</strong> to log in.</p>
      </div>
      {invite && found.token.invitedBy && (
        <div className="notice">{found.token.invitedBy} has added you to their team plan. Choose a password to get started.</div>
      )}
      <SetPasswordForm token={token} email={found.user.email} />
      {invite && <p className="small" style={{ margin: 0 }}>Your team lead will see which modules you've finished, never what you write.</p>}
    </AuthShell>
  );
}
