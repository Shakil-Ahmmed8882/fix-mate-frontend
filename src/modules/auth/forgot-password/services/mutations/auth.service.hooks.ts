"use client";

import { useMutation } from "@tanstack/react-query";
import { requestPasswordReset } from "./auth.service";

interface ForgotPasswordInput {
  email: string;
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: (input: ForgotPasswordInput) =>
      requestPasswordReset({ email: input.email.trim().toLowerCase() }),
  });
}
