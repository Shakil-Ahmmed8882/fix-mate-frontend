import { ChartCard } from "@/design-system/chart/ChartCard";
import { BarChart } from "@/design-system/chart/bar/BarChart";
import { DonutChart } from "@/design-system/chart/donut/DonutChart";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";
import { getBookingsTrend, getCategorySplit } from "../util/getOverviewAnalytics";

interface OverviewChartsSectionProps {
  bookings: AdminBookingListItem[];
}

export function OverviewChartsSection({ bookings }: OverviewChartsSectionProps) {
  const bookingsTrend = getBookingsTrend(bookings);
  const categorySplit = getCategorySplit(bookings);
  const totalBookings = categorySplit.reduce((sum, datum) => sum + datum.value, 0);

  return (
    <section className="grid grid-cols-1 gap-6 xl:grid-cols-[3fr_2fr]">
      <ChartCard title="Revenue by month (sampled bookings)">
        <BarChart data={bookingsTrend} formatValue={(v) => `$${Math.round(v / 1000)}K`} />
      </ChartCard>

      <ChartCard title="Bookings by category">
        <DonutChart
          data={categorySplit}
          centerLabel="Total bookings"
          centerValue={totalBookings.toLocaleString()}
        />
      </ChartCard>
    </section>
  );
}
