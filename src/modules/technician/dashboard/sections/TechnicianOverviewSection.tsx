"use client";

import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useTechnicianBookingAnalyticsQuery } from "@/modules/booking/technician/services/queries/technician-booking.service.hooks";
import { OverviewStatsSection } from "./OverviewStatsSection";
import { IncomingBookingsSection } from "./IncomingBookingsSection";
import { WelcomeBanner } from "@/design-system/dashboard/WelcomeBanner";
import { getPendingRequestsCount } from "../util/getOverviewAnalytics";
import { useOwnTechnicianProfileQuery } from "../services/queries/technician-dashboard.service.hooks";
import { AvailabilityToggle } from "../components/AvailabilityToggle";
import { useToast } from "@/design-system/feedback/toast/ToastProvider";

export function TechnicianOverviewSection({ name, technicianId }: { name?: string; technicianId: string | null }) {
  const profileQuery = useOwnTechnicianProfileQuery(technicianId);
  const analyticsQuery = useTechnicianBookingAnalyticsQuery();
  const { notify } = useToast();
  const bookings = analyticsQuery.data?.data ?? [];
  const pendingRequests = getPendingRequestsCount(bookings);
  const pendingDescription = pendingRequests === 0
    ? "No requests are waiting for your answer."
    : `${pendingRequests.toLocaleString()} request${pendingRequests === 1 ? " is" : "s are"} waiting for your answer.`;

  const isLoading = analyticsQuery.isPending || Boolean(technicianId && profileQuery.isPending);
  const error = analyticsQuery.error ?? profileQuery.error;

  return (
    <SectionErrorBoundary sectionName="Overview">
      <CustomSuspense isLoading={isLoading} fallback={<BaseSkeleton className="h-72 w-full" />}>
        {error ? (
          <NoResultFoundWrapper
            data={[]}
            title="Couldn't load the overview"
            message={error.message}
            onRetry={() => { void analyticsQuery.refetch(); if (technicianId) void profileQuery.refetch(); }}
          >
            {null}
          </NoResultFoundWrapper>
        ) : (
          <div className="flex flex-col gap-6">
            <DashboardPageHeader title="Overview" action={profileQuery.data?.technicianProfile && (
              <AvailabilityToggle
                variant="inline"
                isAvailable={profileQuery.data.technicianProfile.isAvailable}
                onError={(message) => notify({ tone: "danger", title: "Couldn't update availability", description: message })}
              />
            )} />
            <WelcomeBanner
              title={name ? `Welcome, ${name}` : "Welcome"}
              description={pendingDescription}
              actionLabel={pendingRequests === 1 ? "Review request" : pendingRequests > 1 ? "Review requests" : "View bookings"}
              actionHref="/dashboard/technician/bookings"
            />
            <OverviewStatsSection bookings={bookings} />
            <IncomingBookingsSection />
          </div>
        )}
      </CustomSuspense>
    </SectionErrorBoundary>
  );
}
