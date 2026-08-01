import { CalendarCheck, Hourglass, Wallet } from "lucide-react";
import { RadialStat } from "@/design-system/chart/stat/RadialStat";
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
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <RadialStat
        label="Jobs completed"
        value={jobsCompleted.toLocaleString()}
        progress={Math.min(100, Math.round((jobsCompleted / Math.max(bookings.length, 1)) * 100))}
        tone="chart-1"
        icon={<CalendarCheck className="size-5" aria-hidden="true" />}
      />
      <RadialStat
        label="Earnings this month"
        value={CURRENCY_FORMAT.format(earningsThisMonth)}
        progress={Math.min(100, Math.round((earningsThisMonth / Math.max(earningsThisMonth, 1000)) * 100))}
        tone="chart-2"
        icon={<Wallet className="size-5" aria-hidden="true" />}
      />
      <RadialStat
        label="Pending requests"
        value={pendingRequests.toLocaleString()}
        progress={Math.min(100, Math.round((pendingRequests / Math.max(bookings.length, 1)) * 100))}
        tone="chart-3"
        icon={<Hourglass className="size-5" aria-hidden="true" />}
      />
    </section>
  );
}
