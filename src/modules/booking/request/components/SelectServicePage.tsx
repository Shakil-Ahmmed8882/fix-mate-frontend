"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { BaseButton } from "@/design-system/button/BaseButton";
import { useMultipageModalSelector } from "@/design-system/modal/multipage-modal/provider/MultipageModalContext";
import type {
  TechnicianAvailabilitySlot,
  TechnicianOfferedService,
} from "@/modules/technician/shared/types/technician.types";

export interface SelectServicePagePayload {
  services: TechnicianOfferedService[];
  slots: TechnicianAvailabilitySlot[];
  initialServiceId?: string;
}

export function SelectServicePage() {
  const { getPayload, goTo } = useMultipageModalSelector();
  const payload = getPayload("select-service") as SelectServicePagePayload | undefined;
  const [selection, setSelection] = useState<{ payload: SelectServicePagePayload; id: string } | null>(null);

  if (!payload) return null;
  const { services, slots } = payload;
  const selectedServiceId = selection?.payload === payload
    ? selection.id
    : payload.initialServiceId ?? services[0]?.id ?? "";

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
          Choose a service
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick which listing you&apos;d like this technician to do.
        </p>
      </div>

      <RadioGroup
        value={selectedServiceId}
        onValueChange={(id) => setSelection({ payload, id })}
      >
        {services.map((service) => (
          <Label
            key={service.id}
            htmlFor={service.id}
            className="flex cursor-pointer items-start justify-between gap-3 rounded-md border border-border bg-background/40 p-4 has-data-checked:border-primary has-data-checked:bg-primary/5"
          >
            <div className="flex items-start gap-3">
              <RadioGroupItem value={service.id} id={service.id} className="mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-card-foreground">{service.title}</span>
                <span className="text-xs text-muted-foreground">{service.description}</span>
              </div>
            </div>
            <span className="shrink-0 font-mono text-sm font-semibold text-primary">
              ${service.price}
            </span>
          </Label>
        ))}
      </RadioGroup>

      <BaseButton
        fullWidth
        disabled={!selectedServiceId}
        onClick={() => goTo("select-time", { serviceId: selectedServiceId, slots })}
      >
        Continue
      </BaseButton>
    </div>
  );
}
