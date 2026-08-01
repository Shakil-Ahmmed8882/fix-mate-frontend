/**
 * Single source of truth for this module's auth cookie names/options.
 * Reusing this module in another project: edit this file only — nothing
 * else in the module needs to change.
 */
export const AUTH_COOKIES = {
  ACCESS_TOKEN: "fixmate_access_token",
  REFRESH_TOKEN: "fixmate_refresh_token",
} as const;

/**
 * The backend also issues its own same-named cookies (`accessToken` /
 * `refreshToken`) on login/refresh/logout, scoped to its own domain. Those
 * are irrelevant here — the frontend keeps its own first-party cookies
 * above — except the refresh endpoint authenticates the caller via this
 * exact cookie name, so it must be forwarded under this name, not ours.
 */
export const BACKEND_REFRESH_COOKIE_NAME = "refreshToken";

const SEVEN_DAYS_IN_SECONDS = 60 * 60 * 24 * 7;

export const AUTH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SEVEN_DAYS_IN_SECONDS,
};
