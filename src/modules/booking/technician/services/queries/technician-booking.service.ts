"use server";

import { apiClient, type PaginatedResult } from "@/lib/api-client";
import type {
  BookingStatus,
  TechnicianBookingListItem,
} from "@/modules/booking/shared/types/booking.types";

export interface TechnicianBookingListParams {
  page: number;
  limit: number;
  status?: BookingStatus;
}

export async function getTechnicianBookings(
  params: TechnicianBookingListParams,
  accessToken: string,
): Promise<PaginatedResult<TechnicianBookingListItem[]>> {
  const query = new URLSearchParams();
  query.set("page", String(params.page));
  query.set("limit", String(params.limit));
  if (params.status) query.set("status", params.status);

  return apiClient.getPaginated<TechnicianBookingListItem[]>(
    `/api/technician/bookings?${query.toString()}`,
    { token: accessToken },
  );
}
