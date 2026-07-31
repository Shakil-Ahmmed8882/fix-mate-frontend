"use server";

import { apiClient } from "@/lib/api-client";
import { AUTH_ENDPOINTS } from "@/modules/auth/shared/config/auth-endpoints";
import type { AuthSession, RegisterPayload } from "@/modules/auth/shared/types/auth.types";

export async function register(payload: RegisterPayload) {
  return apiClient.post<AuthSession>(AUTH_ENDPOINTS.REGISTER, payload);
}
