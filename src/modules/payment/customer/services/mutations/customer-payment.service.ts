"use server";

import { apiClient } from "@/lib/api-client";
import type {
  CreatePaymentPayload,
  CreatePaymentResult,
} from "@/modules/payment/shared/types/payment.types";

export async function createPayment(
  payload: CreatePaymentPayload,
  accessToken: string,
): Promise<CreatePaymentResult> {
  return apiClient.post<CreatePaymentResult>("/api/payments/create", payload, {
    token: accessToken,
  });
}
