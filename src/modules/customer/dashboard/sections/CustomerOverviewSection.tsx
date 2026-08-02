"use client";

import Link from "next/link";
import { CalendarX } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BookingTableSkeleton } from "@/modules/technician/dashboard/components/BookingTableSkeleton";
import { useCustomerBookingListQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";

const PREVIEW_SIZE = 5;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

interface CustomerOverviewSectionProps {
  accessToken: string | null;
}

export function CustomerOverviewSection({ accessToken }: CustomerOverviewSectionProps) {
  const query = useCustomerBookingListQuery({ page: 1, limit: PREVIEW_SIZE, accessToken });
  const bookings = query.data?.data ?? [];
  const total = query.data?.meta.total ?? 0;

  return (
    <SectionErrorBoundary sectionName="Overview">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Docket — Customer Overview
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-card-foreground">
              Your bookings
            </h3>
          </div>
          <Link
            href="/dashboard/customer/bookings"
            className="text-sm font-medium text-primary hover:underline"
          >
            View all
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
              title="Your bookings will show up here"
              message="Once you request a service, track its status — accepted, paid, in progress, completed — right from this page."
            >
              <ul className="flex flex-col divide-y divide-border/60">
                {bookings.map((booking) => {
                  const statusConfig = getBookingStatusConfig(booking.status);
                  return (
                    <li key={booking.id} className="flex items-center justify-between gap-4 py-3">
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <Link
                          href={`/dashboard/customer/bookings/${booking.id}`}
                          className="truncate text-sm font-medium text-card-foreground hover:underline"
                        >
                          {booking.service?.title ?? "—"}
                        </Link>
                        <span className="text-xs text-muted-foreground">
                          {booking.technician?.name ?? "—"} · {DATE_FORMAT.format(new Date(booking.scheduledAt))}
                        </span>
                      </div>
                      <Badge tone={statusConfig.tone} size="sm">
                        {statusConfig.label}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
              {total > PREVIEW_SIZE && (
                <p className="pt-2 text-xs text-muted-foreground">
                  Showing {bookings.length} of {total} bookings.
                </p>
              )}
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}
