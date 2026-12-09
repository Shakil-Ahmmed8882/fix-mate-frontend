"use client";

import { useForm } from "@tanstack/react-form";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { emailSchema } from "@/modules/auth/shared/util/auth.schema";
import { FormError } from "@/modules/auth/shared/component/FormError";
import { useAuthRedirectTarget } from "@/modules/auth/shared/util/session-redirect.util";
import { useLoginMutation } from "@/modules/auth/shared/services/auth.service.hooks";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

const DEMO_ACCOUNTS = [
  { label: "Demo customer", email: "demo-customer@gmail.com", password: "Ss123456" },
  { label: "Demo technician", email: "demo-technician@gmail.com", password: "Ss123456" },
  { label: "Demo admin", email: "admin@gmail.com", password: "123456" },
] as const;

export function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const router = useRouter();
  const getRedirectTarget = useAuthRedirectTarget();
  const mutation = useLoginMutation();

  const form = useForm({
    defaultValues: { email: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      const session = await mutation.mutateAsync(value);
      router.push(getRedirectTarget(session));
      router.refresh();
    },
  });

  async function handleDemoLogin(account: (typeof DEMO_ACCOUNTS)[number]) {
    form.setFieldValue("email", account.email);
    form.setFieldValue("password", account.password);
    const session = await mutation.mutateAsync({ email: account.email, password: account.password });
    router.push(getRedirectTarget(session));
    router.refresh();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
      noValidate
      className="flex flex-col gap-6"
    >
      <FormError message={mutation.error?.message} />

      <form.Field name="email">
        {(field) => (
          <div className="flex flex-col gap-2">
            <Label htmlFor={field.name}>Email</Label>
            <Input
              id={field.name}
              name={field.name}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              aria-invalid={field.state.meta.errors.length > 0}
              className="h-[46px] rounded-lg py-0"
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <form.Field name="password">
        {(field) => (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={field.name}>Password</Label>
              <Link
                href="/auth/forgot-password"
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id={field.name}
                name={field.name}
                type={isPasswordVisible ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
                className="h-[46px] rounded-lg py-0 pr-9"
              />
              <button
                type="button"
                onClick={() => setIsPasswordVisible((visible) => !visible)}
                aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              >
                {isPasswordVisible ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <BaseButton
        type="submit"
        fullWidth
        shape="default"
        size="lg"
        isLoading={mutation.isPending}
        className="mt-2 h-12 rounded-lg text-base transition-colors"
      >
        Sign in
      </BaseButton>

      <div className="flex items-center gap-3 pt-1">
        <div className="h-px flex-1 bg-border" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Demo access
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="flex flex-col gap-3">
        {DEMO_ACCOUNTS.map((account) => (
          <BaseButton
            key={account.email}
            type="button"
            intent="secondary"
            shape="round"
            size="lg"
            fullWidth
            isLoading={mutation.isPending}
            onClick={() => handleDemoLogin(account)}
            className={cn("h-11 text-[15px] transition-colors")}
          >
            Continue as {account.label}
          </BaseButton>
        ))}
      </div>
    </form>
  );
}
