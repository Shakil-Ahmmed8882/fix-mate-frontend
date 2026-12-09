import { CalendarClock } from "lucide-react";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

interface BookingPanelSectionProps {
  technician: TechnicianDetail;
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function BookingPanelSection({ technician }: BookingPanelSectionProps) {
  const slots = technician.technicianProfile?.availabilitySlots ?? [];
  const availableWeekdays = new Set(slots.map((slot) => (new Date(slot.date).getDay() + 6) % 7));

  return (
    <section className="rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <CalendarClock className="size-4 text-primary" aria-hidden="true" />
        <h2 className="font-display text-lg font-semibold tracking-tight text-card-foreground">Availability</h2>
      </div>
      {slots.length > 0 ? (
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {WEEKDAYS.map((weekday, index) => {
            const hasAvailability = availableWeekdays.has(index);
            return (
              <div key={weekday} className="text-center">
                <div className="text-[11px] text-muted-foreground">{weekday}</div>
                <div className={`mt-1.5 h-11 rounded-md border ${hasAvailability ? "border-primary/40 bg-primary/10" : "border-border bg-muted/50"}`} aria-label={`${weekday}: ${hasAvailability ? "available" : "no slots"}`} />
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No availability has been published yet.</p>
      )}
    </section>
  );
}
