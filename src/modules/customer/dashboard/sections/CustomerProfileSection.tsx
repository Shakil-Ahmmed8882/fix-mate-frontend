"use client";

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import {
  useMyProfileQuery,
  useUpdateMyPasswordMutation,
  useUpdateMyProfileMutation,
} from "@/modules/auth/shared/services/auth.service.hooks";
import type { CurrentUser } from "@/modules/auth/shared/types/auth.types";

const profileFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  bio: z.string(),
  address: z.string(),
});

const passwordFormSchema = z
  .object({
    oldPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "New password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your new password"),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

interface CustomerProfileSectionProps {
  accessToken: string | null;
}

export function CustomerProfileSection({ accessToken }: CustomerProfileSectionProps) {
  const profileQuery = useMyProfileQuery(accessToken);

  return (
    <SectionErrorBoundary sectionName="Profile">
      <div className="flex flex-col gap-6">
        <CustomSuspense isLoading={profileQuery.isPending} fallback={<BaseSkeleton className="h-72 w-full" />}>
          {profileQuery.data && accessToken && (
            <ProfileForm user={profileQuery.data} accessToken={accessToken} />
          )}
        </CustomSuspense>

        {accessToken && <PasswordForm accessToken={accessToken} />}
      </div>
    </SectionErrorBoundary>
  );
}

function ProfileForm({ user, accessToken }: { user: CurrentUser; accessToken: string }) {
  const mutation = useUpdateMyProfileMutation();

  const form = useForm({
    defaultValues: {
      name: user.name,
      phone: user.phone ?? "",
      bio: user.profile?.bio ?? "",
      address: user.profile?.address ?? "",
    },
    validators: { onSubmit: profileFormSchema },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({ payload: value, accessToken });
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
      noValidate
      className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6"
    >
      <div>
        <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
          Profile details
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Keep your contact info up to date so technicians can reach you.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <form.Field name="name">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>Name</Label>
              <Input
                id={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>

        <form.Field name="phone">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>Phone</Label>
              <Input
                id={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>
      </div>

      <form.Field name="address">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Address</Label>
            <Input
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          </div>
        )}
      </form.Field>

      <form.Field name="bio">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Bio</Label>
            <textarea
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              rows={3}
              placeholder="Anything technicians should know about you or your home."
              className="w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        )}
      </form.Field>

      <div className="flex items-center justify-end gap-3">
        <BaseButton type="submit" isLoading={mutation.isPending}>
          Save changes
        </BaseButton>
      </div>
    </form>
  );
}

function PasswordForm({ accessToken }: { accessToken: string }) {
  const mutation = useUpdateMyPasswordMutation();

  const form = useForm({
    defaultValues: { oldPassword: "", newPassword: "", confirmPassword: "" },
    validators: { onSubmit: passwordFormSchema },
    onSubmit: async ({ value, formApi }) => {
      await mutation.mutateAsync({
        oldPassword: value.oldPassword,
        newPassword: value.newPassword,
        accessToken,
      });
      formApi.reset();
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
      noValidate
      className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6"
    >
      <div>
        <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
          Change password
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Use a strong password you don&apos;t use anywhere else.
        </p>
      </div>

      <form.Field name="oldPassword">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={field.name}>Current password</Label>
            <Input
              id={field.name}
              type="password"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              aria-invalid={field.state.meta.errors.length > 0}
            />
            <ShowIf condition={field.state.meta.errors.length > 0}>
              <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
            </ShowIf>
          </div>
        )}
      </form.Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <form.Field name="newPassword">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>New password</Label>
              <Input
                id={field.name}
                type="password"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>

        <form.Field name="confirmPassword">
          {(field) => (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={field.name}>Confirm new password</Label>
              <Input
                id={field.name}
                type="password"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={field.state.meta.errors.length > 0}
              />
              <ShowIf condition={field.state.meta.errors.length > 0}>
                <p className="text-xs text-danger">{field.state.meta.errors[0]?.message}</p>
              </ShowIf>
            </div>
          )}
        </form.Field>
      </div>

      <ShowIf condition={mutation.isError}>
        <p className="text-xs text-danger">{mutation.error?.message}</p>
      </ShowIf>
      <ShowIf condition={mutation.isSuccess}>
        <p className="text-xs text-success">Password updated.</p>
      </ShowIf>

      <div className="flex items-center justify-end gap-3">
        <BaseButton type="submit" isLoading={mutation.isPending}>
          Update password
        </BaseButton>
      </div>
    </form>
  );
}
