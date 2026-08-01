"use server";

import { apiClient } from "@/lib/api-client";
import type { Booking, CreateBookingPayload } from "@/modules/booking/shared/types/booking.types";

export async function createBooking(payload: CreateBookingPayload, accessToken: string) {
  return apiClient.post<Booking>("/api/bookings", payload, { token: accessToken });
}
