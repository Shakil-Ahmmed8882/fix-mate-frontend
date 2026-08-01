"use client";

import { useState } from "react";
import { Check, PlayCircle, X } from "lucide-react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import type { BookingStatus, TechnicianBookingActionableStatus } from "@/modules/booking/shared/types/booking.types";
import { BookingActionConfirmModal } from "./BookingActionConfirmModal";

interface BookingStatusActionProps {
  bookingId: string;
  status: BookingStatus;
  accessToken: string;
}

interface PendingAction {
  status: TechnicianBookingActionableStatus;
  title: string;
  description: string;
  confirmLabel: string;
  intent?: "primary" | "danger";
}

const ACCEPT_ACTION: PendingAction = {
  status: "ACCEPTED",
  title: "Accept this booking?",
  description: "The customer will be notified and asked to pay to confirm the job.",
  confirmLabel: "Accept",
};

const DECLINE_ACTION: PendingAction = {
  status: "DECLINED",
  title: "Decline this booking?",
  description: "The customer will be notified that you can't take this job.",
  confirmLabel: "Decline",
  intent: "danger",
};

const START_ACTION: PendingAction = {
  status: "IN_PROGRESS",
  title: "Start this job?",
  description: "Mark this booking as in progress once you're on site and beginning work.",
  confirmLabel: "Start job",
};

const COMPLETE_ACTION: PendingAction = {
  status: "COMPLETED",
  title: "Complete this job?",
  description: "The customer will be able to leave a review once it's marked complete.",
  confirmLabel: "Complete job",
};

export function BookingStatusAction({ bookingId, status, accessToken }: BookingStatusActionProps) {
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  return (
    <div className="flex items-center justify-end gap-2">
      <ShowIf condition={status === "REQUESTED"}>
        <BaseButton size="sm" intent="primary" onClick={() => setPendingAction(ACCEPT_ACTION)}>
          <Check className="size-3.5" aria-hidden="true" />
          Accept
        </BaseButton>
        <BaseButton size="sm" intent="outline" onClick={() => setPendingAction(DECLINE_ACTION)}>
          <X className="size-3.5" aria-hidden="true" />
          Decline
        </BaseButton>
      </ShowIf>

      <ShowIf condition={status === "PAID"}>
        <BaseButton size="sm" intent="primary" onClick={() => setPendingAction(START_ACTION)}>
          <PlayCircle className="size-3.5" aria-hidden="true" />
          Start Job
        </BaseButton>
      </ShowIf>

      <ShowIf condition={status === "IN_PROGRESS"}>
        <BaseButton size="sm" intent="primary" onClick={() => setPendingAction(COMPLETE_ACTION)}>
          <Check className="size-3.5" aria-hidden="true" />
          Complete Job
        </BaseButton>
      </ShowIf>

      <ShowIf
        condition={
          status !== "REQUESTED" && status !== "PAID" && status !== "IN_PROGRESS"
        }
      >
        <span className="text-xs text-muted-foreground">No action</span>
      </ShowIf>

      <BookingActionConfirmModal
        bookingId={bookingId}
        accessToken={accessToken}
        isOpen={pendingAction !== null}
        onOpenChange={(open) => !open && setPendingAction(null)}
        action={pendingAction}
      />
    </div>
  );
}
