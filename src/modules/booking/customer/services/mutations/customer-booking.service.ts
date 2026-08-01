"use server";

import { apiClient } from "@/lib/api-client";
import type { Booking } from "@/modules/booking/shared/types/booking.types";

export async function cancelCustomerBooking(bookingId: string, accessToken: string): Promise<Booking> {
  return apiClient.patch<Booking>(`/api/bookings/${bookingId}/cancel`, undefined, {
    token: accessToken,
  });
}
