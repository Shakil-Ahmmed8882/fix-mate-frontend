"use server";

import { cookies } from "next/headers";
import {
  AUTH_COOKIES,
  AUTH_COOKIE_OPTIONS,
  BACKEND_REFRESH_COOKIE_NAME,
} from "@/modules/auth/shared/config/auth-cookies";
import { AUTH_ENDPOINTS } from "@/modules/auth/shared/config/auth-endpoints";
import { getTokenClaims, isTokenValid } from "@/modules/auth/shared/util/token.util";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

interface SessionTokens {
  accessToken: string;
  refreshToken: string;
}

export interface CurrentSession {
  accessToken: string;
  userId: string;
  role: string;
}

/**
 * Reads the httpOnly access-token cookie (invisible to client JS) and
 * returns the caller's session, or null if absent/expired. Never refreshes —
 * callers that need a guaranteed-valid token should refresh explicitly.
 */
export async function getCurrentSession(): Promise<CurrentSession | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(AUTH_COOKIES.ACCESS_TOKEN)?.value;
  if (!isTokenValid(accessToken)) return null;

  const claims = getTokenClaims(accessToken);
  const userId = claims?.userId ?? claims?.id;
  if (!userId || !claims?.role) return null;

  return { accessToken: accessToken!, userId, role: claims.role };
}

export async function createSession({ accessToken, refreshToken }: SessionTokens) {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIES.ACCESS_TOKEN, accessToken, AUTH_COOKIE_OPTIONS);
  cookieStore.set(AUTH_COOKIES.REFRESH_TOKEN, refreshToken, AUTH_COOKIE_OPTIONS);
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIES.ACCESS_TOKEN);
  cookieStore.delete(AUTH_COOKIES.REFRESH_TOKEN);
}

/**
 * Exchanges the current refresh-token cookie for a new access token and
 * persists it. The backend's refresh endpoint authenticates via the
 * refresh-token cookie itself, so it's forwarded on the outgoing request.
 * Returns the new access token, or null if the refresh failed.
 */
export async function refreshSession(): Promise<string | null> {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(AUTH_COOKIES.REFRESH_TOKEN)?.value;
  if (!refreshToken) return null;

  const response = await fetch(`${API_BASE_URL}${AUTH_ENDPOINTS.REFRESH_TOKEN}`, {
    method: "POST",
    headers: { Cookie: `${BACKEND_REFRESH_COOKIE_NAME}=${refreshToken}` },
  });

  if (!response.ok) return null;

  const payload = (await response.json().catch(() => null)) as {
    success: boolean;
    data?: { accessToken: string };
  } | null;

  const accessToken = payload?.data?.accessToken;
  if (!payload?.success || !accessToken) return null;

  cookieStore.set(AUTH_COOKIES.ACCESS_TOKEN, accessToken, AUTH_COOKIE_OPTIONS);
  return accessToken;
}
