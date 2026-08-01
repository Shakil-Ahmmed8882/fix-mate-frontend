"use client";

import { useState } from "react";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { AvailabilitySlotChip } from "@/modules/technician/shared/component/AvailabilitySlotChip";
import type { TechnicianAvailabilitySlot } from "@/modules/technician/shared/types/technician.types";
import { AddSlotModal } from "../components/AddSlotModal";
import { DeleteSlotConfirmModal } from "../components/DeleteSlotConfirmModal";

interface TechnicianAvailabilitySectionProps {
  slots: TechnicianAvailabilitySlot[];
  accessToken: string;
}

export function TechnicianAvailabilitySection({ slots, accessToken }: TechnicianAvailabilitySectionProps) {
  const [slotToDelete, setSlotToDelete] = useState<TechnicianAvailabilitySlot | null>(null);

  const sortedSlots = [...slots].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            Your availability
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage the time slots customers can book you for.
          </p>
        </div>
        <AddSlotModal existingSlots={slots} accessToken={accessToken} />
      </div>

      <NoResultFoundWrapper
        data={sortedSlots}
        title="No availability yet"
        message="Add a slot so customers can request bookings with you."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedSlots.map((slot) => (
            <AvailabilitySlotChip key={slot.id} slot={slot} onRemove={() => setSlotToDelete(slot)} />
          ))}
        </div>
      </NoResultFoundWrapper>

      <DeleteSlotConfirmModal
        slot={slotToDelete}
        allSlots={slots}
        accessToken={accessToken}
        onOpenChange={(open) => !open && setSlotToDelete(null)}
      />
    </section>
  );
}
