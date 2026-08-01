import type { BarChartDatum } from "@/design-system/chart/bar/BarChart";
import type { DonutChartDatum } from "@/design-system/chart/donut/DonutChart";
import type { TechnicianBookingListItem } from "@/modules/booking/shared/types/booking.types";

const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short" });
const TREND_MONTHS = 7;

const JOB_STATUS_TONE: Record<string, DonutChartDatum["tone"]> = {
  Completed: "chart-1",
  "In progress": "chart-2",
  Requested: "chart-3",
};

function bookingRevenue(booking: TechnicianBookingListItem): number {
  return booking.service?.price ? Number(booking.service.price) : 0;
}

export function getEarningsTrend(bookings: TechnicianBookingListItem[]): BarChartDatum[] {
  const now = new Date();
  const months: { key: string; label: string; total: number }[] = [];

  for (let offset = TREND_MONTHS - 1; offset >= 0; offset--) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    months.push({ key: `${date.getFullYear()}-${date.getMonth()}`, label: MONTH_FORMAT.format(date), total: 0 });
  }

  for (const booking of bookings) {
    if (booking.status !== "COMPLETED" && booking.status !== "PAID" && booking.status !== "IN_PROGRESS") continue;
    const createdAt = new Date(booking.createdAt);
    const key = `${createdAt.getFullYear()}-${createdAt.getMonth()}`;
    const month = months.find((entry) => entry.key === key);
    if (month) month.total += bookingRevenue(booking);
  }

  return months.map((month) => ({ label: month.label, value: Math.round(month.total) }));
}

export function getJobSplit(bookings: TechnicianBookingListItem[]): DonutChartDatum[] {
  const counts = { Completed: 0, "In progress": 0, Requested: 0 };

  for (const booking of bookings) {
    if (booking.status === "COMPLETED") counts.Completed += 1;
    else if (booking.status === "IN_PROGRESS") counts["In progress"] += 1;
    else if (booking.status === "REQUESTED") counts.Requested += 1;
  }

  return (Object.entries(counts) as [keyof typeof counts, number][])
    .filter(([, value]) => value > 0)
    .map(([label, value]) => ({ label, value, tone: JOB_STATUS_TONE[label] }));
}

export function getJobsCompletedCount(bookings: TechnicianBookingListItem[]): number {
  return bookings.filter((booking) => booking.status === "COMPLETED").length;
}

export function getEarningsThisMonth(bookings: TechnicianBookingListItem[]): number {
  const now = new Date();

  return bookings
    .filter((booking) => {
      if (booking.status !== "COMPLETED" && booking.status !== "PAID" && booking.status !== "IN_PROGRESS") return false;
      const createdAt = new Date(booking.createdAt);
      return createdAt.getFullYear() === now.getFullYear() && createdAt.getMonth() === now.getMonth();
    })
    .reduce((sum, booking) => sum + bookingRevenue(booking), 0);
}

export function getPendingRequestsCount(bookings: TechnicianBookingListItem[]): number {
  return bookings.filter((booking) => booking.status === "REQUESTED").length;
}
