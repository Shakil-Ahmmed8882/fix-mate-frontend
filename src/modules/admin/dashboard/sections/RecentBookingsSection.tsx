import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";

const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const RECENT_COUNT = 5;

interface RecentBookingsSectionProps {
  bookings: AdminBookingListItem[];
}

export function RecentBookingsSection({ bookings }: RecentBookingsSectionProps) {
  const recentBookings = bookings.slice(0, RECENT_COUNT);

  return (
    <section className="rounded-card border border-border bg-card p-[22px] xl:col-span-2">
      <div className="mb-2.5 flex items-center justify-between gap-4">
        <h2 className="text-[15px] font-bold text-card-foreground">Recent bookings</h2>
        <Link
          href="/dashboard/admin/bookings"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary transition-colors hover:text-primary/80"
        >
          View all <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <NoResultFoundWrapper
        data={recentBookings}
        title="No bookings yet"
        message="Recent bookings will appear here when customers request a service."
      >
        <div role="table" aria-label="Recent bookings">
          <div
            role="row"
            className="hidden grid-cols-[1fr_1.2fr_1.2fr_.9fr_1fr_.8fr] items-center gap-3 border-b border-border pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground xl:grid"
          >
            <span role="columnheader">Booking</span>
            <span role="columnheader">Customer</span>
            <span role="columnheader">Service</span>
            <span role="columnheader">Status</span>
            <span role="columnheader">Date</span>
            <span role="columnheader" className="text-right">Amount</span>
          </div>

          <ul className="hidden xl:block">
            {recentBookings.map((booking) => (
              <RecentBookingRow key={booking.id} booking={booking} />
            ))}
          </ul>

          <ul className="flex flex-col gap-3 xl:hidden">
            {recentBookings.map((booking) => (
              <RecentBookingCard key={booking.id} booking={booking} />
            ))}
          </ul>
        </div>
      </NoResultFoundWrapper>
    </section>
  );
}

function RecentBookingRow({ booking }: { booking: AdminBookingListItem }) {
  const status = getBookingStatusConfig(booking.status);

  return (
    <li
      role="row"
      className="grid h-[46px] grid-cols-[1fr_1.2fr_1.2fr_.9fr_1fr_.8fr] items-center gap-3 border-b border-border text-[13px] last:border-0"
    >
      <span role="cell" className="truncate font-mono text-xs font-semibold tracking-[0.06em] text-card-foreground">
        {booking.id.slice(0, 8).toUpperCase()}
      </span>
      <span role="cell" className="truncate text-foreground">{booking.customer?.name ?? "—"}</span>
      <span role="cell" className="truncate text-muted-foreground">{booking.service?.title ?? "—"}</span>
      <span role="cell"><Badge tone={status.tone} size="sm">{status.label}</Badge></span>
      <span role="cell" className="truncate text-muted-foreground">
        {DATE_FORMAT.format(new Date(booking.createdAt))}
      </span>
      <span role="cell" className="text-right font-semibold tabular-nums text-card-foreground">
        {booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}
      </span>
    </li>
  );
}

function RecentBookingCard({ booking }: { booking: AdminBookingListItem }) {
  const status = getBookingStatusConfig(booking.status);

  return (
    <li className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-lg border border-border p-3 text-sm">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Booking</p>
        <p className="font-semibold text-card-foreground">{booking.id.slice(0, 8).toUpperCase()}</p>
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Customer</p>
        <p className="truncate text-foreground">{booking.customer?.name ?? "—"}</p>
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Service</p>
        <p className="truncate text-muted-foreground">{booking.service?.title ?? "—"}</p>
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Status</p>
        <Badge tone={status.tone} size="sm">{status.label}</Badge>
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Date</p>
        <p className="text-muted-foreground">{DATE_FORMAT.format(new Date(booking.createdAt))}</p>
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Amount</p>
        <p className="font-semibold tabular-nums text-card-foreground">
          {booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}
        </p>
      </div>
    </li>
  );
}
