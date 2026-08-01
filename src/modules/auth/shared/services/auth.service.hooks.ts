"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { API_KEYS } from "@/lib/api-keys";
import { createSession, destroySession } from "@/modules/auth/shared/services/session.actions";
import type { AuthRole, AuthSession, UpdateUserPasswordPayload } from "@/modules/auth/shared/types/auth.types";
import type { UpdateUserProfilePayload } from "@/modules/technician/shared/types/technician.types";
import {
  getCurrentUser,
  login,
  logout,
  register,
  requestPasswordReset,
  resetPassword,
  updateUserPassword,
} from "./auth.service";
import { updateUserProfile } from "@/modules/technician/dashboard/services/mutations/technician-dashboard.service";

interface LoginInput {
  email: string;
  password: string;
}

// ============================================================
// USE LOGIN MUTATION: logs in, then persists the session cookies
// ============================================================
export function useLoginMutation() {
  return useMutation({
    mutationFn: async (input: LoginInput): Promise<AuthSession> => {
      const session = await login({
        email: input.email.trim().toLowerCase(),
        password: input.password,
      });
      await createSession(session);
      return session;
    },
  });
}

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: AuthRole;
}

// ============================================================
// USE REGISTER MUTATION: registers, then auto-logs in (register has no tokens)
// ============================================================
export function useRegisterMutation() {
  return useMutation({
    mutationFn: async (input: RegisterInput): Promise<AuthSession> => {
      const email = input.email.trim().toLowerCase();
      await register({
        name: input.name.trim(),
        email,
        password: input.password,
        role: input.role,
      });

      // Registration doesn't return tokens — log in immediately after.
      const session = await login({ email, password: input.password });
      await createSession(session);
      return session;
    },
  });
}

interface ForgotPasswordInput {
  email: string;
}

// ============================================================
// USE FORGOT PASSWORD MUTATION: requests a reset link for the given email
// ============================================================
export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: (input: ForgotPasswordInput) =>
      requestPasswordReset({ email: input.email.trim().toLowerCase() }),
  });
}

interface ResetPasswordInput {
  token: string;
  password: string;
}

// ============================================================
// USE RESET PASSWORD MUTATION: sets a new password using the reset token
// ============================================================
export function useResetPasswordMutation() {
  return useMutation({
    mutationFn: (input: ResetPasswordInput) =>
      resetPassword({ token: input.token, password: input.password }),
  });
}

// ============================================================
// USE MY PROFILE QUERY: fetches the logged-in account's full profile
// ============================================================
export function useMyProfileQuery(accessToken: string | null) {
  return useQuery({
    queryKey: [API_KEYS.MY_PROFILE],
    queryFn: async () => {
      const { user } = await getCurrentUser(accessToken as string);
      return user;
    },
    enabled: Boolean(accessToken),
  });
}

// ============================================================
// USE UPDATE MY PROFILE MUTATION: updates name/phone/bio/address/photo
// ============================================================
export function useUpdateMyProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { payload: UpdateUserProfilePayload; accessToken: string }) =>
      updateUserProfile(input.payload, input.accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.MY_PROFILE] });
    },
  });
}

// ============================================================
// USE UPDATE MY PASSWORD MUTATION: changes the logged-in account's password
// ============================================================
export function useUpdateMyPasswordMutation() {
  return useMutation({
    mutationFn: (input: UpdateUserPasswordPayload & { accessToken: string }) =>
      updateUserPassword({ oldPassword: input.oldPassword, newPassword: input.newPassword }, input.accessToken),
  });
}

// ============================================================
// USE LOGOUT MUTATION: clears the session, redirects to login
// ============================================================
export function useLogoutMutation() {
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      await logout().catch(() => undefined);
      await destroySession();
    },
    onSuccess: () => {
      router.push("/auth/login");
      router.refresh();
    },
  });
}
