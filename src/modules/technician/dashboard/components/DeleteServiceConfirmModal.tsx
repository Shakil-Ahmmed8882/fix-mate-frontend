"use client";

import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { ConfirmActionModal } from "@/design-system/modal/multipage-modal/variations/confirmAction";
import type { Service } from "@/modules/service/shared/types/service.types";
import { useDeleteTechnicianServiceMutation } from "../services/mutations/technician-dashboard.service.hooks";

interface DeleteServiceConfirmModalProps {
  service: Service | null;
  accessToken: string;
  onOpenChange: (open: boolean) => void;
}

export function DeleteServiceConfirmModal({
  service,
  accessToken,
  onOpenChange,
}: DeleteServiceConfirmModalProps) {
  return (
    <MultipageModal
      open={service !== null}
      onOpenChange={onOpenChange}
      initialPageId="confirm-delete"
      overlayDismiss="always"
    >
      <MultipageModal.Page id="confirm-delete" maxWidth="max-w-[520px]">
        {service && <ConfirmDeleteContent service={service} accessToken={accessToken} />}
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ConfirmDeleteContent({
  service,
  accessToken,
}: {
  service: Service;
  accessToken: string;
}) {
  const { goTo, close } = useMultipageModalSelector();
  const mutation = useDeleteTechnicianServiceMutation();

  function handleConfirm() {
    mutation.mutate(
      { serviceId: service.id, accessToken },
      {
        onSuccess: () => goTo(Modal_Keys.success, { title: "Service removed" }),
        onError: (error) => goTo(Modal_Keys.error, { message: error.message }),
      },
    );
  }

  return (
    <ConfirmActionModal
      title={`Remove "${service.title}"?`}
      description="Customers won't be able to book this anymore. If it has booking history, it'll be deactivated instead of deleted."
      confirmLabel="Remove service"
      isLoading={mutation.isPending}
      onConfirm={handleConfirm}
      onCancel={close}
    />
  );
}
