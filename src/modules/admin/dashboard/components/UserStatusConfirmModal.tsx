"use client";

import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import { BaseButton } from "@/design-system/button/BaseButton";
import type { AdminUserActiveStatus } from "@/modules/admin/shared/types/admin.types";
import { useUpdateAdminUserStatusMutation } from "../services/mutations/admin-user.service.hooks";

interface UserStatusAction {
  userId: string;
  userName: string;
  nextStatus: AdminUserActiveStatus;
}

interface UserStatusConfirmModalProps {
  accessToken: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  action: UserStatusAction | null;
}

export function UserStatusConfirmModal({
  accessToken,
  isOpen,
  onOpenChange,
  action,
}: UserStatusConfirmModalProps) {
  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={onOpenChange}
      initialPageId="confirm"
      overlayDismiss="always"
    >
      <MultipageModal.Page id="confirm" maxWidth="max-w-[420px]">
        {action && <ConfirmContent accessToken={accessToken} action={action} />}
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ConfirmContent({
  accessToken,
  action,
}: {
  accessToken: string;
  action: UserStatusAction;
}) {
  const { close, goTo } = useMultipageModalSelector();
  const mutation = useUpdateAdminUserStatusMutation();
  const isBlocking = action.nextStatus === "BLOCKED";
  const confirmLabel = isBlocking ? "Block user" : "Unblock user";

  function handleConfirm() {
    mutation.mutate(
      { userId: action.userId, activeStatus: action.nextStatus, accessToken },
      {
        onSuccess: () => goTo(Modal_Keys.success, { title: `${confirmLabel} succeeded` }),
        onError: (error) => goTo(Modal_Keys.error, { message: error.message }),
      },
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          {isBlocking ? "Block this user?" : "Unblock this user?"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isBlocking
            ? `${action.userName} will lose access to their account until unblocked.`
            : `${action.userName} will regain access to their account.`}
        </p>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton intent="outline" onClick={close} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton
          intent={isBlocking ? "danger" : "primary"}
          isLoading={mutation.isPending}
          onClick={handleConfirm}
        >
          {confirmLabel}
        </BaseButton>
      </div>
    </div>
  );
}
