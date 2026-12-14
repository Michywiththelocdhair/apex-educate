import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/ui/AuthShell";
import { getUser, hasStaleSessionCookie } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; "signed-out"?: string; reset?: string }> }) {
  const sp = await searchParams;
  if (await getUser()) redirect(sp.next ?? "/learning");
  const stale = await hasStaleSessionCookie();
  const notice = sp.reset
    ? "Your password has been changed. Log in with your new password."
    : sp["signed-out"]
      ? "You've been logged out."
      : stale
        ? "You were signed out because your account was used on another device."
        : undefined;

  return (
    <AuthShell
      aside={
        <div className="stack" style={{ ["--gap" as string]: "16px" }}>
          <h2 className="h3">First time here?</h2>
          <p className="p">After you buy, we email you a link to set your password. Use it once, then log in here from now on.</p>
          <div className="stack" style={{ ["--gap" as string]: "10px", fontSize: 15 }}>
            <Link href="/reset-password">Didn't get the email? Resend it</Link>
            <Link href="/schools">Browse toolkits and courses</Link>
            <a href="mailto:admin@apex-educate.co.uk">Help logging in ↗</a>
          </div>
        </div>
      }
    >
      <div className="stack" style={{ ["--gap" as string]: "12px" }}>
        <p className="eyebrow">Members</p>
        <h1 className="h1">Log in</h1>
        <p className="lead">Access your courses, toolkits and resources.</p>
      </div>
      <LoginForm next={sp.next} notice={notice} />
    </AuthShell>
  );
}
