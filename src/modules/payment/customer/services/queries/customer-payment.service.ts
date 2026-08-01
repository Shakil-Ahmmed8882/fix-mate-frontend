"use server";

import { apiClient, type PaginatedResult } from "@/lib/api-client";
import type { Payment } from "@/modules/payment/shared/types/payment.types";

export async function getCustomerPayments(
  params: { page: number; limit: number },
  accessToken: string,
): Promise<PaginatedResult<Payment[]>> {
  return apiClient.getPaginated<Payment[]>(
    `/api/payments?page=${params.page}&limit=${params.limit}`,
    { token: accessToken },
  );
}

export async function getCustomerPaymentById(paymentId: string, accessToken: string): Promise<Payment> {
  return apiClient.get<Payment>(`/api/payments/${paymentId}`, { token: accessToken });
}
