"use server";

import { apiClient } from "@/lib/api-client";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

export async function getTechnicianById(technicianId: string): Promise<TechnicianDetail> {
  return apiClient.get<TechnicianDetail>(`/api/technicians/${technicianId}`);
}
