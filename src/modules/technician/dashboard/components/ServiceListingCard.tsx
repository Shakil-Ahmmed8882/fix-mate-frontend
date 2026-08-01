"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { BaseButton } from "@/design-system/button/BaseButton";
import type { Service } from "@/modules/service/shared/types/service.types";
import { ServiceFormModal } from "./ServiceFormModal";

const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

interface ServiceListingCardProps {
  service: Service;
  accessToken: string;
  onDeleteRequest: (service: Service) => void;
}

export function ServiceListingCard({ service, accessToken, onDeleteRequest }: ServiceListingCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {service.category.name}
          </span>
          <h3 className="font-display text-base font-semibold tracking-tight text-card-foreground">
            {service.title}
          </h3>
        </div>
        <Badge tone={service.isActive ? "success" : "neutral"} size="sm">
          {service.isActive ? "Active" : "Paused"}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground">{service.description}</p>

      <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-4">
        <span className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          {CURRENCY_FORMAT.format(Number(service.price))}
        </span>

        <div className="flex items-center gap-2">
          <ServiceFormModal
            service={service}
            accessToken={accessToken}
            trigger={(open) => (
              <BaseButton size="sm" intent="outline" onClick={open}>
                <Pencil className="size-3.5" aria-hidden="true" />
                Edit
              </BaseButton>
            )}
          />
          <BaseButton
            size="icon"
            intent="ghost"
            aria-label={`Delete ${service.title}`}
            onClick={() => onDeleteRequest(service)}
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </BaseButton>
        </div>
      </div>
    </div>
  );
}
