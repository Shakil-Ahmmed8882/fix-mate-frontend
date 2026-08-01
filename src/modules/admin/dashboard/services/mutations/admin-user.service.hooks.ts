"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import type { AdminUserActiveStatus } from "@/modules/admin/shared/types/admin.types";
import { updateAdminUserStatus } from "./admin-user.service";

interface UpdateAdminUserStatusInput {
  userId: string;
  activeStatus: AdminUserActiveStatus;
  accessToken: string;
}

export function useUpdateAdminUserStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateAdminUserStatusInput) =>
      updateAdminUserStatus(input.userId, { activeStatus: input.activeStatus }, input.accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.ADMIN_USER_LIST] });
    },
  });
}
