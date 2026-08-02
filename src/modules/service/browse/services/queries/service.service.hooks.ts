"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getCategories, getServices } from "./service.service";

interface UseServiceListQueryInput {
  limit: number;
  categoryId?: string;
  searchTerm?: string;
}

export function useServiceListQuery(input: UseServiceListQueryInput) {
  const params = {
    limit: input.limit,
    categoryId: input.categoryId || undefined,
    searchTerm: input.searchTerm?.trim() || undefined,
  };

  return useInfiniteQuery({
    queryKey: [API_KEYS.SERVICE_LIST, params],
    queryFn: ({ pageParam }) => getServices({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.meta.page < lastPage.meta.totalPage ? lastPage.meta.page + 1 : undefined,
  });
}

export function useCategoryListQuery() {
  return useQuery({
    queryKey: [API_KEYS.CATEGORY_LIST],
    queryFn: () => getCategories(),
    staleTime: 5 * 60_000,
  });
}
