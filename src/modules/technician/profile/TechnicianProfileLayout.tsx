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
import { RequestBookingModal } from "@/modules/booking/request/RequestBookingModal";
import { useTechnicianDetailQuery } from "./services/queries/technician.service.hooks";

interface TechnicianProfileLayoutProps {
  technicianId: string;
  isAuthenticated: boolean;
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

export function TechnicianProfileLayout({ technicianId, isAuthenticated }: TechnicianProfileLayoutProps) {
  const query = useTechnicianDetailQuery(technicianId);

  return (
    <div className="relative -mt-24 overflow-hidden bg-background pt-24">
      <div aria-hidden="true" className="hero-mesh pointer-events-none absolute inset-x-0 top-0 h-[560px]" />
      <div className="relative mx-auto flex max-w-360 flex-col gap-8 px-4 pb-12 pt-8 sm:px-6 lg:px-16">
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
            <RequestBookingModal technician={query.data} isAuthenticated={isAuthenticated}>
              <ProfileHeaderSection technician={query.data} />

              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
                <div className="flex min-w-0 flex-col gap-5">
                  <ServicesOfferedSection technician={query.data} isAuthenticated={isAuthenticated} />
                  <AboutSection technician={query.data} />
                </div>

                <div className="flex flex-col gap-4">
                  <BookingPanelSection technician={query.data} />
                  <ReviewsSection technician={query.data} />
                </div>
              </div>
            </RequestBookingModal>
          ) : null}
        </CustomSuspense>
      </SectionErrorBoundary>
      </div>
    </div>
  );
}
