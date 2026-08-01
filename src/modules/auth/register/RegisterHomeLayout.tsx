import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/modules/auth/shared/layout/AuthShell";
import { RegisterForm } from "./components/RegisterForm";

export function RegisterHomeLayout() {
  return (
    <AuthShell
      docketNo="NO. 002"
      eyebrow="New account"
      title="Create your account"
      description="Set up your FixMate account to book or take on jobs."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      {/* useSearchParams() inside RegisterForm requires a Suspense boundary for static prerendering */}
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
