"use client";

import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "./auth.service";

interface ResetPasswordInput {
  token: string;
  password: string;
}

export function useResetPasswordMutation() {
  return useMutation({
    mutationFn: (input: ResetPasswordInput) =>
      resetPassword({ token: input.token, password: input.password }),
  });
}
