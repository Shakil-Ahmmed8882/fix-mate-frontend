"use client";

import { CreditCard, Receipt, Wallet } from "lucide-react";
import { DashboardDataTable } from "@/design-system/dashboard/DashboardDataTable";
import { DashboardKpiStrip } from "@/design-system/dashboard/DashboardKpiStrip";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { DashboardStatusPill } from "@/design-system/dashboard/DashboardStatusPill";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { BookingTableSkeleton } from "@/modules/technician/dashboard/components/BookingTableSkeleton";
import { PayNowButton } from "../components/PayNowButton";
import type { CustomerBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { useCustomerBookingListQuery } from "@/modules/booking/customer/services/queries/customer-booking.service.hooks";

const LIST_LIMIT = 200;
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

const PAYMENT_STATUS_CONFIG = {
  PENDING: { label: "Pending", tone: "warning" as const },
  PAID: { label: "Paid", tone: "success" as const },
  REFUNDED: { label: "Refunded", tone: "info" as const },
  FAILED: { label: "Failed", tone: "danger" as const },
};

export function CustomerPaymentsSection() {
  const query = useCustomerBookingListQuery({ page: 1, limit: LIST_LIMIT });
  const bookings = query.data?.data ?? [];
  const totalPaid = bookings.reduce((sum, booking) => (
    booking.payment?.status === "PAID" ? sum + Number(booking.payment.amount) : sum
  ), 0);
  const awaitingPayment = bookings.filter((booking) => booking.status === "ACCEPTED" && booking.payment?.status !== "PAID").length;
  const paidBookings = bookings.filter((booking) => booking.payment?.status === "PAID").length;

  return (
    <SectionErrorBoundary sectionName="Payments">
      <div className="flex flex-col gap-5">
        <DashboardPageHeader title="Payments" subtitle="Every payment on your record" />
        {query.isPending && <BaseSkeleton className="h-28 w-full rounded-card" />}
        {query.data && <DashboardKpiStrip items={[
          { label: "Paid in total", value: CURRENCY_FORMAT.format(totalPaid), icon: <Wallet className="size-4" aria-hidden="true" /> },
          { label: "Awaiting payment", value: awaitingPayment.toLocaleString(), icon: <CreditCard className="size-4" aria-hidden="true" /> },
          { label: "Paid bookings", value: paidBookings.toLocaleString(), icon: <Receipt className="size-4" aria-hidden="true" /> },
        ]} />}

        <CustomSuspense isLoading={query.isPending} fallback={<BookingTableSkeleton length={6} columns={6} />}>
          {query.error ? (
            <NoResultFoundWrapper data={[]} title="Couldn't load payments" message={query.error.message} onRetry={() => query.refetch()}>
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper data={bookings} icon={<Receipt className="size-9" aria-hidden="true" />} title="No payments yet" message="Payments you make for bookings will be recorded here.">
              <PaymentsTable bookings={bookings} />
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </div>
    </SectionErrorBoundary>
  );
}

function PaymentsTable({ bookings }: { bookings: CustomerBookingListItem[] }) {
  return (
    <>
      <div className="flex flex-col gap-3 md:hidden">
        {bookings.map((booking) => <PaymentCard key={booking.id} booking={booking} />)}
      </div>
      <div className="hidden md:block">
        <DashboardDataTable>
          <table className="w-full min-w-[820px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Technician</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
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
                  <td className="px-5 py-3 text-right font-medium tabular-nums text-card-foreground">{formatAmount(booking)}</td>
                  <td className="px-5 py-3"><PaymentStatus booking={booking} /></td>
                  <td className="px-5 py-3 text-right">{booking.status === "ACCEPTED" && !booking.payment && <PayNowButton bookingId={booking.id} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DashboardDataTable>
      </div>
    </>
  );
}

function PaymentCard({ booking }: { booking: CustomerBookingListItem }) {
  return (
    <article className="rounded-card border border-border bg-card p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-card-foreground">{booking.service?.title ?? "—"}</p>
          <p className="mt-1 text-sm text-muted-foreground">{booking.technician?.name ?? "—"}</p>
        </div>
        <PaymentStatus booking={booking} />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-sm">
        <span className="text-muted-foreground">{DATE_FORMAT.format(new Date(booking.scheduledAt))}</span>
        <strong className="tabular-nums text-card-foreground">{formatAmount(booking)}</strong>
      </div>
      {booking.status === "ACCEPTED" && !booking.payment && <div className="mt-3 flex justify-end"><PayNowButton bookingId={booking.id} /></div>}
    </article>
  );
}

function PaymentStatus({ booking }: { booking: CustomerBookingListItem }) {
  const config = booking.payment
    ? PAYMENT_STATUS_CONFIG[booking.payment.status]
    : getBookingStatusConfig(booking.status);
  return <DashboardStatusPill label={config.label} tone={config.tone} />;
}

function formatAmount(booking: CustomerBookingListItem) {
  const amount = booking.payment?.amount ?? booking.service?.price;
  return amount ? CURRENCY_FORMAT.format(Number(amount)) : "—";
}
