"use client";

import { useMutation } from "@tanstack/react-query";
import { login } from "./auth.service";

interface LoginInput {
  email: string;
  password: string;
}

export function useLoginMutation() {
  return useMutation({
    mutationFn: (input: LoginInput) =>
      login({
        email: input.email.trim().toLowerCase(),
        password: input.password,
      }),
  });
}
