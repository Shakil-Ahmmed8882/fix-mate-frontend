"use client";

import { useForm } from "@tanstack/react-form";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { emailSchema, passwordSchema } from "@/modules/auth/shared/util/auth.schema";
import { FormError } from "@/modules/auth/shared/component/FormError";
import { useAuthRedirectTarget } from "@/modules/auth/shared/util/session-redirect.util";
import type { AuthRole } from "@/modules/auth/shared/types/auth.types";
import { useRegisterMutation } from "@/modules/auth/shared/services/auth.service.hooks";
import { RoleSelect } from "./RoleSelect";

const registerSchema = z
  .object({
    name: z.string().min(2, "Enter your full name"),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your password"),
    role: z.enum(["CUSTOMER", "TECHNICIAN"], { message: "Choose a role to continue" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

function roleFromParam(value: string | null): AuthRole | "" {
  if (value?.toUpperCase() === "TECHNICIAN") return "TECHNICIAN";
  if (value?.toUpperCase() === "CUSTOMER") return "CUSTOMER";
  return "";
}

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const getRedirectTarget = useAuthRedirectTarget();
  const mutation = useRegisterMutation();

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: roleFromParam(searchParams.get("role")),
    },
    validators: { onSubmit: registerSchema },
    onSubmit: async ({ value }) => {
      const session = await mutation.mutateAsync({ ...value, role: value.role as AuthRole });
      router.push(getRedirectTarget(session));
      router.refresh();
    },
  });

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

      <form.Field name="name">
        {(field) => (
          <div className="flex flex-col gap-2">
            <Label htmlFor={field.name}>Full name</Label>
            <Input
              id={field.name}
              name={field.name}
              autoComplete="name"
              placeholder="Ada Lovelace"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              aria-invalid={field.state.meta.errors.length > 0}
              className="h-12 py-3"
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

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
              className="h-12 py-3"
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <div className="grid grid-cols-2 gap-4">
        <form.Field name="password">
          {(field) => (
            <div className="flex flex-col gap-2">
              <Label htmlFor={field.name}>Password</Label>
              <Input
                id={field.name}
                name={field.name}
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
                className="h-12 py-3"
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>

        <form.Field name="confirmPassword">
          {(field) => (
            <div className="flex flex-col gap-2">
              <Label htmlFor={field.name}>Confirm</Label>
              <Input
                id={field.name}
                name={field.name}
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
                className="h-12 py-3"
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>
      </div>

      <form.Field name="role">
        {(field) => (
          <RoleSelect
            value={field.state.value}
            onChange={(role) => field.handleChange(role)}
            error={field.state.meta.errors[0]?.message}
          />
        )}
      </form.Field>

      <BaseButton
        type="submit"
        fullWidth
        shape="round"
        size="lg"
        isLoading={mutation.isPending}
        className="mt-2"
      >
        Create account
      </BaseButton>
    </form>
  );
}
