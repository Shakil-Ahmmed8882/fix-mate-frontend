import { Heading } from "@/design-system/typography/Heading";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

interface ServicesOfferedSectionProps {
  technician: TechnicianDetail;
}

export function ServicesOfferedSection({ technician }: ServicesOfferedSectionProps) {
  const activeServices = technician.servicesOffered.filter((service) => service.isActive);

  return (
    <section className="flex flex-col gap-4 rounded-card border border-border bg-card p-6 shadow-card">
      <Heading as="h2" className="font-display text-lg font-semibold tracking-tight">
        Services offered
      </Heading>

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
              className="flex flex-col gap-2 rounded-md border border-border bg-background/40 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-semibold text-card-foreground">{service.title}</p>
                <p className="text-xs text-muted-foreground">{service.description}</p>
              </div>

              <span className="shrink-0 font-mono text-sm font-semibold text-primary">
                ${service.price}
              </span>
            </li>
          ))}
        </ul>
      </NoResultFoundWrapper>
    </section>
  );
}
