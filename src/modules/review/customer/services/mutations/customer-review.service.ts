"use server";

import { apiClient } from "@/lib/api-client";
import type { CreateReviewPayload, Review } from "@/modules/review/shared/types/review.types";

export async function createReview(payload: CreateReviewPayload, accessToken: string): Promise<Review> {
  return apiClient.post<Review>("/api/reviews", payload, { token: accessToken });
}
