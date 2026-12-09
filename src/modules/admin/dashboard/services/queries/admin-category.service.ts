"use server";

import { apiClient } from "@/lib/api-client";
import type { Category } from "@/modules/service/shared/types/service.types";

export async function getAdminCategories(): Promise<Category[]> {
  return apiClient.get<Category[]>("/api/admin/categories");
}
