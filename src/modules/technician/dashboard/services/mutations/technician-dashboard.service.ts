"use server";

import { apiClient } from "@/lib/api-client";
import type {
  TechnicianAvailabilitySlot,
  TechnicianOfferedService,
  UpdateAvailabilityPayload,
  UpdateTechnicianProfilePayload,
  UpdateTechnicianServicePayload,
  UpdateUserProfilePayload,
  TechnicianServicePayload,
} from "@/modules/technician/shared/types/technician.types";

export async function updateUserProfile(payload: UpdateUserProfilePayload, accessToken: string) {
  return apiClient.patch("/api/users/update-profile", payload, { token: accessToken });
}

export async function updateTechnicianProfile(
  payload: UpdateTechnicianProfilePayload,
  accessToken: string,
) {
  return apiClient.put("/api/technician/profile", payload, { token: accessToken });
}

export async function updateAvailability(
  payload: UpdateAvailabilityPayload,
  accessToken: string,
): Promise<TechnicianAvailabilitySlot[]> {
  return apiClient.put<TechnicianAvailabilitySlot[]>("/api/technician/availability", payload, {
    token: accessToken,
  });
}

export async function createTechnicianService(
  payload: TechnicianServicePayload,
  accessToken: string,
): Promise<TechnicianOfferedService> {
  return apiClient.post<TechnicianOfferedService>("/api/technician/services", payload, {
    token: accessToken,
  });
}

export async function updateTechnicianService(
  serviceId: string,
  payload: UpdateTechnicianServicePayload,
  accessToken: string,
): Promise<TechnicianOfferedService> {
  return apiClient.patch<TechnicianOfferedService>(
    `/api/technician/services/${serviceId}`,
    payload,
    { token: accessToken },
  );
}

export async function deleteTechnicianService(serviceId: string, accessToken: string) {
  return apiClient.delete(`/api/technician/services/${serviceId}`, { token: accessToken });
}
