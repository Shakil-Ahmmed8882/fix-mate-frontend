"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarX } from "lucide-react";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { useTechnicianBookingListQuery } from "@/modules/booking/technician/services/queries/technician-booking.service.hooks";
import { BookingTable } from "../components/BookingTable";
import { BookingTableSkeleton } from "../components/BookingTableSkeleton";

const PREVIEW_SIZE = 5;

interface IncomingBookingsSectionProps {
  accessToken: string | null;
}

export function IncomingBookingsSection({ accessToken }: IncomingBookingsSectionProps) {
  const query = useTechnicianBookingListQuery({ page: 1, limit: PREVIEW_SIZE, accessToken });
  const bookings = query.data?.data ?? [];

  return (
    <SectionErrorBoundary sectionName="Incoming Bookings">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            Incoming bookings
          </h3>
          <Link
            href="/dashboard/technician/bookings"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            View all
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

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
              <BookingTable bookings={bookings} accessToken={accessToken!} />
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}
