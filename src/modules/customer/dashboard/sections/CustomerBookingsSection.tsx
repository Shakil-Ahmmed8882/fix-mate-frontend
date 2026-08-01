"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarX } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { BaseButton } from "@/design-system/button/BaseButton";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { BookingTableSkeleton } from "@/modules/technician/dashboard/components/BookingTableSkeleton";
import { useCustomerBookingListQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import type { CustomerBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { CancelBookingConfirmModal } from "../components/CancelBookingConfirmModal";
import { PayNowButton } from "../components/PayNowButton";
import { LeaveReviewModal } from "../components/LeaveReviewModal";

const PAGE_SIZE = 10;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const CANCELLABLE_STATUSES = new Set(["REQUESTED", "ACCEPTED", "PAID"]);

interface CustomerBookingsSectionProps {
  accessToken: string | null;
}

export function CustomerBookingsSection({ accessToken }: CustomerBookingsSectionProps) {
  const [page, setPage] = useState(1);
  const [cancelBookingId, setCancelBookingId] = useState<string | null>(null);
  const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);

  const query = useCustomerBookingListQuery({ page, limit: PAGE_SIZE, accessToken });
  const bookings = query.data?.data ?? [];
  const totalPages = query.data?.meta.totalPage ?? 1;

  return (
    <SectionErrorBoundary sectionName="Bookings">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            Your bookings
          </h3>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {query.data?.meta.total ?? 0} total
          </span>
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
              title="No bookings yet"
              message="Browse services and request your first booking to see it tracked here."
            >
              <div className="flex flex-col gap-6">
                <CustomerBookingsTable
                  bookings={bookings}
                  accessToken={accessToken}
                  onCancel={setCancelBookingId}
                  onReview={setReviewBookingId}
                />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>

      <CancelBookingConfirmModal
        bookingId={cancelBookingId ?? ""}
        accessToken={accessToken ?? ""}
        isOpen={Boolean(cancelBookingId)}
        onOpenChange={(open) => {
          if (!open) setCancelBookingId(null);
        }}
      />

      <LeaveReviewModal
        bookingId={reviewBookingId ?? ""}
        accessToken={accessToken ?? ""}
        isOpen={Boolean(reviewBookingId)}
        onOpenChange={(open) => {
          if (!open) setReviewBookingId(null);
        }}
      />
    </SectionErrorBoundary>
  );
}

function CustomerBookingsTable({
  bookings,
  accessToken,
  onCancel,
  onReview,
}: {
  bookings: CustomerBookingListItem[];
  accessToken: string | null;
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
            const statusConfig = getBookingStatusConfig(booking.status);
            const isCancellable = CANCELLABLE_STATUSES.has(booking.status);

            return (
              <tr key={booking.id} className="border-b border-border/60 last:border-0">
                <td className="py-3 pr-4 font-medium text-card-foreground">
                  <Link
                    href={`/dashboard/customer/bookings/${booking.id}`}
                    className="hover:underline"
                  >
                    {booking.id.slice(0, 8).toUpperCase()}
                  </Link>
                </td>
                <td className="py-3 pr-4 text-card-foreground">{booking.service?.title ?? "—"}</td>
                <td className="py-3 pr-4 text-muted-foreground">{booking.technician?.name ?? "—"}</td>
                <td className="py-3 pr-4">
                  <Badge tone={statusConfig.tone} size="sm">
                    {statusConfig.label}
                  </Badge>
                </td>
                <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                  {DATE_FORMAT.format(new Date(booking.scheduledAt))}
                </td>
                <td className="py-3 pr-4 text-right font-medium text-card-foreground tabular-nums">
                  {booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}
                </td>
                <td className="py-3 pl-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {booking.status === "ACCEPTED" && accessToken && (
                      <PayNowButton bookingId={booking.id} accessToken={accessToken} />
                    )}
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
