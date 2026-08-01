"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import type { BookingStatus } from "@/modules/booking/shared/types/booking.types";
import { getCustomerBookingById, getCustomerBookings } from "./customer-booking.service";

interface UseCustomerBookingListQueryInput {
  page: number;
  limit: number;
  status?: BookingStatus | "ALL";
  accessToken: string | null;
}

export function useCustomerBookingListQuery(input: UseCustomerBookingListQueryInput) {
  const params = {
    page: input.page,
    limit: input.limit,
    status: input.status && input.status !== "ALL" ? input.status : undefined,
  };

  return useQuery({
    queryKey: [API_KEYS.MY_BOOKING_LIST, params],
    queryFn: () => getCustomerBookings(params, input.accessToken as string),
    enabled: Boolean(input.accessToken),
    placeholderData: (previousData) => previousData,
  });
}

export function useCustomerBookingDetailQuery(bookingId: string, accessToken: string | null) {
  return useQuery({
    queryKey: [API_KEYS.MY_BOOKING_DETAIL, bookingId],
    queryFn: () => getCustomerBookingById(bookingId, accessToken as string),
    enabled: Boolean(accessToken) && Boolean(bookingId),
  });
}
