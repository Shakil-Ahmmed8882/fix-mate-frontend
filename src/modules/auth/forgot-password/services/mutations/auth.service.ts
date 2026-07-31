"use server";

import { apiClient } from "@/lib/api-client";
import { AUTH_ENDPOINTS } from "@/modules/auth/shared/config/auth-endpoints";
import type { ForgotPasswordPayload } from "@/modules/auth/shared/types/auth.types";

export async function requestPasswordReset(payload: ForgotPasswordPayload) {
  return apiClient.post<{ email: string }>(AUTH_ENDPOINTS.FORGOT_PASSWORD, payload);
}
