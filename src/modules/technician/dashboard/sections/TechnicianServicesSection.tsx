"use client";

import { useState } from "react";
import { Wrench } from "lucide-react";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import type { Service } from "@/modules/service/shared/types/service.types";
import { ServiceFormModal } from "../components/ServiceFormModal";
import { ServiceListingCard } from "../components/ServiceListingCard";
import { DeleteServiceConfirmModal } from "../components/DeleteServiceConfirmModal";

interface TechnicianServicesSectionProps {
  services: Service[];
  accessToken: string;
}

export function TechnicianServicesSection({ services, accessToken }: TechnicianServicesSectionProps) {
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            Your service listings
          </h3>
          <p className="text-sm text-muted-foreground">
            {services.length} services listed for customers to book.
          </p>
        </div>
        <ServiceFormModal accessToken={accessToken} />
      </div>

      <NoResultFoundWrapper
        data={services}
        icon={<Wrench className="size-9" aria-hidden="true" />}
        title="No services listed yet"
        message="Add your first service listing so customers can find and book you."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceListingCard
              key={service.id}
              service={service}
              accessToken={accessToken}
              onDeleteRequest={setServiceToDelete}
            />
          ))}
        </div>
      </NoResultFoundWrapper>

      <DeleteServiceConfirmModal
        service={serviceToDelete}
        accessToken={accessToken}
        onOpenChange={(open) => !open && setServiceToDelete(null)}
      />
    </section>
  );
}
