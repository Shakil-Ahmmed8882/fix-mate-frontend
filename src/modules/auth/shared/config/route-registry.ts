/**
 * Route classification for the proxy guard (see `proxy.ts` at the project root).
 * Reusing this module in another project: edit these two arrays and the
 * `<role, prefix>` map below — the guard logic in `proxy.ts` stays the same.
 *
 * Everything not listed in PUBLIC_ROUTES or AUTH_ROUTES is treated as protected —
 * there are far fewer public/auth routes than protected ones, so this keeps the
 * guard's allowlist small instead of maintaining an ever-growing protected list.
 */

export const PUBLIC_ROUTES = ["/", "/services", "/technicians", "/payment", "/bookings"] as const;

export const AUTH_ROUTES = [
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/auth/reset-password",
] as const;

/** Maps a role to the dashboard path prefix it's allowed to access. */
export const ROLE_DASHBOARD_PREFIX: Record<string, string> = {
  CUSTOMER: "/dashboard/customer",
  TECHNICIAN: "/dashboard/technician",
  ADMIN: "/dashboard/admin",
};

export function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some((route) =>
    route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(`${route}/`),
  );
}

export function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function getDashboardPathForRole(role: string | null | undefined): string {
  if (!role) return "/auth/login";
  return ROLE_DASHBOARD_PREFIX[role] ?? "/auth/login";
}
