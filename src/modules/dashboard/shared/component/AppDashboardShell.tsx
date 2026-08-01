"use client";

import type { ComponentProps } from "react";
import { DashboardShell } from "@/design-system/dashboard/DashboardShell";
import { useLogoutMutation } from "@/modules/auth/shared/services/auth.service.hooks";

type AppDashboardShellProps<Role extends string> = Omit<
  ComponentProps<typeof DashboardShell<Role>>,
  "onSignOut"
>;

/**
 * Thin FixMate-specific wrapper around the portable `DashboardShell` —
 * wires "sign out" to the real session logout so every role dashboard
 * doesn't repeat the same `useLogoutMutation()` call.
 */
export function AppDashboardShell<Role extends string>(props: AppDashboardShellProps<Role>) {
  const logoutMutation = useLogoutMutation();

  return <DashboardShell {...props} onSignOut={() => logoutMutation.mutate()} />;
}
