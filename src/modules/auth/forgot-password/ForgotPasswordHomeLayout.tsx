"use client";

import Link from "next/link";
import { useState } from "react";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { AuthShell } from "@/modules/auth/shared/layout/AuthShell";
import { StampConfirmation } from "@/modules/auth/shared/component/StampConfirmation";
import { ForgotPasswordForm } from "./components/ForgotPasswordForm";

export function ForgotPasswordHomeLayout() {
  const [isSent, setIsSent] = useState(false);

  return (
    <AuthShell
      docketNo="NO. 003"
      eyebrow="Password reset"
      title="Forgot your password?"
      description="Enter the email on your account and we'll send a reset link."
      footer={
        <ShowIf condition={!isSent}>
          <>
            Remembered it?{" "}
            <Link href="/auth/login" className="font-medium text-primary hover:underline">
              Back to sign in
            </Link>
          </>
        </ShowIf>
      }
    >
      <ShowIf condition={!isSent}>
        <ForgotPasswordForm onSuccess={() => setIsSent(true)} />
      </ShowIf>
      <ShowIf condition={isSent}>
        <StampConfirmation
          title="Check your inbox"
          description="If an account matches that email, a reset link is on its way."
        >
          <Link
            href="/auth/login"
            className="block text-center text-sm font-medium text-primary hover:underline"
          >
            Back to sign in
          </Link>
        </StampConfirmation>
      </ShowIf>
    </AuthShell>
  );
}
