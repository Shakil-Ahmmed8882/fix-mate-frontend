"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import type { TechnicianBookingActionableStatus } from "@/modules/booking/shared/types/booking.types";
import { updateTechnicianBookingStatus } from "./technician-booking.service";

interface UpdateTechnicianBookingStatusInput {
  bookingId: string;
  status: TechnicianBookingActionableStatus;
  accessToken: string;
}

export function useUpdateTechnicianBookingStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateTechnicianBookingStatusInput) =>
      updateTechnicianBookingStatus(
        input.bookingId,
        { status: input.status },
        input.accessToken,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.TECHNICIAN_BOOKING_LIST] });
    },
  });
}
