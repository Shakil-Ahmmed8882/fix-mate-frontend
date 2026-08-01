"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getTechnicianById } from "./technician.service";

export function useTechnicianDetailQuery(technicianId: string) {
  return useQuery({
    queryKey: [API_KEYS.TECHNICIAN_DETAIL, technicianId],
    queryFn: () => getTechnicianById(technicianId),
  });
}
