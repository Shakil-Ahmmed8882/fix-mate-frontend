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

export async function updateUserProfile(payload: UpdateUserProfilePayload) {
  return apiClient.patch("/api/users/update-profile", payload);
}

export async function updateTechnicianProfile(payload: UpdateTechnicianProfilePayload) {
  return apiClient.put("/api/technician/profile", payload);
}

export async function updateAvailability(
  payload: UpdateAvailabilityPayload,
): Promise<TechnicianAvailabilitySlot[]> {
  return apiClient.put<TechnicianAvailabilitySlot[]>("/api/technician/availability", payload);
}

export async function createTechnicianService(
  payload: TechnicianServicePayload,
): Promise<TechnicianOfferedService> {
  return apiClient.post<TechnicianOfferedService>("/api/technician/services", payload);
}

export async function updateTechnicianService(
  serviceId: string,
  payload: UpdateTechnicianServicePayload,
): Promise<TechnicianOfferedService> {
  return apiClient.patch<TechnicianOfferedService>(
    `/api/technician/services/${serviceId}`,
    payload,
  );
}

export async function deleteTechnicianService(serviceId: string) {
  return apiClient.delete(`/api/technician/services/${serviceId}`);
}
