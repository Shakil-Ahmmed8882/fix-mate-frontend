import Link from "next/link";
import { AuthShell } from "@/modules/auth/shared/layout/AuthShell";
import { LoginForm } from "./components/LoginForm";

export function LoginHomeLayout() {
  return (
    <AuthShell
      docketNo="NO. 001"
      eyebrow="Technician access"
      title="Sign in to FixMate"
      description="Enter your credentials to pick up where you left off."
      footer={
        <>
          New here?{" "}
          <Link href="/auth/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
