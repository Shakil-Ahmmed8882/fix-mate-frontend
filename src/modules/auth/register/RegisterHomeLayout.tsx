"use client";

import Link from "next/link";
import { useState } from "react";
import { baseButtonVariants } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { cn } from "@/lib/utils";
import { AuthShell } from "@/modules/auth/shared/layout/AuthShell";
import { StampConfirmation } from "@/modules/auth/shared/component/StampConfirmation";
import { RegisterForm } from "./components/RegisterForm";

export function RegisterHomeLayout() {
  const [isRegistered, setIsRegistered] = useState(false);

  return (
    <AuthShell
      docketNo="NO. 002"
      eyebrow="New account"
      title="Create your account"
      description="Set up your FixMate account to book or take on jobs."
      footer={
        <ShowIf condition={!isRegistered}>
          <>
            Already have an account?{" "}
            <Link href="/auth/login" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </>
        </ShowIf>
      }
    >
      <ShowIf condition={!isRegistered}>
        <RegisterForm onSuccess={() => setIsRegistered(true)} />
      </ShowIf>
      <ShowIf condition={isRegistered}>
        <StampConfirmation
          title="Account created"
          description="Your work order is open. Sign in to start booking or taking jobs."
        >
          <Link href="/auth/login" className={cn(baseButtonVariants({ fullWidth: true }))}>
            Continue to sign in
          </Link>
        </StampConfirmation>
      </ShowIf>
    </AuthShell>
  );
}
