"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useOwnTechnicianProfileQuery } from "./services/queries/technician-dashboard.service.hooks";
import { TECHNICIAN_NAV } from "./technician.navigation";
import { TechnicianProfileSection } from "./sections/TechnicianProfileSection";

interface TechnicianProfileLayoutProps {
  technicianId: string | null;
  accessToken: string | null;
}

function ProfileSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <BaseSkeleton className="h-40 w-full rounded-card" />
      <BaseSkeleton className="h-20 w-full rounded-card" />
      <BaseSkeleton className="h-32 w-full rounded-card" />
    </div>
  );
}

export function TechnicianProfileLayout({ technicianId, accessToken }: TechnicianProfileLayoutProps) {
  const query = useOwnTechnicianProfileQuery(technicianId);

  return (
    <AppDashboardShell
      nav={TECHNICIAN_NAV}
      role="TECHNICIAN"
      user={{ name: query.data?.name ?? "", email: query.data?.email ?? "" }}
      title="Profile"
      brand={{ label: "FixMate" }}
    >
      <SectionErrorBoundary sectionName="Technician Profile">
        <CustomSuspense isLoading={query.isPending} fallback={<ProfileSkeleton />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load your profile"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : query.data && accessToken ? (
            <TechnicianProfileSection technician={query.data} accessToken={accessToken} />
          ) : null}
        </CustomSuspense>
      </SectionErrorBoundary>
    </AppDashboardShell>
  );
}
