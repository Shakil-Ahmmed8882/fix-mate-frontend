"use client";

import { ShowIf } from "@/design-system/guard/ShowIf";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useAdminBookingAnalyticsQuery } from "../services/queries/admin-booking.service.hooks";
import { useAdminUserListQuery } from "../services/queries/admin-user.service.hooks";
import { OverviewStatsSection } from "./OverviewStatsSection";
import { OverviewChartsSection } from "./OverviewChartsSection";
import { RecentBookingsSection } from "./RecentBookingsSection";

export function AdminOverviewSection() {
  const bookingsQuery = useAdminBookingAnalyticsQuery();
  const usersQuery = useAdminUserListQuery({ page: 1, limit: 1 });
  const bookings = bookingsQuery.data?.data ?? [];
  const totalBookings = bookingsQuery.data?.meta.total ?? 0;
  const totalUsers = usersQuery.data?.meta.total ?? 0;
  const isLoading = bookingsQuery.isPending || usersQuery.isPending;
  const error = bookingsQuery.error ?? usersQuery.error;

  return (
    <SectionErrorBoundary sectionName="Overview">
      <CustomSuspense isLoading={isLoading} fallback={<BaseSkeleton className="h-96 w-full" />}>
        <ShowIf condition={Boolean(error)}>
          <NoResultFoundWrapper
            data={[]}
            title="Couldn't load the overview"
            message={error?.message}
            onRetry={() => {
              bookingsQuery.refetch();
              usersQuery.refetch();
            }}
          >
            {null}
          </NoResultFoundWrapper>
        </ShowIf>

        <ShowIf condition={!error}>
          <div className="flex flex-col gap-4">
            <OverviewStatsSection
              bookings={bookings}
              totalBookings={totalBookings}
              totalUsers={totalUsers}
            />
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              <OverviewChartsSection bookings={bookings} />
              <RecentBookingsSection bookings={bookings} />
            </div>
          </div>
        </ShowIf>
      </CustomSuspense>
    </SectionErrorBoundary>
  );
}
