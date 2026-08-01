"use client";

import { useSearchParams } from "next/navigation";
import { getDashboardPathForRole } from "@/modules/auth/shared/config/route-registry";
import type { AuthSession } from "@/modules/auth/shared/types/auth.types";

export function getPostLoginRedirectPath(session: AuthSession): string {
  return getDashboardPathForRole(session.user.role);
}

/**
 * Resolves where to send the user after login/register: back to the page
 * that sent them to auth (via the proxy's `?redirect=` param) if present,
 * otherwise their role's dashboard.
 */
export function useAuthRedirectTarget() {
  const searchParams = useSearchParams();

  return (session: AuthSession): string => {
    const redirectTo = searchParams.get("redirect");
    return redirectTo || getPostLoginRedirectPath(session);
  };
}
