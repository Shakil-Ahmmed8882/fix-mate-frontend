"use client";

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
  accessToken: string | null;
}

function OpenBookingModalButton({ technician, accessToken }: RequestBookingModalProps) {
  const { open } = useMultipageModalSelector();

  const activeServices = technician.servicesOffered.filter((service) => service.isActive);
  const slots = technician.technicianProfile?.availabilitySlots ?? [];

  function handleOpen() {
    if (!accessToken) {
      open("login-prompt");
      return;
    }

    open("select-service", { services: activeServices, slots, accessToken });
  }

  return (
    <BaseButton size="lg" fullWidth disabled={slots.length === 0} onClick={handleOpen}>
      Request booking
    </BaseButton>
  );
}

export function RequestBookingModal({ technician, accessToken }: RequestBookingModalProps) {
  const redirectPath = `/technicians/${technician.id}`;

  return (
    <MultipageModal overlayDismiss="at-root">
      <OpenBookingModalButton technician={technician} accessToken={accessToken} />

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
