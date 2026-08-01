import { decodeJwtPayload } from "./jwt.util";

/**
 * Shape of the claims this module expects inside an access token.
 * Reusing this module elsewhere: adjust this interface to match that
 * backend's JWT payload — nothing else here needs to change.
 */
export interface AccessTokenClaims {
  userId?: string;
  id?: string;
  role?: string;
  exp?: number;
  iat?: number;
}

const EXPIRY_LEEWAY_SECONDS = 10;

export function getTokenClaims(token: string | undefined | null): AccessTokenClaims | null {
  if (!token) return null;
  return decodeJwtPayload<AccessTokenClaims>(token);
}

export function getRoleFromToken(token: string | undefined | null): string | null {
  return getTokenClaims(token)?.role ?? null;
}

export function isTokenExpired(token: string | undefined | null): boolean {
  const claims = getTokenClaims(token);
  if (!claims?.exp) return true;

  const nowInSeconds = Date.now() / 1000;
  return claims.exp - EXPIRY_LEEWAY_SECONDS <= nowInSeconds;
}

export function isTokenValid(token: string | undefined | null): boolean {
  return Boolean(token) && !isTokenExpired(token);
}
