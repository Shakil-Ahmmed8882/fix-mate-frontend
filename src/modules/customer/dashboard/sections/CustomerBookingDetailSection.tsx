"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarX } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { BaseButton } from "@/design-system/button/BaseButton";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { useCustomerBookingDetailQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { CancelBookingConfirmModal } from "../components/CancelBookingConfirmModal";
import { PayNowButton } from "../components/PayNowButton";
import { LeaveReviewModal } from "../components/LeaveReviewModal";

const DATE_TIME_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "2-digit",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const CANCELLABLE_STATUSES = new Set(["REQUESTED", "ACCEPTED", "PAID"]);

interface CustomerBookingDetailSectionProps {
  bookingId: string;
  accessToken: string | null;
}

export function CustomerBookingDetailSection({
  bookingId,
  accessToken,
}: CustomerBookingDetailSectionProps) {
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const query = useCustomerBookingDetailQuery(bookingId, accessToken);
  const booking = query.data;

  return (
    <SectionErrorBoundary sectionName="Booking detail">
      <div className="flex flex-col gap-5">
        <Link
          href="/dashboard/customer/bookings"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to bookings
        </Link>

        <section className="rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
          <CustomSuspense isLoading={query.isPending} fallback={<BaseSkeleton className="h-48 w-full" />}>
            {query.error || !booking ? (
              <NoResultFoundWrapper
                data={[]}
                icon={<CalendarX className="size-9" aria-hidden="true" />}
                title="Couldn't load this booking"
                message={query.error?.message ?? "This booking may not exist."}
                onRetry={() => query.refetch()}
              >
                {null}
              </NoResultFoundWrapper>
            ) : (
              <BookingDetailContent
                booking={booking}
                accessToken={accessToken}
                onCancel={() => setIsCancelOpen(true)}
                onReview={() => setIsReviewOpen(true)}
              />
            )}
          </CustomSuspense>
        </section>
      </div>

      <CancelBookingConfirmModal
        bookingId={bookingId}
        accessToken={accessToken ?? ""}
        isOpen={isCancelOpen}
        onOpenChange={setIsCancelOpen}
      />

      <LeaveReviewModal
        bookingId={bookingId}
        accessToken={accessToken ?? ""}
        isOpen={isReviewOpen}
        onOpenChange={setIsReviewOpen}
      />
    </SectionErrorBoundary>
  );
}

function BookingDetailContent({
  booking,
  accessToken,
  onCancel,
  onReview,
}: {
  booking: NonNullable<ReturnType<typeof useCustomerBookingDetailQuery>["data"]>;
  accessToken: string | null;
  onCancel: () => void;
  onReview: () => void;
}) {
  const statusConfig = getBookingStatusConfig(booking.status);
  const isCancellable = CANCELLABLE_STATUSES.has(booking.status);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Booking {booking.id.slice(0, 8).toUpperCase()}
          </span>
          <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
            {booking.service?.title ?? "Service"}
          </h2>
        </div>
        <Badge tone={statusConfig.tone} size="sm">
          {statusConfig.label}
        </Badge>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Technician</dt>
          <dd className="text-sm font-medium text-card-foreground">
            {booking.technician?.name ?? "—"}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Scheduled for</dt>
          <dd className="text-sm font-medium text-card-foreground tabular-nums">
            {DATE_TIME_FORMAT.format(new Date(booking.scheduledAt))}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Price</dt>
          <dd className="text-sm font-medium text-card-foreground tabular-nums">
            {booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}
          </dd>
        </div>
        {booking.note && (
          <div className="flex flex-col gap-1 sm:col-span-2">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Your note</dt>
            <dd className="text-sm text-card-foreground">{booking.note}</dd>
          </div>
        )}
      </dl>

      <div className="flex justify-end gap-2">
        {booking.status === "ACCEPTED" && accessToken && (
          <PayNowButton bookingId={booking.id} accessToken={accessToken} />
        )}
        {isCancellable && (
          <BaseButton intent="danger" size="sm" onClick={onCancel}>
            Cancel booking
          </BaseButton>
        )}
        {booking.status === "COMPLETED" && (
          <BaseButton intent="outline" size="sm" onClick={onReview}>
            Leave a review
          </BaseButton>
        )}
      </div>
    </div>
  );
}
