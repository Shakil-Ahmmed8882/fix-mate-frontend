"use server";

import { apiClient, type PaginatedResult } from "@/lib/api-client";
import type { Category, Service, ServiceListParams } from "@/modules/service/shared/types/service.types";

export async function getServices(params: ServiceListParams): Promise<PaginatedResult<Service[]>> {
  const query = new URLSearchParams();
  query.set("page", String(params.page));
  query.set("limit", String(params.limit));
  if (params.categoryId) query.set("categoryId", params.categoryId);
  if (params.searchTerm) query.set("searchTerm", params.searchTerm);

  return apiClient.getPaginated<Service[]>(`/api/services?${query.toString()}`);
}

export async function getCategories(): Promise<PaginatedResult<Category[]>> {
  return apiClient.getPaginated<Category[]>("/api/categories?page=1&limit=50");
}
