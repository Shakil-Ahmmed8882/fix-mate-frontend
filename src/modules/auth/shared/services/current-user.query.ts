"use server";

import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";
import { getCurrentUser } from "@/modules/auth/shared/services/auth.service";
import type { CurrentUser } from "@/modules/auth/shared/types/auth.types";

/**
 * Server-only helper for anywhere that needs "who's logged in, with their
 * full profile" (e.g. the marketing navbar's avatar). Returns null if there
 * is no valid session — callers should fall back to a logged-out UI, never
 * throw.
 */
export async function getCurrentUserProfile(): Promise<CurrentUser | null> {
  const session = await getCurrentSession();
  if (!session) return null;

  try {
    const { user } = await getCurrentUser(session.accessToken);
    return user;
  } catch {
    return null;
  }
}
