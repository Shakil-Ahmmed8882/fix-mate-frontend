"use client";

import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { BaseButton } from "@/design-system/button/BaseButton";
import type { TechnicianAvailabilitySlot } from "@/modules/technician/shared/types/technician.types";
import { useUpdateAvailabilityMutation } from "../services/mutations/technician-dashboard.service.hooks";
import { toApiSlot } from "../util/availabilitySlot.util";

interface DeleteSlotConfirmModalProps {
  slot: TechnicianAvailabilitySlot | null;
  allSlots: TechnicianAvailabilitySlot[];
  accessToken: string;
  onOpenChange: (open: boolean) => void;
}

export function DeleteSlotConfirmModal({
  slot,
  allSlots,
  accessToken,
  onOpenChange,
}: DeleteSlotConfirmModalProps) {
  return (
    <MultipageModal
      open={slot !== null}
      onOpenChange={onOpenChange}
      initialPageId="confirm-delete"
      overlayDismiss="always"
    >
      <MultipageModal.Page id="confirm-delete" maxWidth="max-w-[420px]">
        {slot && <ConfirmDeleteContent slot={slot} allSlots={allSlots} accessToken={accessToken} />}
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ConfirmDeleteContent({
  slot,
  allSlots,
  accessToken,
}: {
  slot: TechnicianAvailabilitySlot;
  allSlots: TechnicianAvailabilitySlot[];
  accessToken: string;
}) {
  const { goTo, close } = useMultipageModalSelector();
  const mutation = useUpdateAvailabilityMutation();

  function handleConfirm() {
    const nextSlots = allSlots
      .filter((existing) => existing.id !== slot.id)
      .map((existing) => toApiSlot({
        key: existing.id,
        date: existing.date,
        startTime24: existing.startTime.time24,
        endTime24: existing.endTime.time24,
      }));

    mutation.mutate(
      { slots: nextSlots, accessToken },
      {
        onSuccess: () => goTo(Modal_Keys.success, { title: "Slot removed" }),
        onError: (error) => goTo(Modal_Keys.error, { message: error.message }),
      },
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Remove this slot?
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Customers will no longer be able to request this time. This can&apos;t be undone
          if it&apos;s the only slot for that day.
        </p>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton intent="outline" onClick={close} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton intent="danger" isLoading={mutation.isPending} onClick={handleConfirm}>
          Remove slot
        </BaseButton>
      </div>
    </div>
  );
}
