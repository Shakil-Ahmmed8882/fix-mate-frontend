"use server";

import { apiClient } from "@/lib/api-client";
import { AUTH_ENDPOINTS } from "@/modules/auth/shared/config/auth-endpoints";
import type {
  AuthSession,
  CurrentUser,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  UpdateUserPasswordPayload,
} from "@/modules/auth/shared/types/auth.types";

// ============================================================
// LOGIN: exchanges email/password for an access + refresh token pair
// ============================================================
export async function login(payload: LoginPayload) {
  return apiClient.post<AuthSession>(AUTH_ENDPOINTS.LOGIN, payload);
}

// ============================================================
// REGISTER: creates a CUSTOMER or TECHNICIAN account, no tokens returned
// ============================================================
export async function register(payload: RegisterPayload) {
  return apiClient.post<AuthSession>(AUTH_ENDPOINTS.REGISTER, payload);
}

// ============================================================
// FORGOT PASSWORD: requests a reset link be emailed to the account
// ============================================================
export async function requestPasswordReset(payload: ForgotPasswordPayload) {
  return apiClient.post<{ email: string }>(AUTH_ENDPOINTS.FORGOT_PASSWORD, payload);
}

// ============================================================
// RESET PASSWORD: sets a new password using a reset token from the link
// ============================================================
export async function resetPassword(payload: ResetPasswordPayload) {
  return apiClient.post<{ email: string }>(AUTH_ENDPOINTS.RESET_PASSWORD, payload);
}

// ============================================================
// LOGOUT: clears the backend's own auth cookies for the session
// ============================================================
export async function logout() {
  return apiClient.post(AUTH_ENDPOINTS.LOGOUT);
}

// ============================================================
// GET CURRENT USER: fetches the logged-in account for the given access token
// ============================================================
export async function getCurrentUser(accessToken: string) {
  return apiClient.get<{ user: CurrentUser }>(AUTH_ENDPOINTS.ME, { token: accessToken });
}

// ============================================================
// UPDATE PASSWORD: changes the logged-in account's password
// ============================================================
export async function updateUserPassword(payload: UpdateUserPasswordPayload, accessToken: string) {
  return apiClient.patch("/api/users/update-password", payload, { token: accessToken });
}
