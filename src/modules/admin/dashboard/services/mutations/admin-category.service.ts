"use server";

import { apiClient } from "@/lib/api-client";
import type { Category } from "@/modules/service/shared/types/service.types";

export interface CreateAdminCategoryPayload {
  name: string;
  description: string;
}

export async function createAdminCategory(
  payload: CreateAdminCategoryPayload,
  accessToken: string,
): Promise<Category> {
  return apiClient.post<Category>("/api/admin/categories", payload, { token: accessToken });
}
