import type { BarChartDatum } from "@/design-system/chart/bar/BarChart";
import type { DonutChartDatum } from "@/design-system/chart/donut/DonutChart";
import type { AdminBookingListItem } from "../services/queries/admin-booking.service";

const CHART_TONES: DonutChartDatum["tone"][] = ["chart-1", "chart-2", "chart-3"];
const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short" });
const TREND_MONTHS = 7;

export interface TopTechnicianRow {
  name: string;
  completedJobs: number;
}

function bookingRevenue(booking: AdminBookingListItem): number {
  return booking.service?.price ? Number(booking.service.price) : 0;
}

export function getBookingsTrend(bookings: AdminBookingListItem[]): BarChartDatum[] {
  const now = new Date();
  const months: { key: string; label: string; total: number }[] = [];

  for (let offset = TREND_MONTHS - 1; offset >= 0; offset--) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    months.push({ key: `${date.getFullYear()}-${date.getMonth()}`, label: MONTH_FORMAT.format(date), total: 0 });
  }

  for (const booking of bookings) {
    const createdAt = new Date(booking.createdAt);
    const key = `${createdAt.getFullYear()}-${createdAt.getMonth()}`;
    const month = months.find((entry) => entry.key === key);
    if (month) month.total += bookingRevenue(booking);
  }

  return months.map((month) => ({ label: month.label, value: Math.round(month.total) }));
}

export function getCategorySplit(bookings: AdminBookingListItem[]): DonutChartDatum[] {
  const counts = new Map<string, number>();

  for (const booking of bookings) {
    const categoryName = booking.service?.category?.name ?? "Uncategorized";
    counts.set(categoryName, (counts.get(categoryName) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([label, value], index) => ({
      label,
      value,
      tone: CHART_TONES[index % CHART_TONES.length],
    }));
}

export function getTopTechnicians(bookings: AdminBookingListItem[], limit = 4): TopTechnicianRow[] {
  const counts = new Map<string, number>();

  for (const booking of bookings) {
    if (booking.status !== "COMPLETED" || !booking.technician) continue;
    counts.set(booking.technician.name, (counts.get(booking.technician.name) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, completedJobs]) => ({ name, completedJobs }));
}

export function getTotalRevenue(bookings: AdminBookingListItem[]): number {
  return bookings
    .filter((booking) => booking.status === "COMPLETED" || booking.status === "PAID" || booking.status === "IN_PROGRESS")
    .reduce((sum, booking) => sum + bookingRevenue(booking), 0);
}

export function countActiveTechnicians(bookings: AdminBookingListItem[]): number {
  const technicianIds = new Set(bookings.map((booking) => booking.technicianId));
  return technicianIds.size;
}
