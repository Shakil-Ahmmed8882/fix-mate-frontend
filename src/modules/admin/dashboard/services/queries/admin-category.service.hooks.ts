"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getAdminCategories } from "./admin-category.service";

export function useAdminCategoryListQuery(accessToken: string | null) {
  return useQuery({
    queryKey: [API_KEYS.ADMIN_CATEGORY_LIST],
    queryFn: () => getAdminCategories(accessToken as string),
    enabled: Boolean(accessToken),
  });
}
