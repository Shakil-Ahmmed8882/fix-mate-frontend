"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getCustomerPaymentById, getCustomerPayments } from "./customer-payment.service";

interface UseCustomerPaymentListQueryInput {
  page: number;
  limit: number;
  accessToken: string | null;
}

export function useCustomerPaymentListQuery(input: UseCustomerPaymentListQueryInput) {
  const params = { page: input.page, limit: input.limit };

  return useQuery({
    queryKey: [API_KEYS.MY_PAYMENT_LIST, params],
    queryFn: () => getCustomerPayments(params, input.accessToken as string),
    enabled: Boolean(input.accessToken),
    placeholderData: (previous) => previous,
  });
}

export function useCustomerPaymentDetailQuery(paymentId: string, accessToken: string | null) {
  return useQuery({
    queryKey: [API_KEYS.MY_PAYMENT_DETAIL, paymentId],
    queryFn: () => getCustomerPaymentById(paymentId, accessToken as string),
    enabled: Boolean(accessToken) && Boolean(paymentId),
  });
}
