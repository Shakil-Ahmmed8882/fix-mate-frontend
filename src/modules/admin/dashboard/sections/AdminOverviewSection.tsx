"use client";

import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useAdminBookingAnalyticsQuery } from "../services/queries/admin-booking.service.hooks";
import { useAdminUserListQuery } from "../services/queries/admin-user.service.hooks";
import { OverviewStatsSection } from "./OverviewStatsSection";
import { OverviewChartsSection } from "./OverviewChartsSection";
import { RecentBookingsSection } from "./RecentBookingsSection";
import { TopTechniciansSection } from "./TopTechniciansSection";

interface AdminOverviewSectionProps {
  accessToken: string | null;
}

export function AdminOverviewSection({ accessToken }: AdminOverviewSectionProps) {
  const bookingsQuery = useAdminBookingAnalyticsQuery(accessToken);
  const usersQuery = useAdminUserListQuery({ page: 1, limit: 1, accessToken });

  const isLoading = bookingsQuery.isPending || usersQuery.isPending;
  const error = bookingsQuery.error ?? usersQuery.error;

  return (
    <SectionErrorBoundary sectionName="Overview">
      <CustomSuspense isLoading={isLoading} fallback={<BaseSkeleton className="h-96 w-full" />}>
        {error ? (
          <NoResultFoundWrapper
            data={[]}
            title="Couldn't load the overview"
            message={error.message}
            onRetry={() => {
              bookingsQuery.refetch();
              usersQuery.refetch();
            }}
          >
            {null}
          </NoResultFoundWrapper>
        ) : (
          <div className="flex flex-col gap-6">
            <OverviewStatsSection
              bookings={bookingsQuery.data?.data ?? []}
              totalBookings={bookingsQuery.data?.meta.total ?? 0}
              totalUsers={usersQuery.data?.meta.total ?? 0}
            />
            <OverviewChartsSection bookings={bookingsQuery.data?.data ?? []} />

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[3fr_2fr]">
              <RecentBookingsSection bookings={bookingsQuery.data?.data ?? []} />
              <TopTechniciansSection bookings={bookingsQuery.data?.data ?? []} />
            </div>
          </div>
        )}
      </CustomSuspense>
    </SectionErrorBoundary>
  );
}
