"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { TicketX } from "lucide-react";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { baseButtonVariants } from "@/design-system/button/BaseButton";
import { cn } from "@/lib/utils";
import { AuthShell } from "@/modules/auth/shared/layout/AuthShell";
import { StampConfirmation } from "@/modules/auth/shared/component/StampConfirmation";
import { ResetPasswordForm } from "./components/ResetPasswordForm";

export function ResetPasswordHomeLayout() {
  const token = useSearchParams().get("token");
  const [isReset, setIsReset] = useState(false);

  return (
    <AuthShell
      docketNo="NO. 004"
      eyebrow="Password reset"
      title="Set a new password"
      description="Choose a strong new password for your account."
      footer={
        <>
          Need a new link?{" "}
          <Link href="/auth/forgot-password" className="font-medium text-primary hover:underline">
            Request another
          </Link>
        </>
      }
    >
      <ShowIf condition={!token}>
        <div className="flex flex-col items-center py-2 text-center">
          <span className="flex size-14 items-center justify-center rounded-full border-2 border-danger text-danger">
            <TicketX className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
            This link isn&apos;t valid
          </h2>
          <p className="mt-2 max-w-[32ch] text-sm text-muted-foreground">
            Reset links expire after a while. Request a fresh one to continue.
          </p>
          <Link
            href="/auth/forgot-password"
            className={cn(baseButtonVariants({ fullWidth: true }), "mt-6")}
          >
            Request a new link
          </Link>
        </div>
      </ShowIf>

      <ShowIf condition={Boolean(token) && !isReset}>
        <ResetPasswordForm token={token ?? ""} onSuccess={() => setIsReset(true)} />
      </ShowIf>

      <ShowIf condition={Boolean(token) && isReset}>
        <StampConfirmation
          title="Password reset"
          description="Your password has been updated. Sign in with your new password."
        >
          <Link href="/auth/login" className={cn(baseButtonVariants({ fullWidth: true }))}>
            Continue to sign in
          </Link>
        </StampConfirmation>
      </ShowIf>
    </AuthShell>
  );
}
