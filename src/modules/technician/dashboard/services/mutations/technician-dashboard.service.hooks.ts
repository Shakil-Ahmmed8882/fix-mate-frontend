"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_KEYS } from "@/lib/api-keys";
import type {
  AvailabilitySlotInput,
  TechnicianServicePayload,
  UpdateTechnicianProfilePayload,
  UpdateTechnicianServicePayload,
  UpdateUserProfilePayload,
} from "@/modules/technician/shared/types/technician.types";
import {
  createTechnicianService,
  deleteTechnicianService,
  updateAvailability,
  updateTechnicianProfile,
  updateTechnicianService,
  updateUserProfile,
} from "./technician-dashboard.service";

function useInvalidateOwnProfile() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: [API_KEYS.OWN_TECHNICIAN_PROFILE] });
}

// ============================================================
// PROFILE: updates the User row (name/phone/bio/address/photo)
// ============================================================
export function useUpdateUserProfileMutation() {
  const invalidateOwnProfile = useInvalidateOwnProfile();

  return useMutation({
    mutationFn: (input: { payload: UpdateUserProfilePayload; accessToken: string }) =>
      updateUserProfile(input.payload, input.accessToken),
    onSuccess: invalidateOwnProfile,
  });
}

// ============================================================
// PROFILE: updates the TechnicianProfile row (skills/experience/availability)
// ============================================================
export function useUpdateTechnicianProfileMutation() {
  const invalidateOwnProfile = useInvalidateOwnProfile();

  return useMutation({
    mutationFn: (input: { payload: UpdateTechnicianProfilePayload; accessToken: string }) =>
      updateTechnicianProfile(input.payload, input.accessToken),
    onSuccess: invalidateOwnProfile,
  });
}

// ============================================================
// AVAILABILITY: full-replace of all slots
// ============================================================
export function useUpdateAvailabilityMutation() {
  const invalidateOwnProfile = useInvalidateOwnProfile();

  return useMutation({
    mutationFn: (input: { slots: AvailabilitySlotInput[]; accessToken: string }) =>
      updateAvailability({ slots: input.slots }, input.accessToken),
    onSuccess: invalidateOwnProfile,
  });
}

// ============================================================
// SERVICES: create a new listing
// ============================================================
export function useCreateTechnicianServiceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { payload: TechnicianServicePayload; accessToken: string }) =>
      createTechnicianService(input.payload, input.accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.OWN_SERVICE_LIST] });
    },
  });
}

// ============================================================
// SERVICES: update an existing listing
// ============================================================
export function useUpdateTechnicianServiceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: {
      serviceId: string;
      payload: UpdateTechnicianServicePayload;
      accessToken: string;
    }) => updateTechnicianService(input.serviceId, input.payload, input.accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.OWN_SERVICE_LIST] });
    },
  });
}

// ============================================================
// SERVICES: delete a listing
// ============================================================
export function useDeleteTechnicianServiceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { serviceId: string; accessToken: string }) =>
      deleteTechnicianService(input.serviceId, input.accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [API_KEYS.OWN_SERVICE_LIST] });
    },
  });
}
