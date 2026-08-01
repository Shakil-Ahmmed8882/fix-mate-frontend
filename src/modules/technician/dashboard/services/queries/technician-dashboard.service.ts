"use server";

import { apiClient, type PaginatedResult } from "@/lib/api-client";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";
import type { Service } from "@/modules/service/shared/types/service.types";

export async function getOwnTechnicianProfile(technicianId: string): Promise<TechnicianDetail> {
  return apiClient.get<TechnicianDetail>(`/api/technicians/${technicianId}`);
}

export async function getOwnServices(
  technicianId: string,
  accessToken: string,
): Promise<PaginatedResult<Service[]>> {
  const query = new URLSearchParams();
  query.set("page", "1");
  query.set("limit", "50");

  const result = await apiClient.getPaginated<Service[]>(`/api/services?${query.toString()}`, {
    token: accessToken,
  });

  // The public services endpoint has no `technicianId` filter — it's filtered
  // to this technician's own listings here instead.
  const ownServices = result.data.filter((service) => service.technician.id === technicianId);

  return {
    data: ownServices,
    meta: { ...result.meta, total: ownServices.length, totalPage: 1 },
  };
}
