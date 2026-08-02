"use client";

import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { ConfirmActionModal } from "@/design-system/modal/multipage-modal/variations/confirmAction";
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
      <MultipageModal.Page id="confirm" maxWidth="max-w-[520px]" hideCloseButton>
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
    <ConfirmActionModal
      title="Cancel this booking?"
      description="The technician will be notified and this slot will open back up."
      confirmLabel="Cancel booking"
      cancelLabel="Keep booking"
      isLoading={mutation.isPending}
      onConfirm={handleConfirm}
      onCancel={close}
    />
  );
}
