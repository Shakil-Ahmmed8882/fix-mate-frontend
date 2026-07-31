"use server";

import { apiClient } from "@/lib/api-client";
import { AUTH_ENDPOINTS } from "@/modules/auth/shared/config/auth-endpoints";
import type { ResetPasswordPayload } from "@/modules/auth/shared/types/auth.types";

export async function resetPassword(payload: ResetPasswordPayload) {
  return apiClient.post<{ email: string }>(AUTH_ENDPOINTS.RESET_PASSWORD, payload);
}
