import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  AUTH_COOKIES,
  AUTH_COOKIE_OPTIONS,
  BACKEND_REFRESH_COOKIE_NAME,
} from "@/modules/auth/shared/config/auth-cookies";
import { AUTH_ENDPOINTS } from "@/modules/auth/shared/config/auth-endpoints";
import {
  getDashboardPathForRole,
  isAuthRoute,
  isPublicRoute,
} from "@/modules/auth/shared/config/route-registry";
import { getRoleFromToken, isTokenValid } from "@/modules/auth/shared/util/token.util";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

function redirectToLogin(request: NextRequest) {
  const loginUrl = new URL("/auth/login", request.url);
  loginUrl.searchParams.set("redirect", `${request.nextUrl.pathname}${request.nextUrl.search}`);

  const response = NextResponse.redirect(loginUrl);
  response.cookies.delete(AUTH_COOKIES.ACCESS_TOKEN);
  response.cookies.delete(AUTH_COOKIES.REFRESH_TOKEN);
  return response;
}

function rewriteToNotFound(request: NextRequest) {
  return NextResponse.rewrite(new URL("/not-found", request.url));
}

/** Mirrors `session.actions.ts`'s refresh call — proxy can't invoke a Server Function directly. */
async function requestNewAccessToken(refreshToken: string): Promise<string | null> {
  const response = await fetch(`${API_BASE_URL}${AUTH_ENDPOINTS.REFRESH_TOKEN}`, {
    method: "POST",
    headers: { Cookie: `${BACKEND_REFRESH_COOKIE_NAME}=${refreshToken}` },
  });
  if (!response.ok) return null;

  const payload = (await response.json().catch(() => null)) as {
    success: boolean;
    data?: { accessToken: string };
  } | null;

  return payload?.success ? (payload.data?.accessToken ?? null) : null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get(AUTH_COOKIES.ACCESS_TOKEN)?.value;
  const refreshToken = request.cookies.get(AUTH_COOKIES.REFRESH_TOKEN)?.value;

  const hasValidAccessToken = isTokenValid(accessToken);

  if (isAuthRoute(pathname)) {
    if (!hasValidAccessToken) return NextResponse.next();
    const role = getRoleFromToken(accessToken);
    return NextResponse.redirect(new URL(getDashboardPathForRole(role), request.url));
  }

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  // Everything else is protected.
  if (hasValidAccessToken) {
    return guardByRole(request, accessToken);
  }

  if (!refreshToken) {
    return redirectToLogin(request);
  }

  const newAccessToken = await requestNewAccessToken(refreshToken);
  if (!newAccessToken) {
    return redirectToLogin(request);
  }

  const response = guardByRole(request, newAccessToken);
  response.cookies.set(AUTH_COOKIES.ACCESS_TOKEN, newAccessToken, AUTH_COOKIE_OPTIONS);
  return response;
}

function guardByRole(request: NextRequest, accessToken: string | undefined) {
  const { pathname } = request.nextUrl;
  const role = getRoleFromToken(accessToken);
  const allowedPrefix = getDashboardPathForRole(role);

  const isDashboardRoute = pathname.startsWith("/dashboard");
  const isOwnDashboard = pathname === allowedPrefix || pathname.startsWith(`${allowedPrefix}/`);

  if (isDashboardRoute && !isOwnDashboard) {
    return rewriteToNotFound(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};
