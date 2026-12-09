import type { AdminBookingListItem } from "../services/queries/admin-booking.service";
import { getBookingsTrend, getTotalRevenue } from "../util/getOverviewAnalytics";

const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

interface OverviewStatsSectionProps {
  bookings: AdminBookingListItem[];
  totalBookings: number;
  totalUsers: number;
}

export function OverviewStatsSection({ bookings, totalBookings, totalUsers }: OverviewStatsSectionProps) {
  const revenue = getTotalRevenue(bookings);
  const monthlyRevenue = getBookingsTrend(bookings);

  return (
    <section className="flex min-h-[280px] flex-col justify-between gap-8 rounded-card border border-border bg-gradient-to-br from-primary/10 via-card to-card p-6 sm:flex-row sm:items-end sm:gap-8 sm:px-8 sm:py-7">
      <div className="shrink-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Revenue · sampled bookings
        </p>
        <p className="mt-2 font-display text-[clamp(4rem,6.2vw,5.5rem)] leading-none font-extrabold tracking-[-0.05em] text-foreground">
          {CURRENCY_FORMAT.format(revenue)}
        </p>
        <dl className="mt-[10px] flex flex-wrap gap-x-7 gap-y-2">
          <div>
            <dt className="sr-only">Total bookings</dt>
            <dd className="flex items-baseline gap-1.5">
              <span className="font-display text-[22px] leading-7 font-bold text-foreground">
                {totalBookings.toLocaleString()}
              </span>
              <span className="text-[13px] text-muted-foreground">total bookings</span>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Registered users</dt>
            <dd className="flex items-baseline gap-1.5">
              <span className="font-display text-[22px] leading-7 font-bold text-foreground">
                {totalUsers.toLocaleString()}
              </span>
              <span className="text-[13px] text-muted-foreground">registered users</span>
            </dd>
          </div>
        </dl>
      </div>

      <div className="min-w-0 flex-1 pb-[22px] pt-2">
        <MonthlyRevenueChart data={monthlyRevenue} />
      </div>
    </section>
  );
}

function MonthlyRevenueChart({ data }: { data: { label: string; value: number }[] }) {
  const maxValue = Math.max(...data.map((month) => month.value), 0);

  return (
    <div
      role="img"
      aria-label="Revenue by month, sampled bookings"
      className="flex h-[176px] items-end justify-between border-b border-chart-axis px-2 sm:h-[200px]"
    >
      {data.map((month) => {
        const barHeight = maxValue === 0 ? 0 : (month.value / maxValue) * 100;

        return (
          <div
            key={month.label}
            className="relative flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            title={`${month.label}: ${CURRENCY_FORMAT.format(month.value)}`}
          >
            <span
              className="w-[22px] shrink-0 rounded-t-[4px] bg-chart-1 sm:w-[46px]"
              style={{ height: `${barHeight}%` }}
              aria-hidden="true"
            />
            <span className="absolute -bottom-[22px] font-display text-[11px] text-muted-foreground">
              {month.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
