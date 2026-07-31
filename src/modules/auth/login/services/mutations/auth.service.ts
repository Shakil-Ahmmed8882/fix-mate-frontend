"use server";

import { apiClient } from "@/lib/api-client";
import { AUTH_ENDPOINTS } from "@/modules/auth/shared/config/auth-endpoints";
import type { AuthSession, LoginPayload } from "@/modules/auth/shared/types/auth.types";

export async function login(payload: LoginPayload) {
  return apiClient.post<AuthSession>(AUTH_ENDPOINTS.LOGIN, payload);
}
