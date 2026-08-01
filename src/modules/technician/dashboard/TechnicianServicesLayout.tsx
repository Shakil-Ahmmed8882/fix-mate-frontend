"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { useOwnServicesQuery } from "./services/queries/technician-dashboard.service.hooks";
import { TECHNICIAN_NAV } from "./technician.navigation";
import { TechnicianServicesSection } from "./sections/TechnicianServicesSection";

interface TechnicianServicesLayoutProps {
  technicianId: string | null;
  accessToken: string | null;
}

function ServicesSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <BaseSkeleton key={index} className="h-44 w-full rounded-card" />
      ))}
    </div>
  );
}

export function TechnicianServicesLayout({ technicianId, accessToken }: TechnicianServicesLayoutProps) {
  const query = useOwnServicesQuery(technicianId, accessToken);
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={TECHNICIAN_NAV}
      role="TECHNICIAN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Service Listings"
      brand={{ label: "FixMate" }}
    >
      <SectionErrorBoundary sectionName="Service Listings">
        <CustomSuspense isLoading={query.isPending} fallback={<ServicesSkeleton />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load your services"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : query.data && accessToken ? (
            <TechnicianServicesSection services={query.data.data} accessToken={accessToken} />
          ) : null}
        </CustomSuspense>
      </SectionErrorBoundary>
    </AppDashboardShell>
  );
}
