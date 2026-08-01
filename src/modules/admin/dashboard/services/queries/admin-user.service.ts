"use server";

import { apiClient, type PaginatedResult } from "@/lib/api-client";
import type { AdminUser } from "@/modules/admin/shared/types/admin.types";

export async function getAdminUsers(
  params: { page: number; limit: number; searchTerm?: string },
  accessToken: string,
): Promise<PaginatedResult<AdminUser[]>> {
  const query = new URLSearchParams();
  query.set("page", String(params.page));
  query.set("limit", String(params.limit));
  if (params.searchTerm) query.set("searchTerm", params.searchTerm);

  return apiClient.getPaginated<AdminUser[]>(`/api/admin/users?${query.toString()}`, {
    token: accessToken,
  });
}
