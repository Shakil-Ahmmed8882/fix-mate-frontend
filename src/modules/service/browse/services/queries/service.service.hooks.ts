"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getCategories, getServices } from "./service.service";

interface UseServiceListQueryInput {
  page: number;
  limit: number;
  categoryId?: string;
  searchTerm?: string;
}

export function useServiceListQuery(input: UseServiceListQueryInput) {
  const params = {
    page: input.page,
    limit: input.limit,
    categoryId: input.categoryId || undefined,
    searchTerm: input.searchTerm?.trim() || undefined,
  };

  return useQuery({
    queryKey: [API_KEYS.SERVICE_LIST, params],
    queryFn: () => getServices(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useCategoryListQuery() {
  return useQuery({
    queryKey: [API_KEYS.CATEGORY_LIST],
    queryFn: () => getCategories(),
    staleTime: 5 * 60_000,
  });
}
