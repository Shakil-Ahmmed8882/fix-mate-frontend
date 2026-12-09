"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getAdminCategories } from "./admin-category.service";

export function useAdminCategoryListQuery() {
  return useQuery({
    queryKey: [API_KEYS.ADMIN_CATEGORY_LIST],
    queryFn: () => getAdminCategories(),
  });
}
