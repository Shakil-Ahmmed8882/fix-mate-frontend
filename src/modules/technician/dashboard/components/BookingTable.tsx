import { DashboardDataTable } from "@/design-system/dashboard/DashboardDataTable";
import { DashboardStatusPill } from "@/design-system/dashboard/DashboardStatusPill";
import type { TechnicianBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { BookingStatusAction } from "./BookingStatusAction";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

interface BookingTableProps {
  bookings: TechnicianBookingListItem[];
  showAmount?: boolean;
}

export function BookingTable({ bookings, showAmount }: BookingTableProps) {
  return (
    <>
      <div className="flex flex-col gap-3 md:hidden">
        {bookings.map((booking) => {
          const statusConfig = getBookingStatusConfig(booking.status);
          return (
            <article key={booking.id} className="rounded-card border border-border bg-card p-4 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{booking.id.slice(0, 8).toUpperCase()}</span>
                <DashboardStatusPill label={statusConfig.label} tone={statusConfig.tone} />
              </div>
              <p className="mt-3 font-semibold text-card-foreground">{booking.service?.title ?? "—"}</p>
              <p className="mt-1 text-sm text-muted-foreground">{booking.customer?.name ?? "—"}</p>
              <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
                <span>{DATE_FORMAT.format(new Date(booking.scheduledAt))}</span>
                {showAmount && <span className="font-medium text-card-foreground">{booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}</span>}
              </div>
              <div className="mt-3 flex justify-end border-t border-border pt-3">
                <BookingStatusAction bookingId={booking.id} status={booking.status} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="hidden md:block">
      <DashboardDataTable>
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              <th className="px-5 py-3 font-medium">Booking</th>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">Service</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Date</th>
              {showAmount && <th className="px-5 py-3 text-right font-medium">Amount</th>}
              <th className="px-5 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => {
              const statusConfig = getBookingStatusConfig(booking.status);
              return (
                <tr key={booking.id} className="border-b border-border/70 transition-colors last:border-0 hover:bg-muted/30">
                  <td className="px-5 py-3 font-medium text-card-foreground">{booking.id.slice(0, 8).toUpperCase()}</td>
                  <td className="px-5 py-3 text-card-foreground">{booking.customer?.name ?? "—"}</td>
                  <td className="px-5 py-3 text-muted-foreground">{booking.service?.title ?? "—"}</td>
                  <td className="px-5 py-3"><DashboardStatusPill label={statusConfig.label} tone={statusConfig.tone} /></td>
                  <td className="px-5 py-3 text-muted-foreground tabular-nums">{DATE_FORMAT.format(new Date(booking.scheduledAt))}</td>
                  {showAmount && <td className="px-5 py-3 text-right font-medium tabular-nums text-card-foreground">{booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}</td>}
                  <td className="px-5 py-3"><BookingStatusAction bookingId={booking.id} status={booking.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </DashboardDataTable>
      </div>
    </>
  );
}
