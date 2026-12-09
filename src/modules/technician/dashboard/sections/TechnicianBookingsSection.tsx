"use client";

import { CalendarX, ChevronDown } from "lucide-react";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { DashboardStatusPill } from "@/design-system/dashboard/DashboardStatusPill";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { Dropdown } from "@/design-system/dropdown/Dropdown";
import type { BookingStatus, TechnicianBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { useTechnicianBookingListQuery } from "@/modules/booking/technician/services/queries/technician-booking.service.hooks";
import { BookingTable } from "../components/BookingTable";
import { BookingStatusAction } from "../components/BookingStatusAction";

const PAGE_SIZE = 10;
const BOARD_LIMIT = 200;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const BOARD_STATUSES: BookingStatus[] = ["PAID", "ACCEPTED", "COMPLETED", "REQUESTED", "IN_PROGRESS", "DECLINED", "CANCELLED"];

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
  status: BookingStatus | "ALL";
  onStatusChange: (status: BookingStatus | "ALL") => void;
  page: number;
  onPageChange: (page: number) => void;
}

export function TechnicianBookingsSection({ status, onStatusChange, page, onPageChange }: TechnicianBookingsSectionProps) {
  const boardQuery = useTechnicianBookingListQuery({ page: 1, limit: BOARD_LIMIT });
  const listQuery = useTechnicianBookingListQuery({ page, limit: PAGE_SIZE, status });
  const boardBookings = boardQuery.data?.data ?? [];
  const listBookings = listQuery.data?.data ?? [];
  const totalPages = listQuery.data?.meta.totalPage ?? 1;
  const error = boardQuery.error ?? listQuery.error;

  return (
    <SectionErrorBoundary sectionName="Bookings">
      <div className="flex flex-col gap-5">
        <DashboardPageHeader
          title="Incoming bookings"
          subtitle="Requests and jobs assigned to you"
          action={(
            <div className="lg:hidden">
              <Dropdown
                options={STATUS_OPTIONS}
                value={status}
                onChange={(value) => { onStatusChange(value); onPageChange(1); }}
                trigger={(
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-foreground">
                    {STATUS_OPTIONS.find((option) => option.value === status)?.label}
                    <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  </span>
                )}
              />
            </div>
          )}
        />

        <CustomSuspense
          isLoading={boardQuery.isPending || listQuery.isPending}
          fallback={<BaseSkeleton className="h-[520px] w-full rounded-card" />}
        >
          {error ? (
            <NoResultFoundWrapper data={[]} title="Couldn't load bookings" message={error.message} onRetry={() => { void boardQuery.refetch(); void listQuery.refetch(); }}>
              {null}
            </NoResultFoundWrapper>
          ) : (
            <>
              <div className="hidden overflow-x-auto pb-2 lg:block">
                <div className="grid min-w-[1540px] grid-cols-7 gap-3">
                  {BOARD_STATUSES.map((boardStatus) => {
                    const config = getBookingStatusConfig(boardStatus);
                    const group = boardBookings.filter((booking) => booking.status === boardStatus);
                    return <StatusColumn key={boardStatus} status={boardStatus} label={config.label} tone={config.tone} bookings={group} />;
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-5 lg:hidden">
                <NoResultFoundWrapper
                  data={listBookings}
                  icon={<CalendarX className="size-9" aria-hidden="true" />}
                  title="No booking requests yet"
                  message="New customer requests will show up here for you to accept or decline."
                >
                  <div className="flex flex-col gap-6">
                    <BookingTable bookings={listBookings} showAmount />
                    <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
                  </div>
                </NoResultFoundWrapper>
              </div>
            </>
          )}
        </CustomSuspense>
      </div>
    </SectionErrorBoundary>
  );
}

function StatusColumn({
  status,
  label,
  tone,
  bookings,
}: {
  status: BookingStatus;
  label: string;
  tone: ReturnType<typeof getBookingStatusConfig>["tone"];
  bookings: TechnicianBookingListItem[];
}) {
  return (
    <section className="min-h-[520px] rounded-card border border-border bg-sidebar p-3">
      <header className="flex items-center justify-between gap-2 px-1 pb-3">
        <DashboardStatusPill label={label} tone={tone} />
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{bookings.length}</span>
      </header>
      <div className="flex flex-col gap-2.5">
        {bookings.length === 0 ? (
          <p className="rounded-md border border-dashed border-border px-3 py-5 text-center text-xs text-muted-foreground">No bookings in this status.</p>
        ) : bookings.map((booking) => (
          <article key={booking.id} className="rounded-md border border-border bg-card p-4 shadow-card">
            <div className="font-medium text-card-foreground">{booking.service?.title ?? "—"}</div>
            <div className="mt-1 text-xs text-muted-foreground">{booking.customer?.name ?? "—"}</div>
            <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{DATE_FORMAT.format(new Date(booking.scheduledAt))}</div>
            <div className="mt-3 border-t border-border pt-3">
              <BookingStatusAction bookingId={booking.id} status={status} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
