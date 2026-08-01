"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { createReview } from "./customer-review.service";

interface CreateReviewInput {
  bookingId: string;
  rating: number;
  comment: string;
  accessToken: string;
}

export function useCreateReviewMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateReviewInput) =>
      createReview(
        { bookingId: input.bookingId, rating: input.rating, comment: input.comment },
        input.accessToken,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.MY_BOOKING_LIST] });
      queryClient.invalidateQueries({ queryKey: [API_KEYS.MY_BOOKING_DETAIL] });
    },
  });
}
