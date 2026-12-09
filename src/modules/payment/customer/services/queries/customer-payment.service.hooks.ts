"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getCustomerPaymentById, getCustomerPayments } from "./customer-payment.service";

interface UseCustomerPaymentListQueryInput {
  page: number;
  limit: number;
}

export function useCustomerPaymentListQuery(input: UseCustomerPaymentListQueryInput) {
  const params = { page: input.page, limit: input.limit };

  return useQuery({
    queryKey: [API_KEYS.MY_PAYMENT_LIST, params],
    queryFn: () => getCustomerPayments(params),
    placeholderData: (previous) => previous,
  });
}

export function useCustomerPaymentDetailQuery(paymentId: string) {
  return useQuery({
    queryKey: [API_KEYS.MY_PAYMENT_DETAIL, paymentId],
    queryFn: () => getCustomerPaymentById(paymentId),
    enabled: Boolean(paymentId),
  });
}
