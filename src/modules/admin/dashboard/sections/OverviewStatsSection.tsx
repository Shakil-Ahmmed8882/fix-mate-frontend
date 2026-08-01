import { CalendarCheck, Users, Wallet } from "lucide-react";
import { RadialStat } from "@/design-system/chart/stat/RadialStat";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";
import { countActiveTechnicians, getTotalRevenue } from "../util/getOverviewAnalytics";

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
  const activeTechnicians = countActiveTechnicians(bookings);
  const revenue = getTotalRevenue(bookings);

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <RadialStat
        label="Total bookings"
        value={totalBookings.toLocaleString()}
        progress={Math.min(100, Math.round((bookings.length / Math.max(totalBookings, 1)) * 100))}
        tone="chart-1"
        icon={<CalendarCheck className="size-5" aria-hidden="true" />}
      />
      <RadialStat
        label="Registered users"
        value={totalUsers.toLocaleString()}
        progress={Math.min(100, Math.round((activeTechnicians / Math.max(totalUsers, 1)) * 100))}
        tone="chart-2"
        icon={<Users className="size-5" aria-hidden="true" />}
      />
      <RadialStat
        label="Revenue (sampled)"
        value={CURRENCY_FORMAT.format(revenue)}
        progress={Math.min(100, Math.round((revenue / Math.max(revenue, 1000)) * 100))}
        tone="chart-3"
        icon={<Wallet className="size-5" aria-hidden="true" />}
      />
    </section>
  );
}
