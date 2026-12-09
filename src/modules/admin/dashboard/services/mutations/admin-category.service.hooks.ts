"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { createAdminCategory } from "./admin-category.service";

interface CreateAdminCategoryInput {
  name: string;
  description: string;
}

export function useCreateAdminCategoryMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAdminCategoryInput) =>
      createAdminCategory({ name: input.name, description: input.description }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.ADMIN_CATEGORY_LIST] });
      queryClient.invalidateQueries({ queryKey: [API_KEYS.CATEGORY_LIST] });
    },
  });
}
