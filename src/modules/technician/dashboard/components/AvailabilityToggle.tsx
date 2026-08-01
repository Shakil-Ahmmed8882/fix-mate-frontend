"use client";

import { Switch } from "@/components/ui/switch";
import { useUpdateTechnicianProfileMutation } from "../services/mutations/technician-dashboard.service.hooks";

interface AvailabilityToggleProps {
  isAvailable: boolean;
  accessToken: string;
  onError: (message: string) => void;
}

export function AvailabilityToggle({ isAvailable, accessToken, onError }: AvailabilityToggleProps) {
  const mutation = useUpdateTechnicianProfileMutation();

  function handleToggle(checked: boolean) {
    mutation.mutate(
      { payload: { isAvailable: checked }, accessToken },
      { onError: (error) => onError(error.message) },
    );
  }

  return (
    <section className="flex items-center justify-between gap-4 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
      <div>
        <h3 className="font-display text-base font-semibold tracking-tight text-card-foreground">
          Available for new jobs
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Turn this off if you&apos;re not taking new bookings right now.
        </p>
      </div>

      <Switch
        checked={isAvailable}
        onCheckedChange={handleToggle}
        disabled={mutation.isPending}
        aria-label="Available for new jobs"
      />
    </section>
  );
}
