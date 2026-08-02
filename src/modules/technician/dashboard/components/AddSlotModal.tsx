"use client";

import { useState } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { Calendar } from "@/design-system/date/calendar/Calendar";
import { TimePicker } from "@/design-system/time/picker/TimePicker";
import { format24To12 } from "@/design-system/time/util/formatTime";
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

      <MultipageModal.Page id="add-slot" maxWidth="max-w-[640px]">
        <AddSlotForm existingSlots={existingSlots} accessToken={accessToken} />
      </MultipageModal.Page>

      <MultipageModal.Page id="select-time" maxWidth="max-w-[640px]" backTitle="Back to date">
        <SelectTimePage />
      </MultipageModal.Page>

      {successErrorModalPages()}
    </MultipageModal>
  );
}

interface SelectTimePagePayload {
  startTime24: string;
  endTime24: string;
}

function SelectTimePage() {
  const { getPayload, goTo } = useMultipageModalSelector();
  const payload = getPayload("select-time") as SelectTimePagePayload | undefined;

  const [startTime24, setStartTime24] = useState(payload?.startTime24 ?? "09:00");
  const [endTime24, setEndTime24] = useState(payload?.endTime24 ?? "17:00");

  function handleDone() {
    goTo("add-slot", { startTime24, endTime24 }, { direction: "backward" });
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Select time range
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose the start and end time customers can book you for.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Start time
          </span>
          <TimePicker value={startTime24} onChange={setStartTime24} />
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            End time
          </span>
          <TimePicker value={endTime24} onChange={setEndTime24} />
        </div>
      </div>

      <BaseButton fullWidth onClick={handleDone}>
        Done
      </BaseButton>
    </div>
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
  const { close, goTo, getPayload } = useMultipageModalSelector();
  const timePayload = getPayload("add-slot") as SelectTimePagePayload | undefined;

  const [date, setDate] = useState<Date | null>(null);
  const [startTime24, setStartTime24] = useState(timePayload?.startTime24 ?? "09:00");
  const [endTime24, setEndTime24] = useState(timePayload?.endTime24 ?? "17:00");

  if (timePayload && (timePayload.startTime24 !== startTime24 || timePayload.endTime24 !== endTime24)) {
    setStartTime24(timePayload.startTime24);
    setEndTime24(timePayload.endTime24);
  }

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

      <Calendar value={date} onChange={setDate} minDate={new Date()} className="max-w-none" />

      <button
        type="button"
        onClick={() =>
          goTo("select-time", { startTime24, endTime24 }, { direction: "forward" })
        }
        className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-left transition-colors hover:bg-muted/50"
      >
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Time
          </span>
          <span className="text-sm font-medium text-card-foreground">
            {format24To12(startTime24)} – {format24To12(endTime24)}
          </span>
        </div>
        <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
      </button>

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
