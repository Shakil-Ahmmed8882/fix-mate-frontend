"use client";

import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { BaseButton } from "@/design-system/button/BaseButton";
import type { TechnicianBookingActionableStatus } from "@/modules/booking/shared/types/booking.types";
import { useUpdateTechnicianBookingStatusMutation } from "@/modules/booking/technician/services/mutations/technician-booking.service.hooks";

interface BookingActionConfirmModalProps {
  bookingId: string;
  accessToken: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  action: {
    status: TechnicianBookingActionableStatus;
    title: string;
    description: string;
    confirmLabel: string;
    intent?: "primary" | "danger";
  } | null;
}

export function BookingActionConfirmModal({
  bookingId,
  accessToken,
  isOpen,
  onOpenChange,
  action,
}: BookingActionConfirmModalProps) {
  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={onOpenChange}
      initialPageId="confirm"
      overlayDismiss="always"
    >
      <MultipageModal.Page id="confirm" maxWidth="max-w-[420px]">
        {action && (
          <ConfirmContent bookingId={bookingId} accessToken={accessToken} action={action} />
        )}
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ConfirmContent({
  bookingId,
  accessToken,
  action,
}: {
  bookingId: string;
  accessToken: string;
  action: NonNullable<BookingActionConfirmModalProps["action"]>;
}) {
  const { close, goTo } = useMultipageModalSelector();
  const mutation = useUpdateTechnicianBookingStatusMutation();

  function handleConfirm() {
    mutation.mutate(
      { bookingId, status: action.status, accessToken },
      {
        onSuccess: () => goTo(Modal_Keys.success, { title: `${action.confirmLabel} succeeded` }),
        onError: (error) => goTo(Modal_Keys.error, { message: error.message }),
      },
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          {action.title}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{action.description}</p>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton intent="outline" onClick={close} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton
          intent={action.intent ?? "primary"}
          isLoading={mutation.isPending}
          onClick={handleConfirm}
        >
          {action.confirmLabel}
        </BaseButton>
      </div>
    </div>
  );
}
