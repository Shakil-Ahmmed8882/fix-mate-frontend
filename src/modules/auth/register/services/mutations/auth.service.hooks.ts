"use client";

import { useMutation } from "@tanstack/react-query";
import type { AuthRole } from "@/modules/auth/shared/types/auth.types";
import { register } from "./auth.service";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: AuthRole;
}

export function useRegisterMutation() {
  return useMutation({
    mutationFn: (input: RegisterInput) =>
      register({
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        password: input.password,
        role: input.role,
      }),
  });
}
