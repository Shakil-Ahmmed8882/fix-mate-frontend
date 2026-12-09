"use client";

import Link from "next/link";
import { ArrowRight, CalendarX } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/BaseButton";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import type { BookingStatus, CustomerBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { useCustomerBookingListQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { cn } from "@/lib/utils";
import { WelcomeBanner } from "@/design-system/dashboard/WelcomeBanner";

const PREVIEW_SIZE = 5;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const PRIMARY_STATUSES: BookingStatus[] = ["REQUESTED", "ACCEPTED", "PAID"];
const OPTIONAL_ACTIVE_STATUS: BookingStatus = "IN_PROGRESS";
const OPTIONAL_FINAL_STATUSES: BookingStatus[] = ["CANCELLED", "DECLINED"];

function getStatusIndicatorClass(status: BookingStatus) {
  if (status === "REQUESTED") return "bg-warning";
  if (status === "COMPLETED") return "bg-muted-foreground";
  if (status === "IN_PROGRESS") return "bg-success";
  if (status === "CANCELLED" || status === "DECLINED") return "bg-danger";
  return "bg-info";
}

function BookingCard({ booking }: { booking: CustomerBookingListItem }) {
  return (
    <li className="rounded-[12px] border border-border bg-card p-4">
      <Link
        href={`/dashboard/customer/bookings/${booking.id}`}
        className="font-display text-base font-semibold leading-5 text-card-foreground hover:underline"
      >
        {booking.service?.title ?? "—"}
      </Link>
      <p className="mt-1 text-[13px] leading-5 text-muted-foreground">
        {booking.technician?.name ?? "—"}
      </p>
      <p className="mt-[14px] font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {DATE_FORMAT.format(new Date(booking.scheduledAt))}
      </p>
    </li>
  );
}

function BookingBoardSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4" aria-hidden="true">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="min-h-[600px] rounded-card border border-border bg-sidebar p-3">
          <div className="flex items-center gap-2 px-1.5 pb-3 pt-1.5">
            <BaseSkeleton className="size-2 rounded-full" />
            <BaseSkeleton className="h-4 w-20" />
            <BaseSkeleton className="ml-auto h-4 w-4" />
          </div>
          <div className="rounded-card border border-border bg-card p-4">
            <BaseSkeleton className="h-4 w-3/4" />
            <BaseSkeleton className="mt-2 h-3 w-1/2" />
            <BaseSkeleton className="mt-4 h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CustomerOverviewSection({ name }: { name?: string }) {
  const query = useCustomerBookingListQuery({ page: 1, limit: PREVIEW_SIZE });
  const bookings = query.data?.data ?? [];
  const total = query.data?.meta.total ?? 0;
  const nextBooking = bookings
    .filter((booking) =>
      ["REQUESTED", "ACCEPTED", "PAID", "IN_PROGRESS"].includes(booking.status),
    )
    .sort((first, second) => new Date(first.scheduledAt).getTime() - new Date(second.scheduledAt).getTime())[0];
  const nextBookingDate = nextBooking ? DATE_FORMAT.format(new Date(nextBooking.scheduledAt)) : null;
  const welcomeDescription = nextBookingDate
    ? `Next job${nextBooking.service?.title ? ` · ${nextBooking.service.title}` : ""} · ${nextBookingDate}`
    : total > 0
      ? `${total.toLocaleString()} booking${total === 1 ? "" : "s"} on your record.`
      : "Your next job will appear here after you book a service.";
  const statuses: BookingStatus[] = [
    ...PRIMARY_STATUSES,
    ...(bookings.some((booking) => booking.status === OPTIONAL_ACTIVE_STATUS)
      ? [OPTIONAL_ACTIVE_STATUS]
      : []),
    "COMPLETED",
    ...OPTIONAL_FINAL_STATUSES.filter((status) =>
      bookings.some((booking) => booking.status === status),
    ),
  ];

  return (
    <SectionErrorBoundary sectionName="Overview">
      <section>
        <WelcomeBanner
          title={name ? `Welcome, ${name}` : "Welcome"}
          description={welcomeDescription}
          actionLabel={nextBooking ? "View next booking" : "Book a service"}
          actionHref={nextBooking ? `/dashboard/customer/bookings/${nextBooking.id}` : "/services"}
        />
        <div className="mb-[22px] flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-[22px] leading-7 font-bold tracking-tight text-foreground">
              Your bookings
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Showing {bookings.length} of {total} bookings.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/customer/bookings"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all
            </Link>
            <Link
              href="/services"
              className={cn(baseButtonVariants({ size: "md" }), "h-11 rounded-lg px-4 text-sm font-semibold")}
            >
              Book a service
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <CustomSuspense isLoading={query.isPending} fallback={<BookingBoardSkeleton />}>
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
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                {statuses.map((status) => {
                  const statusConfig = getBookingStatusConfig(status);
                  const statusBookings = bookings.filter((booking) => booking.status === status);

                  return (
                    <section
                      key={status}
                      aria-labelledby={`status-${status.toLowerCase()}-title`}
                      className="min-h-[600px] rounded-card border border-border bg-sidebar p-3"
                    >
                      <h3
                        id={`status-${status.toLowerCase()}-title`}
                        className="flex items-center gap-2 px-1.5 pb-[14px] pt-1.5 text-sm font-semibold text-sidebar-foreground"
                      >
                        <span
                          className={cn("size-2 rounded-full", getStatusIndicatorClass(status))}
                          aria-hidden="true"
                        />
                        {statusConfig.label}
                        <span className="ml-auto font-normal text-muted-foreground">
                          {statusBookings.length}
                        </span>
                      </h3>
                      <ul className="flex flex-col gap-2.5">
                        {statusBookings.map((booking) => (
                          <BookingCard key={booking.id} booking={booking} />
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}
