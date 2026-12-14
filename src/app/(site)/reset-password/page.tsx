import { AuthShell } from "@/components/ui/AuthShell";
import { ResetForm } from "./ResetForm";

export const metadata = { title: "Reset your password" };

export default function ResetPasswordPage() {
  return (
    <AuthShell>
      <ResetForm />
    </AuthShell>
  );
}
