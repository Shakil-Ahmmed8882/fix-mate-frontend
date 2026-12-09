import { Heading } from "@/design-system/typography/Heading";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";
import { RequestBookingButton } from "@/modules/booking/request/RequestBookingModal";

interface ServicesOfferedSectionProps {
  technician: TechnicianDetail;
  isAuthenticated: boolean;
}

export function ServicesOfferedSection({ technician, isAuthenticated }: ServicesOfferedSectionProps) {
  const activeServices = technician.servicesOffered.filter((service) => service.isActive);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-end justify-between gap-3 px-1">
        <Heading as="h2" className="font-display text-xl font-semibold tracking-tight">
          Services offered
        </Heading>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{activeServices.length} listings</span>
      </div>

      <NoResultFoundWrapper
        data={activeServices}
        title="No services listed"
        message={`${technician.name.split(" ")[0]} hasn't listed any services yet.`}
        className="py-8"
      >
        <ul className="flex flex-col gap-3">
          {activeServices.map((service) => (
            <li
              key={service.id}
              className="group flex flex-col gap-3 rounded-card border border-border bg-card p-4 shadow-card transition-colors hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-semibold text-card-foreground">{service.title}</p>
                <p className="line-clamp-2 text-xs text-muted-foreground">{service.description}</p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                <span className="font-mono text-lg font-semibold tracking-tight text-card-foreground">${service.price}</span>
                <RequestBookingButton technician={technician} isAuthenticated={isAuthenticated} serviceId={service.id} label="Book" fullWidth={false} />
              </div>
            </li>
          ))}
        </ul>
      </NoResultFoundWrapper>
    </section>
  );
}
