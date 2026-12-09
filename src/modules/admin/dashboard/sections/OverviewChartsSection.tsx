import type { DonutChartDatum } from "@/design-system/chart/donut/DonutChart";
import { cn } from "@/lib/utils";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";
import { getCategorySplit } from "../util/getOverviewAnalytics";

const CATEGORY_BAR_TONES: Record<DonutChartDatum["tone"], string> = {
  "chart-1": "bg-chart-1",
  "chart-2": "bg-chart-2",
  "chart-3": "bg-chart-3",
};

interface OverviewChartsSectionProps {
  bookings: AdminBookingListItem[];
}

export function OverviewChartsSection({ bookings }: OverviewChartsSectionProps) {
  const categorySplit = getCategorySplit(bookings);
  const totalBookings = categorySplit.reduce((sum, datum) => sum + datum.value, 0);

  return (
    <section className="rounded-card border border-border bg-card p-5 sm:p-[22px]">
      <h2 className="mb-4 font-display text-[15px] font-bold tracking-tight text-card-foreground">
        Bookings by category
      </h2>
      <div className="flex flex-col gap-[14px]">
        {categorySplit.map((category) => {
          const share = totalBookings === 0 ? 0 : Math.round((category.value / totalBookings) * 100);
          const width = Math.min(100, share * 2);

          return (
            <div key={category.label}>
              <div className="mb-1.5 flex items-center justify-between text-[13px]">
                <span className="truncate text-card-foreground">{category.label}</span>
                <span className="font-semibold tabular-nums text-card-foreground">{share}%</span>
              </div>
              <div className="h-1.5 rounded-pill bg-muted">
                <div
                  className={cn("h-full rounded-pill", CATEGORY_BAR_TONES[category.tone])}
                  style={{ width: `${width}%` }}
                  role="img"
                  aria-label={`${category.label}: ${share}%`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
