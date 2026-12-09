"use client";

import { Switch } from "@/components/ui/switch";
import { useUpdateTechnicianProfileMutation } from "../services/mutations/technician-dashboard.service.hooks";

interface AvailabilityToggleProps {
  isAvailable: boolean;
  onError: (message: string) => void;
  variant?: "card" | "inline";
  hideLabel?: boolean;
}

export function AvailabilityToggle({ isAvailable, onError, variant = "card", hideLabel = false }: AvailabilityToggleProps) {
  const mutation = useUpdateTechnicianProfileMutation();

  function handleToggle(checked: boolean) {
    mutation.mutate(
      { payload: { isAvailable: checked } },
      { onError: (error) => onError(error.message) },
    );
  }

  const control = (
    <>
      {!hideLabel && <div>
        <h3 className="font-display text-base font-semibold tracking-tight text-card-foreground">
          Available for new jobs
        </h3>
        {variant === "card" && <p className="mt-0.5 text-sm text-muted-foreground">Turn this off if you&apos;re not taking new bookings right now.</p>}
      </div>}
      <Switch
        checked={isAvailable}
        onCheckedChange={handleToggle}
        disabled={mutation.isPending}
        aria-label="Available for new jobs"
      />
    </>
  );

  if (variant === "inline") {
    return <div className="flex items-center gap-3">{control}</div>;
  }

  return <section className="flex items-center justify-between gap-4 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">{control}</section>;
}
