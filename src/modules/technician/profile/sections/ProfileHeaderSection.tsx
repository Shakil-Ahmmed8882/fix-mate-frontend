import { MapPin, Briefcase } from "lucide-react";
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
    <section className="flex flex-col items-center gap-3 py-7 text-center sm:py-9">
        <BaseAvatar
          src={technician.profile?.profilePhoto ?? undefined}
          name={technician.name}
          size="xl"
          fallbackTone="primary"
          className="size-24 text-3xl ring-4 ring-card shadow-card sm:size-24"
        />

      <div className="flex min-w-0 flex-col items-center gap-2">
        <Heading as="h1" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {technician.name}
        </Heading>
        <Badge tone={isAvailable ? "success" : "neutral"} size="sm" withDot>
          {isAvailable ? "Available for new jobs" : "Not accepting new jobs"}
        </Badge>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-sm text-muted-foreground">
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
    </section>
  );
}
