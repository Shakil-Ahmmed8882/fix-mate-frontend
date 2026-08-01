"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useOwnTechnicianProfileQuery } from "./services/queries/technician-dashboard.service.hooks";
import { TECHNICIAN_NAV } from "./technician.navigation";
import { TechnicianAvailabilitySection } from "./sections/TechnicianAvailabilitySection";

interface TechnicianAvailabilityLayoutProps {
  technicianId: string | null;
  accessToken: string | null;
}

function AvailabilitySkeleton() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <BaseSkeleton key={index} className="h-20 w-full rounded-lg" />
      ))}
    </div>
  );
}

export function TechnicianAvailabilityLayout({
  technicianId,
  accessToken,
}: TechnicianAvailabilityLayoutProps) {
  const query = useOwnTechnicianProfileQuery(technicianId);

  return (
    <AppDashboardShell
      nav={TECHNICIAN_NAV}
      role="TECHNICIAN"
      user={{ name: query.data?.name ?? "", email: query.data?.email ?? "" }}
      title="Availability"
      brand={{ label: "FixMate" }}
    >
      <SectionErrorBoundary sectionName="Availability">
        <CustomSuspense isLoading={query.isPending} fallback={<AvailabilitySkeleton />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load your availability"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : query.data && accessToken ? (
            <TechnicianAvailabilitySection
              slots={query.data.technicianProfile?.availabilitySlots ?? []}
              accessToken={accessToken}
            />
          ) : null}
        </CustomSuspense>
      </SectionErrorBoundary>
    </AppDashboardShell>
  );
}
