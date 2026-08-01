"use client";

import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";

interface LoginPromptPageProps {
  redirectPath: string;
}

export function LoginPromptPage({ redirectPath }: LoginPromptPageProps) {
  const router = useRouter();
  const { close } = useMultipageModalSelector();

  return (
    <div className="flex flex-col items-center gap-5 px-2 py-4 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <LogIn className="size-6" aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-1.5">
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Log in to request this booking
        </h2>
        <p className="max-w-xs text-sm text-muted-foreground">
          You&apos;ll come right back here to pick a service and a time once you&apos;re signed
          in.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2">
        <BaseButton
          fullWidth
          onClick={() => router.push(`/auth/login?redirect=${encodeURIComponent(redirectPath)}`)}
        >
          Log in
        </BaseButton>
        <BaseButton fullWidth intent="ghost" onClick={close}>
          Not now
        </BaseButton>
      </div>
    </div>
  );
}
