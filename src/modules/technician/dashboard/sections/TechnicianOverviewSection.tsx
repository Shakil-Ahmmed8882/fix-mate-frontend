"use client";

import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useTechnicianBookingAnalyticsQuery } from "@/modules/booking/technician/services/queries/technician-booking.service.hooks";
import { OverviewStatsSection } from "./OverviewStatsSection";
import { OverviewChartsSection } from "./OverviewChartsSection";
import { IncomingBookingsSection } from "./IncomingBookingsSection";

interface TechnicianOverviewSectionProps {
  accessToken: string | null;
}

export function TechnicianOverviewSection({ accessToken }: TechnicianOverviewSectionProps) {
  const analyticsQuery = useTechnicianBookingAnalyticsQuery(accessToken);
  const bookings = analyticsQuery.data?.data ?? [];

  return (
    <SectionErrorBoundary sectionName="Overview">
      <CustomSuspense isLoading={analyticsQuery.isPending} fallback={<BaseSkeleton className="h-72 w-full" />}>
        {analyticsQuery.error ? (
          <NoResultFoundWrapper
            data={[]}
            title="Couldn't load the overview"
            message={analyticsQuery.error.message}
            onRetry={() => analyticsQuery.refetch()}
          >
            {null}
          </NoResultFoundWrapper>
        ) : (
          <div className="flex flex-col gap-6">
            <OverviewStatsSection bookings={bookings} />
            <OverviewChartsSection bookings={bookings} />
            <IncomingBookingsSection accessToken={accessToken} />
          </div>
        )}
      </CustomSuspense>
    </SectionErrorBoundary>
  );
}
