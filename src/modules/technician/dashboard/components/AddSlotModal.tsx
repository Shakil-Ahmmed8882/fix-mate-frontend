"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { Calendar } from "@/design-system/date/calendar/Calendar";
import { TimePicker } from "@/design-system/time/picker/TimePicker";
import { MultipageModal } from "@/design-system/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys, successErrorModalPages } from "@/design-system/modal/multipage-modal/variations/successError";
import type { TechnicianAvailabilitySlot } from "@/modules/technician/shared/types/technician.types";
import { useUpdateAvailabilityMutation } from "../services/mutations/technician-dashboard.service.hooks";
import { findConflict, isPastDate, toApiSlot, type PendingSlot } from "../util/availabilitySlot.util";

interface AddSlotModalProps {
  existingSlots: TechnicianAvailabilitySlot[];
  accessToken: string;
}

export function AddSlotModal({ existingSlots, accessToken }: AddSlotModalProps) {
  return (
    <MultipageModal initialPageId="add-slot">
      <OpenAddSlotButton />

      <MultipageModal.Page id="add-slot" maxWidth="max-w-[460px]">
        <AddSlotForm existingSlots={existingSlots} accessToken={accessToken} />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

function OpenAddSlotButton() {
  const { open } = useMultipageModalSelector();

  return (
    <BaseButton size="sm" intent="primary" onClick={() => open("add-slot")}>
      <Plus className="size-4" aria-hidden="true" />
      Add Slot
    </BaseButton>
  );
}

function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function AddSlotForm({ existingSlots, accessToken }: AddSlotModalProps) {
  const { close, goTo } = useMultipageModalSelector();
  const [date, setDate] = useState<Date | null>(null);
  const [startTime24, setStartTime24] = useState("09:00");
  const [endTime24, setEndTime24] = useState("17:00");

  const mutation = useUpdateAvailabilityMutation();

  function handleSubmit() {
    if (!date) {
      goTo(Modal_Keys.error, { message: "Pick a date for this slot." });
      return;
    }

    const dateValue = toDateInputValue(date);

    if (isPastDate(dateValue)) {
      goTo(Modal_Keys.error, { message: "That date is in the past." });
      return;
    }

    if (endTime24 <= startTime24) {
      goTo(Modal_Keys.error, { message: "End time must be after start time." });
      return;
    }

    const candidate: PendingSlot = { key: "new", date: dateValue, startTime24, endTime24 };
    const existingAsPending: PendingSlot[] = existingSlots.map((slot) => ({
      key: slot.id,
      date: slot.date,
      startTime24: slot.startTime.time24,
      endTime24: slot.endTime.time24,
    }));

    const conflict = findConflict(candidate, existingAsPending);
    if (conflict) {
      goTo(Modal_Keys.error, {
        message: `This overlaps with your ${conflict.date} slot (${conflict.startTime24}–${conflict.endTime24}).`,
      });
      return;
    }

    const nextSlots = [...existingAsPending, candidate].map(toApiSlot);

    mutation.mutate(
      { slots: nextSlots, accessToken },
      {
        onSuccess: () => goTo(Modal_Keys.success, { title: "Slot added" }),
        onError: (error) => goTo(Modal_Keys.error, { message: error.message }),
      },
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Add an availability slot
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick a date and time range customers can book you for.
        </p>
      </div>

      <Calendar value={date} onChange={setDate} minDate={new Date()} />

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Start time
          </span>
          <TimePicker value={startTime24} onChange={setStartTime24} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            End time
          </span>
          <TimePicker value={endTime24} onChange={setEndTime24} />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <BaseButton intent="outline" onClick={close} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton isLoading={mutation.isPending} onClick={handleSubmit}>
          Add slot
        </BaseButton>
      </div>
    </div>
  );
}
