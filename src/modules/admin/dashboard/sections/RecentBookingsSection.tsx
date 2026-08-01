import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";

const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const RECENT_COUNT = 6;

interface RecentBookingsSectionProps {
  bookings: AdminBookingListItem[];
}

export function RecentBookingsSection({ bookings }: RecentBookingsSectionProps) {
  const recentBookings = bookings.slice(0, RECENT_COUNT);

  return (
    <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
          Recent bookings
        </h3>
        <Link
          href="/dashboard/admin/bookings"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          View all
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-160 border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="py-2.5 pr-4 font-medium">Booking</th>
              <th className="py-2.5 pr-4 font-medium">Customer</th>
              <th className="py-2.5 pr-4 font-medium">Service</th>
              <th className="py-2.5 pr-4 font-medium">Status</th>
              <th className="py-2.5 pr-4 font-medium">Date</th>
              <th className="py-2.5 pl-4 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentBookings.map((booking) => {
              const statusConfig = getBookingStatusConfig(booking.status);

              return (
                <tr key={booking.id} className="border-b border-border/60 last:border-0">
                  <td className="py-3 pr-4 font-medium text-card-foreground">
                    {booking.id.slice(0, 8).toUpperCase()}
                  </td>
                  <td className="py-3 pr-4 text-card-foreground">{booking.customer?.name ?? "—"}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{booking.service?.title ?? "—"}</td>
                  <td className="py-3 pr-4">
                    <Badge tone={statusConfig.tone} size="sm">
                      {statusConfig.label}
                    </Badge>
                  </td>
                  <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                    {DATE_FORMAT.format(new Date(booking.createdAt))}
                  </td>
                  <td className="py-3 pl-4 text-right font-medium text-card-foreground tabular-nums">
                    {booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
