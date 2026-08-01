"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getAdminBookings } from "./admin-booking.service";

interface UseAdminBookingListQueryInput {
  page: number;
  limit: number;
  accessToken: string | null;
}

export function useAdminBookingListQuery(input: UseAdminBookingListQueryInput) {
  const params = { page: input.page, limit: input.limit };

  return useQuery({
    queryKey: [API_KEYS.ADMIN_BOOKING_LIST, params],
    queryFn: () => getAdminBookings(params, input.accessToken as string),
    enabled: Boolean(input.accessToken),
    placeholderData: (previous) => previous,
  });
}

const ANALYTICS_SAMPLE_SIZE = 200;

/**
 * No dedicated analytics endpoint exists — Overview derives its stats/charts
 * from this larger sample of real bookings instead of a second, smaller list call.
 */
export function useAdminBookingAnalyticsQuery(accessToken: string | null) {
  return useQuery({
    queryKey: [API_KEYS.ADMIN_BOOKING_ANALYTICS],
    queryFn: () => getAdminBookings({ page: 1, limit: ANALYTICS_SAMPLE_SIZE }, accessToken as string),
    enabled: Boolean(accessToken),
    staleTime: 60_000,
  });
}
