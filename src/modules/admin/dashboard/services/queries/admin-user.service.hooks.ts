"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getAdminUsers } from "./admin-user.service";

interface UseAdminUserListQueryInput {
  page: number;
  limit: number;
  searchTerm?: string;
}

export function useAdminUserListQuery(input: UseAdminUserListQueryInput) {
  const params = {
    page: input.page,
    limit: input.limit,
    searchTerm: input.searchTerm?.trim() || undefined,
  };

  return useQuery({
    queryKey: [API_KEYS.ADMIN_USER_LIST, params],
    queryFn: () => getAdminUsers(params),
    placeholderData: (previous) => previous,
  });
}
