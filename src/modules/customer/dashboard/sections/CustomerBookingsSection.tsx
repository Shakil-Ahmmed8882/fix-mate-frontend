"use client";

import { useState } from "react";
import Link from "next/link";
import dayjs, { type Dayjs } from "dayjs";
import { CalendarDays, ChevronLeft, ChevronRight, List } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { BaseButton } from "@/design-system/button/BaseButton";
import { ShowIf } from "@/design-system/guard/ShowIf";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { BookingTableSkeleton } from "@/modules/technician/dashboard/components/BookingTableSkeleton";
import { useCustomerBookingListQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";
import type { CustomerBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { CancelBookingConfirmModal } from "../components/CancelBookingConfirmModal";
import { PayNowButton } from "../components/PayNowButton";
import { LeaveReviewModal } from "../components/LeaveReviewModal";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CANCELLABLE_STATUSES = new Set(["REQUESTED", "ACCEPTED", "PAID"]);

type BookingsView = "calendar" | "list";

export function CustomerBookingsSection() {
  const [page, setPage] = useState(1);
  const [view, setView] = useState<BookingsView>("calendar");
  const [calendarMonth, setCalendarMonth] = useState(() => dayjs().startOf("month"));
  const [cancelBookingId, setCancelBookingId] = useState<string | null>(null);
  const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);

  const query = useCustomerBookingListQuery({ page, limit: PAGE_SIZE });
  const bookings = query.data?.data ?? [];
  const totalPages = query.data?.meta.totalPage ?? 1;
  const currentMonth = calendarMonth.format("YYYY-MM");
  const monthBookings = bookings.filter((booking) => dayjs(booking.scheduledAt).format("YYYY-MM") === currentMonth);
  const agendaBookings = [...monthBookings].sort(
    (first, second) => dayjs(first.scheduledAt).valueOf() - dayjs(second.scheduledAt).valueOf(),
  );

  return (
    <SectionErrorBoundary sectionName="Bookings">
      <CustomSuspense isLoading={query.isPending} fallback={<BookingTableSkeleton length={PAGE_SIZE} />}>
        <ShowIf condition={Boolean(query.error)}>
          <NoResultFoundWrapper
            data={[]}
            title="Couldn't load bookings"
            message={query.error?.message}
            onRetry={() => query.refetch()}
          >
            {null}
          </NoResultFoundWrapper>
        </ShowIf>

        <ShowIf condition={!query.error}>
          <NoResultFoundWrapper
            data={bookings}
            icon={<CalendarDays className="size-[30px]" aria-hidden="true" />}
            title="No bookings yet"
            message="Browse services and request your first booking to see it tracked here."
            action={(
              <Link href="/services" className="inline-flex items-center rounded-lg bg-primary px-4 py-[9px] text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                Browse services
              </Link>
            )}
          >
            <ShowIf condition={view === "calendar"}>
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
                <CalendarPanel
                  month={calendarMonth}
                  bookings={bookings}
                  onMonthChange={setCalendarMonth}
                />
                <AgendaPanel bookings={agendaBookings} onShowList={() => setView("list")} />
              </div>
            </ShowIf>

            <ShowIf condition={view === "list"}>
              <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[22px] leading-7 font-bold tracking-tight text-foreground">
                      Your bookings
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">{query.data?.meta.total ?? 0} total</p>
                  </div>
                  <BaseButton
                    type="button"
                    size="sm"
                    intent="outline"
                    onClick={() => setView("calendar")}
                    className="gap-2"
                  >
                    <CalendarDays className="size-4" aria-hidden="true" />
                    Calendar
                  </BaseButton>
                </div>
                <CustomerBookingsTable
                  bookings={bookings}
                  onCancel={setCancelBookingId}
                  onReview={setReviewBookingId}
                />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
              </section>
            </ShowIf>
          </NoResultFoundWrapper>
        </ShowIf>
      </CustomSuspense>

      <CancelBookingConfirmModal
        bookingId={cancelBookingId ?? ""}
        isOpen={Boolean(cancelBookingId)}
        onOpenChange={(open) => {
          if (!open) setCancelBookingId(null);
        }}
      />
      <LeaveReviewModal
        bookingId={reviewBookingId ?? ""}
        isOpen={Boolean(reviewBookingId)}
        onOpenChange={(open) => {
          if (!open) setReviewBookingId(null);
        }}
      />
    </SectionErrorBoundary>
  );
}

function CalendarPanel({
  month,
  bookings,
  onMonthChange,
}: {
  month: Dayjs;
  bookings: CustomerBookingListItem[];
  onMonthChange: (month: Dayjs) => void;
}) {
  const firstDay = month.startOf("month");
  const offsetFromMonday = (firstDay.day() + 6) % 7;
  const calendarStart = firstDay.subtract(offsetFromMonday, "day");
  const calendarDays = Array.from({ length: 42 }, (_, index) => calendarStart.add(index, "day"));
  const monthKey = month.format("YYYY-MM");

  return (
    <section className="rounded-xl border border-border bg-card p-[22px]">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-bold tracking-tight text-card-foreground">
          {month.format("MMMM YYYY")}
        </h2>
        <div className="flex items-center gap-1 text-primary">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => onMonthChange(month.subtract(1, "month"))}
            className="flex size-8 items-center justify-center rounded-md transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => onMonthChange(month.add(1, "month"))}
            className="flex size-8 items-center justify-center rounded-md transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7">
        {WEEKDAYS.map((weekday) => (
          <div key={weekday} className="pb-2 pl-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {weekday}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {calendarDays.map((date) => {
          const isCurrentMonth = date.format("YYYY-MM") === monthKey;
          const dayBookings = isCurrentMonth
            ? bookings.filter((booking) => dayjs(booking.scheduledAt).format("YYYY-MM-DD") === date.format("YYYY-MM-DD"))
            : [];

          return (
            <div
              key={date.format("YYYY-MM-DD")}
              className={cn(
                "h-24 overflow-hidden border-t border-l border-border px-2 py-1.5 text-xs",
                !isCurrentMonth && "text-transparent",
              )}
            >
              <span aria-hidden={!isCurrentMonth}>{isCurrentMonth ? date.date() : " "}</span>
              {dayBookings.map((booking) => {
                const status = getBookingStatusConfig(booking.status);

                return (
                  <Link
                    key={booking.id}
                    href={`/dashboard/customer/bookings/${booking.id}`}
                    title={booking.service?.title ?? "—"}
                    className={cn(
                      "mt-1 block truncate rounded px-1.5 py-[3px] text-[10px] leading-[14px] font-semibold",
                      statusToneClass(status.tone),
                    )}
                  >
                    {booking.service?.title ?? "—"}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function AgendaPanel({
  bookings,
  onShowList,
}: {
  bookings: CustomerBookingListItem[];
  onShowList: () => void;
}) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-display text-[15px] font-bold text-foreground">Agenda</h2>
        <BaseButton
          type="button"
          size="sm"
          intent="ghost"
          onClick={onShowList}
          aria-label="Show bookings list"
          className="gap-1.5 px-2 text-xs"
        >
          <List className="size-4" aria-hidden="true" />
          List
        </BaseButton>
      </div>

      <ShowIf condition={bookings.length > 0}>
        <ul className="flex flex-col">
          {bookings.map((booking) => {
            const status = getBookingStatusConfig(booking.status);
            const date = dayjs(booking.scheduledAt);

            return (
              <li key={booking.id} className="mb-2.5 flex items-center gap-3 rounded-[10px] border border-border bg-card p-3">
                <div className="w-11 shrink-0 text-center">
                  <span className="block text-xl leading-6 font-bold text-foreground">{date.format("DD")}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                    {date.format("MMM")}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/dashboard/customer/bookings/${booking.id}`}
                    className="block truncate text-sm font-semibold text-card-foreground hover:underline"
                  >
                    {booking.service?.title ?? "—"}
                  </Link>
                  <p className="truncate text-xs text-muted-foreground">{booking.technician?.name ?? "—"}</p>
                </div>
                <Badge tone={status.tone} size="sm">{status.label}</Badge>
              </li>
            );
          })}
        </ul>
      </ShowIf>

      <ShowIf condition={bookings.length === 0}>
        <p className="rounded-xl border border-dashed border-border bg-card p-4 text-sm text-muted-foreground">
          No bookings in this month.
        </p>
      </ShowIf>
    </section>
  );
}

function CustomerBookingsTable({
  bookings,
  onCancel,
  onReview,
}: {
  bookings: CustomerBookingListItem[];
  onCancel: (bookingId: string) => void;
  onReview: (bookingId: string) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-190 border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="py-2.5 pr-4 font-medium">Booking</th>
            <th className="py-2.5 pr-4 font-medium">Service</th>
            <th className="py-2.5 pr-4 font-medium">Technician</th>
            <th className="py-2.5 pr-4 font-medium">Status</th>
            <th className="py-2.5 pr-4 font-medium">Date</th>
            <th className="py-2.5 pr-4 text-right font-medium">Amount</th>
            <th className="py-2.5 pl-4 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => {
            const status = getBookingStatusConfig(booking.status);
            const isCancellable = CANCELLABLE_STATUSES.has(booking.status);

            return (
              <tr key={booking.id} className="border-b border-border/60 last:border-0">
                <td className="py-3 pr-4 font-medium text-card-foreground">
                  <Link href={`/dashboard/customer/bookings/${booking.id}`} className="hover:underline">
                    {booking.id.slice(0, 8).toUpperCase()}
                  </Link>
                </td>
                <td className="py-3 pr-4 text-card-foreground">{booking.service?.title ?? "—"}</td>
                <td className="py-3 pr-4 text-muted-foreground">{booking.technician?.name ?? "—"}</td>
                <td className="py-3 pr-4"><Badge tone={status.tone} size="sm">{status.label}</Badge></td>
                <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                  {DATE_FORMAT.format(new Date(booking.scheduledAt))}
                </td>
                <td className="py-3 pr-4 text-right font-medium text-card-foreground tabular-nums">
                  {booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}
                </td>
                <td className="py-3 pl-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {booking.status === "ACCEPTED" && <PayNowButton bookingId={booking.id} />}
                    {isCancellable && (
                      <BaseButton size="sm" intent="outline" onClick={() => onCancel(booking.id)}>
                        Cancel
                      </BaseButton>
                    )}
                    {booking.status === "COMPLETED" && (
                      <BaseButton size="sm" intent="outline" onClick={() => onReview(booking.id)}>
                        Leave a review
                      </BaseButton>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function statusToneClass(tone: ReturnType<typeof getBookingStatusConfig>["tone"]): string {
  if (tone === "warning") return "bg-warning/10 text-warning";
  if (tone === "info") return "bg-info/10 text-info";
  if (tone === "success") return "bg-success/10 text-success";
  if (tone === "danger") return "bg-danger/10 text-danger";
  if (tone === "primary") return "bg-primary/10 text-primary";
  return "bg-muted text-muted-foreground";
}
