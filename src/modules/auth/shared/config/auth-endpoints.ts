/**
 * Single source of truth for this module's backend paths.
 * Reusing this module in another project: edit these paths and
 * NEXT_PUBLIC_API_BASE_URL — nothing else in the module needs to change.
 */
export const AUTH_ENDPOINTS = {
  LOGIN: "/api/auth/login",
  REGISTER: "/api/users/register",
  REFRESH_TOKEN: "/api/auth/refresh-token",
  LOGOUT: "/api/auth/logout",
  FORGOT_PASSWORD: "/api/auth/forgot-password",
  RESET_PASSWORD: "/api/auth/reset-password",
  ME: "/api/auth/me",
} as const;
