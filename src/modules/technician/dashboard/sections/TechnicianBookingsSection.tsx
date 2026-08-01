"use client";

import { CalendarX, ChevronDown } from "lucide-react";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { Dropdown } from "@/design-system/dropdown/Dropdown";
import type { BookingStatus } from "@/modules/booking/shared/types/booking.types";
import { useTechnicianBookingListQuery } from "@/modules/booking/technician/services/queries/technician-booking.service.hooks";
import { BookingTable } from "../components/BookingTable";
import { BookingTableSkeleton } from "../components/BookingTableSkeleton";

const PAGE_SIZE = 10;

const STATUS_OPTIONS: { label: string; value: BookingStatus | "ALL" }[] = [
  { label: "All statuses", value: "ALL" },
  { label: "Requested", value: "REQUESTED" },
  { label: "Accepted", value: "ACCEPTED" },
  { label: "Paid", value: "PAID" },
  { label: "In progress", value: "IN_PROGRESS" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Declined", value: "DECLINED" },
  { label: "Cancelled", value: "CANCELLED" },
];

interface TechnicianBookingsSectionProps {
  accessToken: string | null;
  status: BookingStatus | "ALL";
  onStatusChange: (status: BookingStatus | "ALL") => void;
  page: number;
  onPageChange: (page: number) => void;
}

export function TechnicianBookingsSection({
  accessToken,
  status,
  onStatusChange,
  page,
  onPageChange,
}: TechnicianBookingsSectionProps) {
  const query = useTechnicianBookingListQuery({ page, limit: PAGE_SIZE, status, accessToken });

  const bookings = query.data?.data ?? [];
  const totalPages = query.data?.meta.totalPage ?? 1;

  return (
    <SectionErrorBoundary sectionName="Bookings">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            All bookings
          </h3>
          <Dropdown
            options={STATUS_OPTIONS}
            value={status}
            onChange={(value) => {
              onStatusChange(value);
              onPageChange(1);
            }}
            trigger={
              <span className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground">
                {STATUS_OPTIONS.find((option) => option.value === status)?.label}
                <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </span>
            }
          />
        </div>

        <CustomSuspense isLoading={query.isPending} fallback={<BookingTableSkeleton length={PAGE_SIZE} />}>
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
              <div className="flex flex-col gap-6">
                <BookingTable bookings={bookings} accessToken={accessToken!} showAmount />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}
