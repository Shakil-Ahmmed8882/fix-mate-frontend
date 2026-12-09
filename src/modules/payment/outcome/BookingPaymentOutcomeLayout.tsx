"use client";

import Link from "next/link";
import { Check, CircleCheck, Clock3 } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/BaseButton";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { PayNowButton } from "@/modules/customer/dashboard/components/PayNowButton";
import { useCustomerBookingDetailQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";

interface BookingPaymentOutcomeLayoutProps {
  bookingId?: string;
  outcome: "success" | "cancel";
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const LIFECYCLE = ["Requested", "Accepted", "Paid", "In progress", "Completed"];

export function BookingPaymentOutcomeLayout({ bookingId, outcome }: BookingPaymentOutcomeLayoutProps) {
  const query = useCustomerBookingDetailQuery(bookingId ?? "");
  const booking = query.data;
  const isSuccess = outcome === "success";
  const bookingHref = bookingId ? `/dashboard/customer/bookings/${bookingId}` : "/dashboard/customer/bookings";
  const currentStep = isSuccess ? 2 : 1;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 sm:py-12">
      <div aria-hidden="true" className="hero-mesh pointer-events-none absolute inset-x-0 top-0 h-[560px]" />
      <section className="relative w-full max-w-[640px] rounded-card border border-border bg-card p-6 text-center shadow-floating sm:p-10">
        <span className={`mx-auto flex size-14 items-center justify-center rounded-full ${isSuccess ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`} aria-hidden="true">
          {isSuccess ? <CircleCheck className="size-7" /> : <Clock3 className="size-7" />}
        </span>
        <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-card-foreground sm:text-[28px]">
          {isSuccess ? "You’re paid up — the job is next" : "Payment cancelled"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isSuccess
            ? "Your payment is confirmed. The booking is moving forward."
            : "No charge was made. Your booking remains accepted."}
        </p>

        <div className="mt-7 grid grid-cols-5 gap-2 text-left">
          {LIFECYCLE.map((step, index) => {
            const isCurrent = index === currentStep;
            const isComplete = index < currentStep;
            return (
              <div key={step}>
                <span className={`block h-1 rounded-full ${isCurrent || isComplete ? "bg-primary" : "bg-border"}`} />
                <span className={`mt-1.5 block text-[10px] sm:text-[11px] ${isCurrent || isComplete ? "font-medium text-card-foreground" : "text-muted-foreground"}`}>
                  {isComplete && <Check className="mr-0.5 inline size-3" aria-hidden="true" />}
                  {step}
                </span>
              </div>
            );
          })}
        </div>

        {bookingId && (
          <div className="mt-6 text-left">
            {query.isPending ? (
              <div className="flex flex-col gap-3 border-t border-border pt-3">
                {Array.from({ length: 4 }).map((_, index) => <BaseSkeleton key={index} className="h-5 w-full" />)}
              </div>
            ) : booking ? (
              <dl className="divide-y divide-border border-t border-border">
                <SummaryRow label="Service" value={booking.service?.title ?? "—"} />
                <SummaryRow label="Technician" value={booking.technician?.name ?? "—"} />
                <SummaryRow label="Date" value={DATE_FORMAT.format(new Date(booking.scheduledAt))} />
                <SummaryRow label="Amount" value={booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"} />
                <div className="flex items-center justify-between gap-3 py-3 text-sm">
                  <dt className="text-muted-foreground">Booking status</dt>
                  <dd><Badge tone={booking.status === "PAID" || booking.status === "IN_PROGRESS" || booking.status === "COMPLETED" ? "success" : "info"} size="sm">{isSuccess ? "Paid" : booking.status === "ACCEPTED" ? "Accepted" : booking.status}</Badge></dd>
                </div>
              </dl>
            ) : (
              <p role="status" className="border-t border-border pt-3 text-left text-sm text-muted-foreground">
                {query.error ? "Booking details are unavailable right now." : "Booking details are unavailable."}
              </p>
            )}
          </div>
        )}

        <div className="mt-7 flex flex-col-reverse justify-center gap-3 sm:flex-row">
          {isSuccess ? (
            <Link href={bookingHref} className={baseButtonVariants({ size: "sm" })}>View booking</Link>
          ) : (
            <>
              {bookingId ? (
                <>
                  {booking?.status === "ACCEPTED" ? (
                    <PayNowButton bookingId={booking.id} />
                  ) : (
                    <Link href={bookingHref} className={baseButtonVariants({ size: "sm" })}>Try payment again</Link>
                  )}
                  <Link href={bookingHref} className={baseButtonVariants({ size: "sm", intent: "ghost" })}>Back to booking</Link>
                </>
              ) : (
                <Link href={bookingHref} className={baseButtonVariants({ size: "sm" })}>View bookings</Link>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-card-foreground">{value}</dd>
    </div>
  );
}
