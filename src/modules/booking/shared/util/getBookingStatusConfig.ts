import type { BadgeProps } from "@/design-system/feedback/badge/Badge";
import type { BookingStatus } from "@/modules/booking/shared/types/booking.types";

interface BookingStatusConfig {
  label: string;
  tone: NonNullable<BadgeProps["tone"]>;
}

const STATUS_CONFIG: Record<BookingStatus, BookingStatusConfig> = {
  REQUESTED: { label: "Requested", tone: "warning" },
  ACCEPTED: { label: "Accepted", tone: "info" },
  PAID: { label: "Paid", tone: "info" },
  IN_PROGRESS: { label: "In progress", tone: "success" },
  COMPLETED: { label: "Completed", tone: "neutral" },
  DECLINED: { label: "Declined", tone: "danger" },
  CANCELLED: { label: "Cancelled", tone: "danger" },
};

const FALLBACK_STATUS_CONFIG: BookingStatusConfig = { label: "Unknown", tone: "neutral" };

export function getBookingStatusConfig(status: BookingStatus): BookingStatusConfig {
  return STATUS_CONFIG[status] ?? FALLBACK_STATUS_CONFIG;
}
