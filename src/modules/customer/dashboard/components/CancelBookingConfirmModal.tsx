"use client";

import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { BaseButton } from "@/design-system/button/BaseButton";
import { useCancelCustomerBookingMutation } from "@/modules/booking/customer/services/mutations/customer-booking.service.hooks";

interface CancelBookingConfirmModalProps {
  bookingId: string;
  accessToken: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CancelBookingConfirmModal({
  bookingId,
  accessToken,
  isOpen,
  onOpenChange,
}: CancelBookingConfirmModalProps) {
  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={onOpenChange}
      initialPageId="confirm"
      overlayDismiss="always"
    >
      <MultipageModal.Page id="confirm" maxWidth="max-w-[420px]">
        <ConfirmContent bookingId={bookingId} accessToken={accessToken} />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ConfirmContent({ bookingId, accessToken }: Omit<CancelBookingConfirmModalProps, "isOpen" | "onOpenChange">) {
  const { close, goTo } = useMultipageModalSelector();
  const mutation = useCancelCustomerBookingMutation();

  function handleConfirm() {
    mutation.mutate(
      { bookingId, accessToken },
      {
        onSuccess: () => goTo(Modal_Keys.success, { title: "Booking cancelled" }),
        onError: (error) => goTo(Modal_Keys.error, { message: error.message }),
      },
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Cancel this booking?
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          The technician will be notified and this slot will open back up.
        </p>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton intent="outline" onClick={close} disabled={mutation.isPending}>
          Keep booking
        </BaseButton>
        <BaseButton intent="danger" isLoading={mutation.isPending} onClick={handleConfirm}>
          Cancel booking
        </BaseButton>
      </div>
    </div>
  );
}
