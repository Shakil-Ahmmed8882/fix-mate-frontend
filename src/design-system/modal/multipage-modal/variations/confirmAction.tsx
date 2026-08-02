"use client";

import { BaseButton } from "@/design-system/button/BaseButton";
import { CloseIcon } from "./assets/CloseIcon";

interface ConfirmActionModalProps {
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Shared destructive-action confirmation layout — used for any "remove/cancel/
 * delete this" flow (service, slot, booking, user, ...). Render this as the
 * content of a `<MultipageModal.Page maxWidth="max-w-[520px]">`.
 */
export function ConfirmActionModal({
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmActionModalProps) {
  return (
    <div className="flex flex-col items-center gap-8 py-2 text-center">
      <CloseIcon className="text-danger" />

      <div className="flex flex-col gap-3">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-card-foreground">
          {title}
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground">{description}</p>
      </div>

      <div className="flex w-full gap-3">
        <BaseButton
          intent="outline"
          size="lg"
          fullWidth
          onClick={onCancel}
          disabled={isLoading}
          className="rounded-full"
        >
          {cancelLabel}
        </BaseButton>
        <BaseButton
          intent="danger"
          size="lg"
          fullWidth
          isLoading={isLoading}
          onClick={onConfirm}
          className="rounded-full"
        >
          {confirmLabel}
        </BaseButton>
      </div>
    </div>
  );
}
