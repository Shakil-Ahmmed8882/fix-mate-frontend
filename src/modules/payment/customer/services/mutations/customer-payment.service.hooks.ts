"use client";

import { useMutation } from "@tanstack/react-query";
import { createPayment } from "./customer-payment.service";

interface CreatePaymentInput {
  bookingId: string;
  accessToken: string;
}

export function useCreatePaymentMutation() {
  return useMutation({
    mutationFn: (input: CreatePaymentInput) =>
      createPayment({ bookingId: input.bookingId }, input.accessToken),
  });
}
