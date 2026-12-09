"use client";

import { useState } from "react";
import { Layers3, Pencil, Tags, Trash2, Trophy, Wrench } from "lucide-react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { DashboardDataTable } from "@/design-system/dashboard/DashboardDataTable";
import { DashboardKpiStrip } from "@/design-system/dashboard/DashboardKpiStrip";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { DashboardStatusPill } from "@/design-system/dashboard/DashboardStatusPill";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import type { Service } from "@/modules/service/shared/types/service.types";
import { DeleteServiceConfirmModal } from "../components/DeleteServiceConfirmModal";
import { ServiceFormModal } from "../components/ServiceFormModal";
import { ServiceListingCard } from "../components/ServiceListingCard";

interface TechnicianServicesSectionProps {
  services: Service[];
}

const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

export function TechnicianServicesSection({ services }: TechnicianServicesSectionProps) {
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);
  const categoryCount = new Set(services.map((service) => service.category.id)).size;
  const highestPrice = services.reduce((highest, service) => Math.max(highest, Number(service.price)), 0);

  return (
    <div className="flex flex-col gap-5">
      <DashboardPageHeader
        title="Service Listings"
        subtitle="What customers can book from you"
        action={<ServiceFormModal />}
      />

      <DashboardKpiStrip items={[
        { label: "Listings", value: services.length.toLocaleString(), icon: <Layers3 className="size-4" aria-hidden="true" /> },
        { label: "Categories", value: categoryCount.toLocaleString(), icon: <Tags className="size-4" aria-hidden="true" /> },
        { label: "Highest price", value: CURRENCY_FORMAT.format(highestPrice), icon: <Trophy className="size-4" aria-hidden="true" /> },
      ]} />

      <NoResultFoundWrapper
        data={services}
        icon={<Wrench className="size-9" aria-hidden="true" />}
        title="No services listed yet"
        message="Add your first service listing so customers can find and book you."
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {services.map((service) => (
              <ServiceListingCard key={service.id} service={service} onDeleteRequest={setServiceToDelete} />
            ))}
          </div>

          <div className="hidden md:block">
            <DashboardDataTable>
              <table className="w-full min-w-[880px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    <th className="px-5 py-3 font-medium">Service</th>
                    <th className="px-5 py-3 font-medium">Category</th>
                    <th className="px-5 py-3 text-right font-medium">Price</th>
                    <th className="px-5 py-3 font-medium">Description</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service.id} className="border-b border-border/70 transition-colors last:border-0 hover:bg-muted/30">
                      <td className="px-5 py-3 font-semibold text-card-foreground">{service.title}</td>
                      <td className="px-5 py-3 text-muted-foreground">{service.category.name}</td>
                      <td className="px-5 py-3 text-right font-medium tabular-nums text-card-foreground">{CURRENCY_FORMAT.format(Number(service.price))}</td>
                      <td className="max-w-[260px] px-5 py-3 text-muted-foreground"><span className="line-clamp-2">{service.description}</span></td>
                      <td className="px-5 py-3"><DashboardStatusPill label={service.isActive ? "Active" : "Paused"} tone={service.isActive ? "success" : "neutral"} /></td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <ServiceFormModal
                            service={service}
                            trigger={(open) => <BaseButton size="sm" intent="outline" onClick={open}><Pencil className="size-3.5" aria-hidden="true" />Edit</BaseButton>}
                          />
                          <BaseButton size="sm" intent="ghost" onClick={() => setServiceToDelete(service)}>
                            <Trash2 className="size-3.5" aria-hidden="true" />Remove
                          </BaseButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </DashboardDataTable>
          </div>
        </div>
      </NoResultFoundWrapper>

      <DeleteServiceConfirmModal
        service={serviceToDelete}
        onOpenChange={(open) => !open && setServiceToDelete(null)}
      />
    </div>
  );
}
