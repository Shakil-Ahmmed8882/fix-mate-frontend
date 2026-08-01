"use client";

import { useMemo, useState } from "react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { TimePicker } from "@/design-system/time/picker/TimePicker";
import { Alert } from "@/design-system/feedback/alert/Alert";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { cn } from "@/lib/utils";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import { Modal_Keys } from "@/design-system/modal/multipage-modal/variations/successError";
import { AvailabilitySlotChip } from "@/modules/technician/shared/component/AvailabilitySlotChip";
import type { TechnicianAvailabilitySlot } from "@/modules/technician/shared/types/technician.types";
import { useCreateBookingMutation } from "../services/mutations/booking.service.hooks";

interface SelectTimePagePayload {
  serviceId: string;
  slots: TechnicianAvailabilitySlot[];
  accessToken: string;
}

function isWithinSlot(time24: string, slot: TechnicianAvailabilitySlot): boolean {
  return time24 >= slot.startTime.time24 && time24 <= slot.endTime.time24;
}

export function SelectTimePage() {
  const { getPayload, goTo } = useMultipageModalSelector();
  const payload = getPayload("select-time") as SelectTimePagePayload | undefined;

  const [selectedSlotId, setSelectedSlotId] = useState(payload?.slots[0]?.id);
  const [time24, setTime24] = useState(payload?.slots[0]?.startTime.time24 ?? "");
  const [note, setNote] = useState("");
  const [rangeError, setRangeError] = useState<string | null>(null);

  const mutation = useCreateBookingMutation();

  const selectedSlot = useMemo(
    () => payload?.slots.find((slot) => slot.id === selectedSlotId),
    [payload, selectedSlotId],
  );

  if (!payload) return null;
  const { serviceId, slots, accessToken } = payload;

  function handleSelectSlot(slot: TechnicianAvailabilitySlot) {
    setSelectedSlotId(slot.id);
    setTime24(slot.startTime.time24);
    setRangeError(null);
  }

  function handleSubmit() {
    if (!selectedSlot) return;

    if (!isWithinSlot(time24, selectedSlot)) {
      setRangeError(
        `Pick a time between ${selectedSlot.startTime.display} and ${selectedSlot.endTime.display}.`,
      );
      return;
    }

    mutation.mutate(
      { serviceId, date: selectedSlot.date, time24, note, accessToken },
      {
        onSuccess: () =>
          goTo(Modal_Keys.success, {
            title: "Booking requested",
            message: "The technician will review and respond to your request soon.",
          }),
        onError: (error) => goTo(Modal_Keys.error, { message: error.message }),
      },
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Choose a time
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick one of the technician&apos;s open slots, then a time inside it.
        </p>
      </div>

      <Alert tone="danger" title={rangeError ?? undefined} className={cn(!rangeError && "hidden")} />

      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Available slots
        </span>
        <div className="flex flex-wrap gap-2">
          {slots.map((slot) => (
            <AvailabilitySlotChip
              key={slot.id}
              slot={slot}
              isSelected={selectedSlotId === slot.id}
              onClick={() => handleSelectSlot(slot)}
            />
          ))}
        </div>
      </div>

      <ShowIf condition={Boolean(selectedSlot)}>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Time
          </span>
          <TimePicker value={time24} onChange={(value) => { setTime24(value); setRangeError(null); }} />
        </div>
      </ShowIf>

      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Note (optional)
        </span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Anything the technician should know before they arrive?"
          rows={3}
          className="w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <BaseButton
        fullWidth
        isLoading={mutation.isPending}
        disabled={!selectedSlot}
        onClick={handleSubmit}
      >
        Request booking
      </BaseButton>
    </div>
  );
}
