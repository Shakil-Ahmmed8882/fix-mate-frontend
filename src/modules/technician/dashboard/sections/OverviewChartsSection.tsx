import { ChartCard } from "@/design-system/chart/ChartCard";
import { BarChart } from "@/design-system/chart/bar/BarChart";
import { DonutChart } from "@/design-system/chart/donut/DonutChart";
import type { TechnicianBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { getEarningsTrend, getJobSplit } from "../util/getOverviewAnalytics";

interface OverviewChartsSectionProps {
  bookings: TechnicianBookingListItem[];
}

export function OverviewChartsSection({ bookings }: OverviewChartsSectionProps) {
  const earningsTrend = getEarningsTrend(bookings);
  const jobSplit = getJobSplit(bookings);
  const totalJobs = jobSplit.reduce((sum, datum) => sum + datum.value, 0);

  return (
    <section className="grid grid-cols-1 gap-6 xl:grid-cols-[3fr_2fr]">
      <ChartCard title="Earnings trend (sampled bookings)">
        <BarChart data={earningsTrend} formatValue={(v) => `$${Math.round(v / 1000)}K`} />
      </ChartCard>

      <ChartCard title="Jobs by status">
        <DonutChart data={jobSplit} centerLabel="Total jobs" centerValue={totalJobs.toLocaleString()} />
      </ChartCard>
    </section>
  );
}
