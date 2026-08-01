"use server";

import { apiClient, type PaginatedResult } from "@/lib/api-client";
import type {
  BookingStatus,
  CustomerBookingListItem,
} from "@/modules/booking/shared/types/booking.types";

export interface CustomerBookingListParams {
  page: number;
  limit: number;
  status?: BookingStatus;
}

export async function getCustomerBookings(
  params: CustomerBookingListParams,
  accessToken: string,
): Promise<PaginatedResult<CustomerBookingListItem[]>> {
  const query = new URLSearchParams();
  query.set("page", String(params.page));
  query.set("limit", String(params.limit));
  if (params.status) query.set("status", params.status);

  return apiClient.getPaginated<CustomerBookingListItem[]>(
    `/api/bookings?${query.toString()}`,
    { token: accessToken },
  );
}

export async function getCustomerBookingById(
  bookingId: string,
  accessToken: string,
): Promise<CustomerBookingListItem> {
  return apiClient.get<CustomerBookingListItem>(`/api/bookings/${bookingId}`, {
    token: accessToken,
  });
}
