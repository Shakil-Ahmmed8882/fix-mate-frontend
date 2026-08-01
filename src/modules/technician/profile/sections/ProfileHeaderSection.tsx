import { MapPin, Briefcase, CircleCheck } from "lucide-react";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { Heading } from "@/design-system/typography/Heading";
import { ShowIf } from "@/design-system/guard/ShowIf";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

interface ProfileHeaderSectionProps {
  technician: TechnicianDetail;
}

export function ProfileHeaderSection({ technician }: ProfileHeaderSectionProps) {
  const experienceYears = technician.technicianProfile?.experienceYears ?? 0;
  const isAvailable = technician.technicianProfile?.isAvailable ?? false;
  const address = technician.profile?.address;

  return (
    <section className="overflow-hidden rounded-card border border-border bg-card shadow-card">
      <div className="ticket-notch flex items-center justify-between border-b border-dashed border-border px-6 py-3">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Technician Profile
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {technician.servicesOffered[0]?.title ? "Service provider" : "Technician"}
        </span>
      </div>

      <div className="flex flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
        <BaseAvatar
          src={technician.profile?.profilePhoto ?? undefined}
          name={technician.name}
          size="xl"
          fallbackTone="primary"
          className="size-20 text-2xl sm:size-24 sm:text-3xl"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Heading as="h1" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {technician.name}
            </Heading>
            <ShowIf condition={technician.activeStatus === "ACTIVE"}>
              <Badge tone="info" size="sm">
                <CircleCheck className="size-3.5" aria-hidden="true" />
                Active
              </Badge>
            </ShowIf>
            <ShowIf condition={isAvailable}>
              <Badge tone="success" size="sm">
                Available for new jobs
              </Badge>
            </ShowIf>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="size-4" aria-hidden="true" />
              {experienceYears} {experienceYears === 1 ? "year" : "years"} experience
            </span>

            <ShowIf condition={Boolean(address)}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden="true" />
                {address}
              </span>
            </ShowIf>
          </div>
        </div>
      </div>
    </section>
  );
}
