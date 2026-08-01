"use client";

import { useQuery } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import { getOwnServices, getOwnTechnicianProfile } from "./technician-dashboard.service";

export function useOwnTechnicianProfileQuery(technicianId: string | null) {
  return useQuery({
    queryKey: [API_KEYS.OWN_TECHNICIAN_PROFILE, technicianId],
    queryFn: () => getOwnTechnicianProfile(technicianId!),
    enabled: Boolean(technicianId),
  });
}

export function useOwnServicesQuery(technicianId: string | null, accessToken: string | null) {
  return useQuery({
    queryKey: [API_KEYS.OWN_SERVICE_LIST, technicianId],
    queryFn: () => getOwnServices(technicianId!, accessToken!),
    enabled: Boolean(technicianId && accessToken),
  });
}
