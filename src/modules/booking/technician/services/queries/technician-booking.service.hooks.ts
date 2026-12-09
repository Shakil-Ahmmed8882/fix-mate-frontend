"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import type { BookingStatus } from "@/modules/booking/shared/types/booking.types";
import { getTechnicianBookings } from "./technician-booking.service";

interface UseTechnicianBookingListQueryInput {
  page: number;
  limit: number;
  status?: BookingStatus | "ALL";
}

export function useTechnicianBookingListQuery(input: UseTechnicianBookingListQueryInput) {
  const params = {
    page: input.page,
    limit: input.limit,
    status: input.status && input.status !== "ALL" ? input.status : undefined,
  };

  return useQuery({
    queryKey: [API_KEYS.TECHNICIAN_BOOKING_LIST, params],
    queryFn: () => getTechnicianBookings(params),
    placeholderData: (previousData) => previousData,
  });
}

const ANALYTICS_SAMPLE_SIZE = 200;

/**
 * No dedicated analytics endpoint exists — Overview derives its stats/charts
 * from this larger sample of real bookings instead of a second, smaller list call.
 */
export function useTechnicianBookingAnalyticsQuery() {
  return useQuery({
    queryKey: [API_KEYS.TECHNICIAN_BOOKING_ANALYTICS],
    queryFn: () => getTechnicianBookings({ page: 1, limit: ANALYTICS_SAMPLE_SIZE }),
    staleTime: 60_000,
  });
}
