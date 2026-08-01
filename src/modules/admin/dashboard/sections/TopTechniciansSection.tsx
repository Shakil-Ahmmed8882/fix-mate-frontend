import { Wrench } from "lucide-react";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";
import { getTopTechnicians } from "../util/getOverviewAnalytics";

interface TopTechniciansSectionProps {
  bookings: AdminBookingListItem[];
}

export function TopTechniciansSection({ bookings }: TopTechniciansSectionProps) {
  const topTechnicians = getTopTechnicians(bookings);

  return (
    <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
      <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
        Top technicians
      </h3>

      <NoResultFoundWrapper
        data={topTechnicians}
        icon={<Wrench className="size-9" aria-hidden="true" />}
        title="No completed jobs yet"
        message="Technicians will show up here once they complete bookings."
      >
        <ul className="flex flex-col gap-4">
          {topTechnicians.map((technician) => (
            <li key={technician.name} className="flex items-center gap-3">
              <BaseAvatar name={technician.name} size="md" />

              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-semibold text-card-foreground">
                  {technician.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {technician.completedJobs} job{technician.completedJobs === 1 ? "" : "s"} completed
                </span>
              </div>
            </li>
          ))}
        </ul>
      </NoResultFoundWrapper>
    </section>
  );
}
