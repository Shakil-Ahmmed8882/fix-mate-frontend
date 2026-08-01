import { CalendarClock, ShieldCheck } from "lucide-react";
import { RequestBookingModal } from "@/modules/booking/request/RequestBookingModal";
import { AvailabilitySlotChip } from "@/modules/technician/shared/component/AvailabilitySlotChip";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

interface BookingPanelSectionProps {
  technician: TechnicianDetail;
  accessToken: string | null;
}

export function BookingPanelSection({ technician, accessToken }: BookingPanelSectionProps) {
  const slots = technician.technicianProfile?.availabilitySlots ?? [];
  const firstName = technician.name.split(" ")[0];

  return (
    <section className="sticky top-20 flex flex-col gap-5 rounded-card border border-border bg-card p-6 shadow-card">
      <div className="flex items-center gap-2">
        <CalendarClock className="size-4 text-primary" aria-hidden="true" />
        <h2 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
          Request a booking
        </h2>
      </div>

      {slots.length > 0 ? (
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Available slots
          </span>
          <div className="flex flex-wrap gap-2">
            {slots.map((slot) => (
              <AvailabilitySlotChip key={slot.id} slot={slot} />
            ))}
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          {firstName} hasn&apos;t published availability yet.
        </p>
      )}

      <RequestBookingModal technician={technician} accessToken={accessToken} />

      <p className="inline-flex items-start gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden="true" />
        Pay securely via Stripe only after {firstName} accepts your request.
      </p>
    </section>
  );
}
