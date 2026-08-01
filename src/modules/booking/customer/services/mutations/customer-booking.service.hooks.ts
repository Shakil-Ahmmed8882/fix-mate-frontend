"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { cancelCustomerBooking } from "./customer-booking.service";

interface CancelCustomerBookingInput {
  bookingId: string;
  accessToken: string;
}

export function useCancelCustomerBookingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CancelCustomerBookingInput) =>
      cancelCustomerBooking(input.bookingId, input.accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.MY_BOOKING_LIST] });
      queryClient.invalidateQueries({ queryKey: [API_KEYS.MY_BOOKING_DETAIL] });
    },
  });
}
