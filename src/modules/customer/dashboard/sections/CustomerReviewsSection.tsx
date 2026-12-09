"use client";

import { useState } from "react";
import { MessageSquareText, Star } from "lucide-react";
import { BaseButton } from "@/design-system/button/BaseButton";
import { DashboardDataTable } from "@/design-system/dashboard/DashboardDataTable";
import { DashboardKpiStrip } from "@/design-system/dashboard/DashboardKpiStrip";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { DashboardStatusPill } from "@/design-system/dashboard/DashboardStatusPill";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import type { CustomerBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { useCustomerBookingListQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";
import { LeaveReviewModal } from "../components/LeaveReviewModal";

const LIST_LIMIT = 200;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

export function CustomerReviewsSection() {
  const [bookingToReview, setBookingToReview] = useState<string | null>(null);
  const query = useCustomerBookingListQuery({ page: 1, limit: LIST_LIMIT, status: "COMPLETED" });
  const bookings = query.data?.data ?? [];
  const awaitingReview = bookings.filter((booking) => !booking.review).length;
  const reviewsWritten = bookings.filter((booking) => Boolean(booking.review)).length;
  const completedJobs = query.data?.meta.total ?? bookings.length;

  return (
    <SectionErrorBoundary sectionName="Reviews">
      <div className="flex flex-col gap-5">
        <DashboardPageHeader title="Reviews" subtitle="Completed jobs you can review" />
        {!query.data ? <BaseSkeleton className="h-28 w-full rounded-card" /> : <DashboardKpiStrip items={[
          { label: "Awaiting your review", value: awaitingReview.toLocaleString(), icon: <MessageSquareText className="size-4" aria-hidden="true" /> },
          { label: "Reviews written", value: reviewsWritten.toLocaleString(), icon: <Star className="size-4" aria-hidden="true" /> },
          { label: "Completed jobs", value: completedJobs.toLocaleString(), icon: <MessageSquareText className="size-4" aria-hidden="true" /> },
        ]} />}

        <CustomSuspense isLoading={query.isPending} fallback={<BaseSkeleton className="h-72 w-full rounded-card" />}>
          {query.error ? (
            <NoResultFoundWrapper data={[]} title="Couldn't load reviews" message={query.error.message} onRetry={() => query.refetch()}>
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper data={bookings} icon={<MessageSquareText className="size-9" aria-hidden="true" />} title="No completed bookings to review" message="Completed jobs will appear here when they are ready for a review.">
              <ReviewsTable bookings={bookings} onWriteReview={setBookingToReview} />
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </div>

      <LeaveReviewModal
        bookingId={bookingToReview ?? ""}
        isOpen={bookingToReview !== null}
        onOpenChange={(open) => !open && setBookingToReview(null)}
      />
    </SectionErrorBoundary>
  );
}

function ReviewsTable({ bookings, onWriteReview }: { bookings: CustomerBookingListItem[]; onWriteReview: (id: string) => void }) {
  return (
    <>
      <div className="flex flex-col gap-3 md:hidden">
        {bookings.map((booking) => <ReviewCard key={booking.id} booking={booking} onWriteReview={onWriteReview} />)}
      </div>
      <div className="hidden md:block">
        <DashboardDataTable>
          <table className="w-full min-w-[820px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Technician</th>
                <th className="px-5 py-3 font-medium">Completed</th>
                <th className="px-5 py-3 font-medium">Rating</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-border/70 transition-colors last:border-0 hover:bg-muted/30">
                  <td className="px-5 py-3 font-semibold text-card-foreground">{booking.service?.title ?? "—"}</td>
                  <td className="px-5 py-3 text-card-foreground">{booking.technician?.name ?? "—"}</td>
                  <td className="px-5 py-3 text-muted-foreground tabular-nums">{DATE_FORMAT.format(new Date(booking.scheduledAt))}</td>
                  <td className="px-5 py-3">{booking.review ? <span className="inline-flex items-center gap-1 font-medium text-card-foreground"><Star className="size-3.5 fill-warning text-warning" aria-hidden="true" />{booking.review.rating}/5</span> : <span className="text-muted-foreground">—</span>}</td>
                  <td className="px-5 py-3"><DashboardStatusPill label={booking.review ? "Reviewed" : "Awaiting review"} tone={booking.review ? "success" : "warning"} /></td>
                  <td className="px-5 py-3 text-right">{booking.review ? <span className="text-xs text-muted-foreground">Review submitted</span> : <BaseButton size="sm" onClick={() => onWriteReview(booking.id)}>Write review</BaseButton>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DashboardDataTable>
      </div>
    </>
  );
}

function ReviewCard({ booking, onWriteReview }: { booking: CustomerBookingListItem; onWriteReview: (id: string) => void }) {
  return (
    <article className="rounded-card border border-border bg-card p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-card-foreground">{booking.service?.title ?? "—"}</p>
          <p className="mt-1 text-sm text-muted-foreground">{booking.technician?.name ?? "—"}</p>
        </div>
        <DashboardStatusPill label={booking.review ? "Reviewed" : "Awaiting review"} tone={booking.review ? "success" : "warning"} />
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Completed {DATE_FORMAT.format(new Date(booking.scheduledAt))}</p>
      {booking.review && <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">{booking.review.rating}/5 · {booking.review.comment || "No comment"}</p>}
      {!booking.review && <div className="mt-3 flex justify-end border-t border-border pt-3"><BaseButton size="sm" onClick={() => onWriteReview(booking.id)}>Write review</BaseButton></div>}
    </article>
  );
}
