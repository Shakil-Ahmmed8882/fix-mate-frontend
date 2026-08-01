"use server";

import { apiClient } from "@/lib/api-client";
import type {
  Booking,
  UpdateTechnicianBookingStatusPayload,
} from "@/modules/booking/shared/types/booking.types";

export async function updateTechnicianBookingStatus(
  bookingId: string,
  payload: UpdateTechnicianBookingStatusPayload,
  accessToken: string,
) {
  return apiClient.patch<Booking>(`/api/technician/bookings/${bookingId}`, payload, {
    token: accessToken,
  });
}
