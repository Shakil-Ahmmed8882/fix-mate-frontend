"use client";

import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { ProfileHeaderSection } from "./sections/ProfileHeaderSection";
import { AboutSection } from "./sections/AboutSection";
import { ServicesOfferedSection } from "./sections/ServicesOfferedSection";
import { ReviewsSection } from "./sections/ReviewsSection";
import { BookingPanelSection } from "./sections/BookingPanelSection";
import { useTechnicianDetailQuery } from "./services/queries/technician.service.hooks";

interface TechnicianProfileLayoutProps {
  technicianId: string;
  accessToken: string | null;
}

function ProfileSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <BaseSkeleton className="h-40 w-full rounded-card" />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-6">
          <BaseSkeleton className="h-32 w-full rounded-card" />
          <BaseSkeleton className="h-48 w-full rounded-card" />
        </div>
        <BaseSkeleton className="h-64 w-full rounded-card" />
      </div>
    </div>
  );
}

export function TechnicianProfileLayout({ technicianId, accessToken }: TechnicianProfileLayoutProps) {
  const query = useTechnicianDetailQuery(technicianId);

  return (
    <div className="mx-auto flex max-w-360 flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <SectionErrorBoundary sectionName="Technician Profile">
        <CustomSuspense isLoading={query.isPending} fallback={<ProfileSkeleton />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load this profile"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : query.data ? (
            <>
              <ProfileHeaderSection technician={query.data} />

              <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
                <div className="flex flex-col gap-6">
                  <AboutSection technician={query.data} />
                  <ServicesOfferedSection technician={query.data} />
                  <ReviewsSection technician={query.data} />
                </div>

                <BookingPanelSection technician={query.data} accessToken={accessToken} />
              </div>
            </>
          ) : null}
        </CustomSuspense>
      </SectionErrorBoundary>
    </div>
  );
}
