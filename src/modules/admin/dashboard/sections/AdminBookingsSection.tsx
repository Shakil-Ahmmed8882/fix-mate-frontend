"use client";

import { useState } from "react";
import { ClipboardList } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { useAdminBookingListQuery } from "../services/queries/admin-booking.service.hooks";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { AdminUsersTableSkeleton } from "../components/AdminUsersTableSkeleton";

const PAGE_SIZE = 10;
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

interface AdminBookingsSectionProps {
  accessToken: string | null;
}

export function AdminBookingsSection({ accessToken }: AdminBookingsSectionProps) {
  const [page, setPage] = useState(1);
  const query = useAdminBookingListQuery({ page, limit: PAGE_SIZE, accessToken });

  const bookings = query.data?.data ?? [];
  const totalPages = query.data?.meta.totalPage ?? 1;

  return (
    <SectionErrorBoundary sectionName="Bookings">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            All bookings
          </h3>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {query.data?.meta.total ?? 0} total
          </span>
        </div>

        <CustomSuspense isLoading={query.isPending} fallback={<AdminUsersTableSkeleton length={PAGE_SIZE} columns={6} />}>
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
              icon={<ClipboardList className="size-9" aria-hidden="true" />}
              title="No bookings found"
              message="Bookings placed across the platform will appear here."
            >
              <div className="flex flex-col gap-6">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-180 border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                        <th className="py-2.5 pr-4 font-medium">Booking</th>
                        <th className="py-2.5 pr-4 font-medium">Customer</th>
                        <th className="py-2.5 pr-4 font-medium">Service</th>
                        <th className="py-2.5 pr-4 font-medium">Status</th>
                        <th className="py-2.5 pr-4 font-medium">Date</th>
                        <th className="py-2.5 pl-4 text-right font-medium">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => {
                        const statusConfig = getBookingStatusConfig(booking.status);

                        return (
                          <tr key={booking.id} className="border-b border-border/60 last:border-0">
                            <td className="py-3 pr-4 font-medium text-card-foreground">{booking.id}</td>
                            <td className="py-3 pr-4 text-card-foreground">
                              {booking.customer?.name ?? "—"}
                            </td>
                            <td className="py-3 pr-4 text-muted-foreground">
                              {booking.service?.title ?? "—"}
                            </td>
                            <td className="py-3 pr-4">
                              <Badge tone={statusConfig.tone} size="sm">
                                {statusConfig.label}
                              </Badge>
                            </td>
                            <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                              {DATE_FORMAT.format(new Date(booking.scheduledAt))}
                            </td>
                            <td className="py-3 pl-4 text-right font-medium text-card-foreground tabular-nums">
                              {booking.service?.price
                                ? CURRENCY_FORMAT.format(Number(booking.service.price))
                                : "—"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}
