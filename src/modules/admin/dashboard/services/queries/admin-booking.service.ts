"use server";

import { apiClient, type PaginatedResult } from "@/lib/api-client";
import type { Booking } from "@/modules/booking/shared/types/booking.types";

export interface AdminBookingListItem extends Booking {
  customer?: { id: string; name: string; email: string } | null;
  technician?: { id: string; name: string } | null;
  service?: {
    id: string;
    title: string;
    price: string;
    category?: { id: string; name: string } | null;
  } | null;
}

export async function getAdminBookings(
  params: { page: number; limit: number },
  accessToken: string,
): Promise<PaginatedResult<AdminBookingListItem[]>> {
  return apiClient.getPaginated<AdminBookingListItem[]>(
    `/api/admin/bookings?page=${params.page}&limit=${params.limit}`,
    { token: accessToken },
  );
}
