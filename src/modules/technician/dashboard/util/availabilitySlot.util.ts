import { format24To12 } from "@/design-system/time/util/formatTime";
import type { AvailabilitySlotInput } from "@/modules/technician/shared/types/technician.types";

export interface PendingSlot {
  key: string;
  date: string;
  startTime24: string;
  endTime24: string;
}

function toMinutes(time24: string): number {
  const [hour, minute] = time24.split(":").map(Number);
  return hour * 60 + minute;
}

export function isPastDate(date: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(`${date}T00:00:00`) < today;
}

export function slotsOverlap(a: PendingSlot, b: PendingSlot): boolean {
  if (a.date !== b.date) return false;
  const aStart = toMinutes(a.startTime24);
  const aEnd = toMinutes(a.endTime24);
  const bStart = toMinutes(b.startTime24);
  const bEnd = toMinutes(b.endTime24);
  return aStart < bEnd && bStart < aEnd;
}

export function findConflict(candidate: PendingSlot, existing: PendingSlot[]): PendingSlot | null {
  return existing.find((slot) => slot.key !== candidate.key && slotsOverlap(candidate, slot)) ?? null;
}

export function toApiSlot(slot: PendingSlot): AvailabilitySlotInput {
  return {
    date: slot.date,
    startTime: format24To12(slot.startTime24),
    endTime: format24To12(slot.endTime24),
  };
}
