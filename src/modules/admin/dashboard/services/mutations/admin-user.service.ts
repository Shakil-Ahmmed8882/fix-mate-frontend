"use server";

import { apiClient } from "@/lib/api-client";
import type {
  AdminUser,
  UpdateAdminUserStatusPayload,
} from "@/modules/admin/shared/types/admin.types";

export async function updateAdminUserStatus(
  userId: string,
  payload: UpdateAdminUserStatusPayload,
  accessToken: string,
): Promise<AdminUser> {
  return apiClient.patch<AdminUser>(`/api/admin/users/${userId}`, payload, {
    token: accessToken,
  });
}
