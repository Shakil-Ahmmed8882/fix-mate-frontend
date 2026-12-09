"use client";

import type { ReactNode } from "react";
import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { BaseButton } from "@/design-system/button/BaseButton";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";
import { LoginPromptPage } from "./components/LoginPromptPage";
import { SelectServicePage } from "./components/SelectServicePage";
import { SelectTimePage } from "./components/SelectTimePage";

interface RequestBookingModalProps {
  technician: TechnicianDetail;
  isAuthenticated: boolean;
  children?: ReactNode;
}

interface RequestBookingButtonProps extends Omit<RequestBookingModalProps, "children"> {
  serviceId?: string;
  label?: string;
  fullWidth?: boolean;
}

export function RequestBookingButton({ technician, isAuthenticated, serviceId, label = "Request booking", fullWidth = true }: RequestBookingButtonProps) {
  const { open } = useMultipageModalSelector();

  const activeServices = technician.servicesOffered.filter((service) => service.isActive);
  const slots = technician.technicianProfile?.availabilitySlots ?? [];

  function handleOpen() {
    if (!isAuthenticated) {
      open("login-prompt");
      return;
    }

    open("select-service", { services: activeServices, slots, initialServiceId: serviceId });
  }

  return (
    <BaseButton size="lg" fullWidth={fullWidth} disabled={slots.length === 0} onClick={handleOpen}>
      {label}
    </BaseButton>
  );
}

export function RequestBookingModal({ technician, isAuthenticated, children }: RequestBookingModalProps) {
  const redirectPath = `/technicians/${technician.id}`;

  return (
    <MultipageModal overlayDismiss="at-root">
      {children ?? <RequestBookingButton technician={technician} isAuthenticated={isAuthenticated} />}

      <MultipageModal.Page id="login-prompt" maxWidth="max-w-[420px]">
        <LoginPromptPage redirectPath={redirectPath} />
      </MultipageModal.Page>

      <MultipageModal.Page id="select-service" backTitle="Back" maxWidth="max-w-[480px]">
        <SelectServicePage />
      </MultipageModal.Page>

      <MultipageModal.Page id="select-time" backTitle="Back to services" maxWidth="max-w-[480px]">
        <SelectTimePage />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}
