import { Badge } from "@/design-system/feedback/badge/Badge";
import type { TechnicianBookingListItem } from "@/modules/booking/shared/types/booking.types";
import { BookingStatusAction } from "./BookingStatusAction";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
const CURRENCY_FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

interface BookingTableProps {
  bookings: TechnicianBookingListItem[];
  accessToken: string;
  showAmount?: boolean;
}

export function BookingTable({ bookings, accessToken, showAmount }: BookingTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="py-2.5 pr-4 font-medium">Booking</th>
            <th className="py-2.5 pr-4 font-medium">Customer</th>
            <th className="py-2.5 pr-4 font-medium">Service</th>
            <th className="py-2.5 pr-4 font-medium">Status</th>
            <th className="py-2.5 pr-4 font-medium">Date</th>
            {showAmount && <th className="py-2.5 pr-4 text-right font-medium">Amount</th>}
            <th className="py-2.5 pl-4 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => {
            const statusConfig = getBookingStatusConfig(booking.status);

            return (
              <tr key={booking.id} className="border-b border-border/60 last:border-0">
                <td className="py-3 pr-4 font-medium text-card-foreground">
                  {booking.id.slice(0, 8).toUpperCase()}
                </td>
                <td className="py-3 pr-4 text-card-foreground">
                  {booking.customer?.name ?? "—"}
                </td>
                <td className="py-3 pr-4 text-muted-foreground">
                  {booking.service?.title ?? "—"}
                </td>
                <td className="py-3 pr-4">
                  <Badge tone={statusConfig.tone} size="sm">
                    {statusConfig.label}
                  </Badge>
                </td>
                <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                  {DATE_FORMAT.format(new Date(booking.scheduledAt))}
                </td>
                {showAmount && (
                  <td className="py-3 pr-4 text-right font-medium text-card-foreground tabular-nums">
                    {booking.service?.price ? CURRENCY_FORMAT.format(Number(booking.service.price)) : "—"}
                  </td>
                )}
                <td className="py-3 pl-4">
                  <BookingStatusAction bookingId={booking.id} status={booking.status} accessToken={accessToken} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
