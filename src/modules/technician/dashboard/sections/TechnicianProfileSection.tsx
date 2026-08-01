"use client";

import { Mail, MapPin, Phone, Star } from "lucide-react";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { useToast } from "@/design-system/feedback/toast/ToastProvider";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";
import { ProfileEditModal } from "../components/ProfileEditModal";
import { AvailabilityToggle } from "../components/AvailabilityToggle";

interface TechnicianProfileSectionProps {
  technician: TechnicianDetail;
  accessToken: string;
}

function averageRating(reviews: TechnicianDetail["reviewsReceived"]) {
  if (reviews.length === 0) return null;
  return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
}

export function TechnicianProfileSection({ technician, accessToken }: TechnicianProfileSectionProps) {
  const { notify } = useToast();
  const rating = averageRating(technician.reviewsReceived);
  const skills = technician.technicianProfile?.skills ?? [];

  return (
    <div className="flex flex-col gap-6">
      <section className="overflow-hidden rounded-card border border-border bg-card shadow-card">
        <div className="ticket-notch flex items-center justify-between border-b border-dashed border-border px-6 py-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Docket — Technician Profile
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {technician.servicesOffered.length} listings
          </span>
        </div>

        <div className="flex flex-col gap-6 px-6 py-6 sm:flex-row sm:items-start sm:px-8 sm:py-8">
          <BaseAvatar name={technician.name} src={technician.profile?.profilePhoto} size="xl" />

          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-card-foreground">
                {technician.name}
              </h2>
              <Badge tone={technician.activeStatus === "ACTIVE" ? "success" : "danger"} size="sm">
                {technician.activeStatus === "ACTIVE" ? "Active" : "Blocked"}
              </Badge>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {technician.profile?.bio || "You haven't added a bio yet."}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="size-3.5" aria-hidden="true" />
                {technician.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="size-3.5" aria-hidden="true" />
                {technician.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {technician.profile?.address || "No address on file"}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-card-foreground">
                <Star className="size-3.5 fill-warning text-warning" aria-hidden="true" />
                {rating ? `${rating.toFixed(1)} rating · ` : "No ratings yet · "}
                {technician.technicianProfile?.experienceYears ?? 0} yrs experience
              </span>
            </div>
          </div>

          <ProfileEditModal technician={technician} accessToken={accessToken} />
        </div>
      </section>

      <AvailabilityToggle
        isAvailable={technician.technicianProfile?.isAvailable ?? false}
        accessToken={accessToken}
        onError={(message) => notify({ tone: "danger", title: "Couldn't update availability", description: message })}
      />

      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
          Skills & specialties
        </h3>

        <div className="flex flex-wrap gap-2">
          {skills.length > 0 ? (
            skills.map((skill) => (
              <Badge key={skill} tone="neutral" size="md" shape="rounded">
                {skill}
              </Badge>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No skills added yet — edit your profile to list your specialties.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
