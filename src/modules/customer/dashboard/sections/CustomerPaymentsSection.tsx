"use client";

import { useState } from "react";
import { Receipt } from "lucide-react";
import { Badge, type BadgeProps } from "@/design-system/feedback/badge/Badge";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { BookingTableSkeleton } from "@/modules/technician/dashboard/components/BookingTableSkeleton";
import { useCustomerPaymentListQuery } from "@/modules/payment/customer/services/queries/customer-payment.service.hooks";
import type { Payment, PaymentStatus } from "@/modules/payment/shared/types/payment.types";

const PAGE_SIZE = 10;
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

const PAYMENT_STATUS_CONFIG: Record<PaymentStatus, { label: string; tone: NonNullable<BadgeProps["tone"]> }> = {
  PAID: { label: "Paid", tone: "success" },
  PENDING: { label: "Pending", tone: "warning" },
  REFUNDED: { label: "Refunded", tone: "info" },
  FAILED: { label: "Failed", tone: "danger" },
};

interface CustomerPaymentsSectionProps {
  accessToken: string | null;
}

export function CustomerPaymentsSection({ accessToken }: CustomerPaymentsSectionProps) {
  const [page, setPage] = useState(1);
  const query = useCustomerPaymentListQuery({ page, limit: PAGE_SIZE, accessToken });

  const payments = query.data?.data ?? [];
  const totalPages = query.data?.meta.totalPage ?? 1;
  const totalPaid = payments
    .filter((payment) => payment.status === "PAID")
    .reduce((sum, payment) => sum + Number(payment.amount), 0);

  return (
    <SectionErrorBoundary sectionName="Payments">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            Payment history
          </h3>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {CURRENCY_FORMAT.format(totalPaid)} paid this page
          </span>
        </div>

        <CustomSuspense isLoading={query.isPending} fallback={<BookingTableSkeleton length={PAGE_SIZE} columns={5} />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load payments"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper
              data={payments}
              icon={<Receipt className="size-9" aria-hidden="true" />}
              title="No payments yet"
              message="Payments you make for bookings will be recorded here."
            >
              <div className="flex flex-col gap-6">
                <PaymentsTable payments={payments} />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>
    </SectionErrorBoundary>
  );
}

function PaymentsTable({ payments }: { payments: Payment[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-160 border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="py-2.5 pr-4 font-medium">Payment</th>
            <th className="py-2.5 pr-4 font-medium">Service</th>
            <th className="py-2.5 pr-4 font-medium">Status</th>
            <th className="py-2.5 pr-4 font-medium">Date</th>
            <th className="py-2.5 pl-4 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => {
            const statusConfig = PAYMENT_STATUS_CONFIG[payment.status];

            return (
              <tr key={payment.id} className="border-b border-border/60 last:border-0">
                <td className="py-3 pr-4 font-medium text-card-foreground">
                  {payment.id.slice(0, 8).toUpperCase()}
                </td>
                <td className="py-3 pr-4 text-card-foreground">
                  {payment.booking?.service?.title ?? "—"}
                </td>
                <td className="py-3 pr-4">
                  <Badge tone={statusConfig.tone} size="sm">
                    {statusConfig.label}
                  </Badge>
                </td>
                <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                  {DATE_FORMAT.format(new Date(payment.createdAt))}
                </td>
                <td className="py-3 pl-4 text-right font-medium text-card-foreground tabular-nums">
                  {CURRENCY_FORMAT.format(Number(payment.amount))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
