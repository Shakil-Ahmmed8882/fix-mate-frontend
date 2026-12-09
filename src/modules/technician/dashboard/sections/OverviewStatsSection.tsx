import { CalendarCheck, Hourglass, Wallet } from "lucide-react";
import { DashboardKpiStrip } from "@/design-system/dashboard/DashboardKpiStrip";
import type { TechnicianBookingListItem } from "@/modules/booking/shared/types/booking.types";
import {
  getEarningsThisMonth,
  getJobsCompletedCount,
  getPendingRequestsCount,
} from "../util/getOverviewAnalytics";

const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

interface OverviewStatsSectionProps {
  bookings: TechnicianBookingListItem[];
}

export function OverviewStatsSection({ bookings }: OverviewStatsSectionProps) {
  const jobsCompleted = getJobsCompletedCount(bookings);
  const earningsThisMonth = getEarningsThisMonth(bookings);
  const pendingRequests = getPendingRequestsCount(bookings);

  return (
    <DashboardKpiStrip items={[
      { label: "Pending requests", value: pendingRequests.toLocaleString(), detail: "Waiting for your answer", icon: <Hourglass className="size-4" aria-hidden="true" /> },
      { label: "Jobs completed", value: jobsCompleted.toLocaleString(), detail: "All time", icon: <CalendarCheck className="size-4" aria-hidden="true" /> },
      { label: "Earnings this month", value: CURRENCY_FORMAT.format(earningsThisMonth), detail: "From paid jobs", icon: <Wallet className="size-4" aria-hidden="true" /> },
    ]} />
  );
}
