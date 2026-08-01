"use client";

import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { BaseButton } from "@/design-system/button/BaseButton";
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
      <MultipageModal.Page id="confirm-delete" maxWidth="max-w-[420px]">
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
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Remove &quot;{service.title}&quot;?
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Customers won&apos;t be able to book this anymore. If it has booking history,
          it&apos;ll be deactivated instead of deleted.
        </p>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton intent="outline" onClick={close} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton intent="danger" isLoading={mutation.isPending} onClick={handleConfirm}>
          Remove service
        </BaseButton>
      </div>
    </div>
  );
}
