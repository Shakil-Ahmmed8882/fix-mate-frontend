"use client";

import { Badge } from "@/design-system/feedback/badge/Badge";
import { useToast } from "@/design-system/feedback/toast/ToastProvider";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";
import { AvailabilityToggle } from "../components/AvailabilityToggle";
import { ProfileEditModal } from "../components/ProfileEditModal";
import { TechnicianPageHeader } from "../components/TechnicianPageHeader";

interface TechnicianProfileSectionProps {
  technician: TechnicianDetail;
}

export function TechnicianProfileSection({ technician }: TechnicianProfileSectionProps) {
  const { notify } = useToast();
  const skills = technician.technicianProfile?.skills ?? [];

  return (
    <div className="flex flex-col gap-5">
      <TechnicianPageHeader
        technician={technician}
        title={technician.name}
        subtitle="How customers see you"
        action={<ProfileEditModal technician={technician} />}
      />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,1fr)]">
        <section className="rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
          <div className="mb-5">
            <h2 className="font-display text-lg font-semibold text-card-foreground">Public profile</h2>
            <p className="mt-1 text-sm text-muted-foreground">Shown on your technician page</p>
          </div>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            <ProfileValue label="Full name" value={technician.name} />
            <ProfileValue label="Email" value={technician.email} />
            <ProfileValue label="Phone" value={technician.phone || "Not provided"} />
            <ProfileValue label="Address" value={technician.profile?.address || "Not provided"} />
            <ProfileValue label="About you" value={technician.profile?.bio || "Not added yet"} fullWidth />
            <ProfileValue label="Years of experience" value={String(technician.technicianProfile?.experienceYears ?? 0)} />
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <dt className="text-xs font-semibold text-muted-foreground">Skills</dt>
              {skills.length > 0 ? (
                <dd className="flex flex-wrap gap-2">
                  {skills.map((skill) => <Badge key={skill} tone="neutral" size="sm" shape="rounded">{skill}</Badge>)}
                </dd>
              ) : <dd className="text-sm text-muted-foreground">No skills added yet</dd>}
            </div>
          </dl>
        </section>

        <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-card-foreground">Availability</h2>
            <p className="mt-1 text-sm text-muted-foreground">Whether new bookings reach you</p>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-card-foreground">Available for new jobs</span>
              <Badge tone={technician.technicianProfile?.isAvailable ? "success" : "neutral"} size="sm">
                {technician.technicianProfile?.isAvailable ? "On" : "Off"}
              </Badge>
            </div>
            <AvailabilityToggle
              variant="inline"
              hideLabel
              isAvailable={technician.technicianProfile?.isAvailable ?? false}
              onError={(message) => notify({ tone: "danger", title: "Couldn't update availability", description: message })}
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
            <span className="text-muted-foreground">Account status</span>
            <Badge tone={technician.activeStatus === "ACTIVE" ? "success" : "danger"} size="sm">
              {technician.activeStatus === "ACTIVE" ? "Active" : "Blocked"}
            </Badge>
          </div>
        </section>
      </div>
    </div>
  );
}

function ProfileValue({ label, value, fullWidth = false }: { label: string; value: string; fullWidth?: boolean }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${fullWidth ? "sm:col-span-2" : ""}`}>
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="break-words text-sm text-card-foreground">{value}</dd>
    </div>
  );
}
