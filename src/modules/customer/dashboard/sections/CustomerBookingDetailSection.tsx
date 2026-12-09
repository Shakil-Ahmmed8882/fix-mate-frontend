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
}

export function CustomerBookingDetailSection({ bookingId }: CustomerBookingDetailSectionProps) {
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const query = useCustomerBookingDetailQuery(bookingId);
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

        <CustomSuspense isLoading={query.isPending} fallback={<BaseSkeleton className="h-48 w-full rounded-card" />}>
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
                onCancel={() => setIsCancelOpen(true)}
                onReview={() => setIsReviewOpen(true)}
              />
            )}
        </CustomSuspense>
      </div>

      <CancelBookingConfirmModal
        bookingId={bookingId}
        isOpen={isCancelOpen}
        onOpenChange={setIsCancelOpen}
      />

      <LeaveReviewModal
        bookingId={bookingId}
        isOpen={isReviewOpen}
        onOpenChange={setIsReviewOpen}
      />
    </SectionErrorBoundary>
  );
}

function BookingDetailContent({
  booking,
  onCancel,
  onReview,
}: {
  booking: NonNullable<ReturnType<typeof useCustomerBookingDetailQuery>["data"]>;
  onCancel: () => void;
  onReview: () => void;
}) {
  const statusConfig = getBookingStatusConfig(booking.status);
  const isCancellable = CANCELLABLE_STATUSES.has(booking.status);
  const lifecycle = ["REQUESTED", "ACCEPTED", "PAID", "IN_PROGRESS", "COMPLETED"] as const;
  const currentStep = lifecycle.indexOf(booking.status as (typeof lifecycle)[number]);
  const serviceTitle = booking.service?.title ?? "Service";
  const technicianName = booking.technician?.name ?? "Technician";
  const amount = booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—";
  const scheduledDate = DATE_TIME_FORMAT.format(new Date(booking.scheduledAt));

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-card border border-border bg-gradient-to-r from-primary/10 via-card to-card p-5 shadow-card sm:p-7">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {scheduledDate} · {technicianName}
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-card-foreground sm:text-3xl">
              {serviceTitle}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Booking {booking.id.slice(0, 8).toUpperCase()}</p>
          </div>
          <Badge tone={statusConfig.tone} size="sm">{statusConfig.label}</Badge>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {lifecycle.map((step, index) => {
            const isCurrent = index === currentStep;
            const isComplete = currentStep >= 0 && index < currentStep;
            const label = getBookingStatusConfig(step).label;
            return (
              <div key={step}>
                <span className={`block h-1 rounded-full ${isCurrent || isComplete ? "bg-primary" : "bg-border"}`} />
                <span className={`mt-1.5 block text-[10px] sm:text-[11px] ${isCurrent || isComplete ? "text-card-foreground" : "text-muted-foreground"}`}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
          <h3 className="mb-2 font-display text-base font-semibold text-card-foreground">Booking</h3>
          <dl className="divide-y divide-border">
            <BookingDetailRow label="Reference" value={booking.id.slice(0, 8).toUpperCase()} />
            <BookingDetailRow label="Service" value={serviceTitle} />
            <BookingDetailRow label="Technician" value={technicianName} />
            <BookingDetailRow label="Date" value={scheduledDate} />
            <BookingDetailRow label="Amount" value={amount} />
            {booking.note && <BookingDetailRow label="Your note" value={booking.note} />}
          </dl>
        </section>

        <section className="flex flex-col rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
          <h3 className="font-display text-base font-semibold text-card-foreground">Payment</h3>
          <div className="mt-3 flex items-center justify-between gap-3">
            <strong className="font-display text-3xl tracking-tight text-card-foreground">{amount}</strong>
            <Badge tone={booking.status === "PAID" || booking.status === "IN_PROGRESS" || booking.status === "COMPLETED" ? "success" : "neutral"} size="sm">
              {booking.status === "PAID" || booking.status === "IN_PROGRESS" || booking.status === "COMPLETED" ? "Paid" : booking.status === "ACCEPTED" ? "Awaiting payment" : statusConfig.label}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Payment status follows this booking&apos;s current state.</p>
          <div className="mt-auto flex flex-wrap justify-end gap-2 pt-5">
            {booking.status === "ACCEPTED" && <PayNowButton bookingId={booking.id} />}
            {isCancellable && <BaseButton intent="danger" size="sm" onClick={onCancel}>Cancel booking</BaseButton>}
            {booking.status === "COMPLETED" && <BaseButton intent="outline" size="sm" onClick={onReview}>Leave a review</BaseButton>}
          </div>
        </section>
      </div>
    </div>
  );
}

function BookingDetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 text-sm">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-card-foreground">{value}</dd>
    </div>
  );
}
