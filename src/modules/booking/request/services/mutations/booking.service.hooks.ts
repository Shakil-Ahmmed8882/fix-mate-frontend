"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { createBooking } from "./booking.service";

interface RequestBookingInput {
  serviceId: string;
  date: string;
  time24: string;
  note: string;
  accessToken: string;
}

export function useCreateBookingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: RequestBookingInput) => {
      const scheduledAt = new Date(`${input.date}T${input.time24}:00`).toISOString();

      return createBooking(
        {
          serviceId: input.serviceId,
          scheduledAt,
          note: input.note.trim() || undefined,
        },
        input.accessToken,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.MY_BOOKING_LIST] });
    },
  });
}
