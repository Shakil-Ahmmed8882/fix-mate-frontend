"use client";

import { useState } from "react";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { AvailabilitySlotChip } from "@/modules/technician/shared/component/AvailabilitySlotChip";
import type { TechnicianAvailabilitySlot, TechnicianDetail } from "@/modules/technician/shared/types/technician.types";
import { AddSlotModal } from "../components/AddSlotModal";
import { DeleteSlotConfirmModal } from "../components/DeleteSlotConfirmModal";
import { TechnicianPageHeader } from "../components/TechnicianPageHeader";

interface TechnicianAvailabilitySectionProps {
  technician: TechnicianDetail;
  slots: TechnicianAvailabilitySlot[];
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function TechnicianAvailabilitySection({ technician, slots }: TechnicianAvailabilitySectionProps) {
  const [slotToDelete, setSlotToDelete] = useState<TechnicianAvailabilitySlot | null>(null);

  const sortedSlots = [...slots].sort((a, b) => a.date.localeCompare(b.date));
  const availableDays = new Set(slots.map((slot) => (new Date(slot.date).getDay() + 6) % 7));

  return (
    <div className="flex flex-col gap-5">
      <TechnicianPageHeader
        technician={technician}
        title="Availability"
        subtitle="When customers can book you"
        action={<AddSlotModal existingSlots={slots} />}
      />

      <section className="rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-card-foreground">Your week</h2>
            <p className="mt-1 text-xs text-muted-foreground">Days shown are based on your published slots.</p>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{slots.length} slots</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {WEEKDAYS.map((weekday, index) => {
            const isAvailable = availableDays.has(index);
            return (
              <div key={weekday} className="text-center">
                <span className="text-[10px] text-muted-foreground sm:text-[11px]">{weekday}</span>
                <div className={`mt-1.5 h-12 rounded-md border ${isAvailable ? "border-primary/40 bg-primary/10" : "border-border bg-muted/50"}`} aria-label={`${weekday}: ${isAvailable ? "has slots" : "no slots"}`} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <DashboardPageHeader title="Published slots" subtitle="Manage the time slots customers can book you for." />
        <NoResultFoundWrapper data={sortedSlots} title="No availability yet" message="Add a slot so customers can request bookings with you.">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedSlots.map((slot) => (
              <AvailabilitySlotChip key={slot.id} slot={slot} onRemove={() => setSlotToDelete(slot)} />
            ))}
          </div>
        </NoResultFoundWrapper>
      </section>

      <DeleteSlotConfirmModal
        slot={slotToDelete}
        allSlots={slots}
        onOpenChange={(open) => !open && setSlotToDelete(null)}
      />
    </div>
  );
}
