"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarX } from "lucide-react";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { useTechnicianBookingListQuery } from "@/modules/booking/technician/services/queries/technician-booking.service.hooks";
import { BookingTable } from "../components/BookingTable";
import { BookingTableSkeleton } from "../components/BookingTableSkeleton";

const PREVIEW_SIZE = 5;

export function IncomingBookingsSection() {
  const query = useTechnicianBookingListQuery({ page: 1, limit: PREVIEW_SIZE });
  const bookings = query.data?.data ?? [];

  return (
    <SectionErrorBoundary sectionName="Incoming Bookings">
      <section className="flex flex-col gap-4">
        <DashboardPageHeader
          title="Incoming bookings"
          action={<Link href="/dashboard/technician/bookings" className={baseButtonVariants({ size: "sm", intent: "ghost" })}>View all <ArrowUpRight className="size-3.5" aria-hidden="true" /></Link>}
        />

        <CustomSuspense isLoading={query.isPending} fallback={<BookingTableSkeleton length={PREVIEW_SIZE} />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load bookings"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper
              data={bookings}
              icon={<CalendarX className="size-9" aria-hidden="true" />}
              title="No booking requests yet"
              message="New customer requests will show up here for you to accept or decline."
            >
              <BookingTable bookings={bookings} />
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}
