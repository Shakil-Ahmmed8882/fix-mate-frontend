"use client";

import { useState } from "react";
import { CalendarCheck, CircleDollarSign, ClipboardList } from "lucide-react";
import { DashboardDataTable } from "@/design-system/dashboard/DashboardDataTable";
import { DashboardKpiStrip } from "@/design-system/dashboard/DashboardKpiStrip";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { DashboardStatusPill } from "@/design-system/dashboard/DashboardStatusPill";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { useAdminBookingAnalyticsQuery, useAdminBookingListQuery } from "../services/queries/admin-booking.service.hooks";
import { getTotalRevenue } from "../util/getOverviewAnalytics";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";

const PAGE_SIZE = 10;
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

export function AdminBookingsSection() {
  const [page, setPage] = useState(1);
  const query = useAdminBookingListQuery({ page, limit: PAGE_SIZE });
  const analyticsQuery = useAdminBookingAnalyticsQuery();
  const bookings = query.data?.data ?? [];
  const total = query.data?.meta.total ?? 0;
  const totalPages = query.data?.meta.totalPage ?? 1;
  const analytics = analyticsQuery.data?.data ?? [];
  const revenue = getTotalRevenue(analytics);
  const cancelled = analytics.filter((booking) => booking.status === "CANCELLED").length;
  const error = query.error ?? analyticsQuery.error;
  const isLoading = query.isPending || analyticsQuery.isPending;

  return (
    <SectionErrorBoundary sectionName="Bookings">
      <div className="flex flex-col gap-5">
        <DashboardPageHeader title="Bookings" subtitle={query.data ? `${total.toLocaleString()} bookings in total` : undefined} />
        {!query.data || !analyticsQuery.data ? <BaseSkeleton className="h-28 w-full rounded-card" /> : <DashboardKpiStrip items={[
          { label: "Total bookings", value: total.toLocaleString(), icon: <CalendarCheck className="size-4" aria-hidden="true" /> },
          { label: "Revenue", value: CURRENCY_FORMAT.format(revenue), detail: "From the 200 booking sample", icon: <CircleDollarSign className="size-4" aria-hidden="true" /> },
          { label: "Cancelled", value: cancelled.toLocaleString(), detail: "In the sample", icon: <ClipboardList className="size-4" aria-hidden="true" /> },
        ]} />}

        <CustomSuspense isLoading={isLoading} fallback={<BaseSkeleton className="h-80 w-full rounded-card" />}>
          {error ? (
            <NoResultFoundWrapper data={[]} title="Couldn't load bookings" message={error.message} onRetry={() => { void query.refetch(); void analyticsQuery.refetch(); }}>
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper data={bookings} icon={<ClipboardList className="size-9" aria-hidden="true" />} title="No bookings found" message="Bookings placed across the platform will appear here.">
              <div className="flex flex-col gap-5">
                <BookingsTable bookings={bookings} />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </div>
    </SectionErrorBoundary>
  );
}

function BookingsTable({ bookings }: { bookings: AdminBookingListItem[] }) {
  return (
    <>
      <div className="flex flex-col gap-3 md:hidden">
        {bookings.map((booking) => <BookingCard key={booking.id} booking={booking} />)}
      </div>
      <div className="hidden md:block">
        <DashboardDataTable>
          <table className="w-full min-w-[920px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <th className="px-5 py-3 font-medium">Reference</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => {
                const status = getBookingStatusConfig(booking.status);
                return (
                  <tr key={booking.id} className="border-b border-border/70 transition-colors last:border-0 hover:bg-muted/30">
                    <td className="px-5 py-3 font-mono text-xs font-medium text-card-foreground">{booking.id.slice(0, 8).toUpperCase()}</td>
                    <td className="px-5 py-3 text-card-foreground">{booking.customer?.name ?? "—"}</td>
                    <td className="px-5 py-3 text-card-foreground">{booking.service?.title ?? "—"}</td>
                    <td className="px-5 py-3"><DashboardStatusPill label={status.label} tone={status.tone} /></td>
                    <td className="px-5 py-3 text-muted-foreground tabular-nums">{DATE_FORMAT.format(new Date(booking.scheduledAt))}</td>
                    <td className="px-5 py-3 text-right font-medium tabular-nums text-card-foreground">{formatAmount(booking)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </DashboardDataTable>
      </div>
    </>
  );
}

function BookingCard({ booking }: { booking: AdminBookingListItem }) {
  const status = getBookingStatusConfig(booking.status);
  return (
    <article className="rounded-card border border-border bg-card p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0"><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{booking.id.slice(0, 8).toUpperCase()}</p><p className="mt-2 font-semibold text-card-foreground">{booking.service?.title ?? "—"}</p><p className="mt-1 text-sm text-muted-foreground">{booking.customer?.name ?? "—"}</p></div>
        <DashboardStatusPill label={status.label} tone={status.tone} />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-sm"><span className="text-muted-foreground">{DATE_FORMAT.format(new Date(booking.scheduledAt))}</span><strong className="tabular-nums text-card-foreground">{formatAmount(booking)}</strong></div>
    </article>
  );
}

function formatAmount(booking: AdminBookingListItem) {
  return booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—";
}
