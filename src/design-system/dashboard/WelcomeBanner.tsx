import Link from "next/link";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import type { BookingStatus } from "@/modules/booking/shared/types/booking.types";
import { getBookingStatusConfig } from "@/modules/booking/shared/util/getBookingStatusConfig";
import { cn } from "@/lib/utils";

const DECORATIVE_STATUSES: BookingStatus[] = ["PAID", "ACCEPTED", "REQUESTED"];
const STATUS_DOT_CLASSES: Record<BookingStatus, string> = {
  REQUESTED: "bg-warning",
  ACCEPTED: "bg-info",
  DECLINED: "bg-danger",
  PAID: "bg-info",
  IN_PROGRESS: "bg-success",
  COMPLETED: "bg-muted-foreground",
  CANCELLED: "bg-danger",
};

interface WelcomeBannerProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

export function WelcomeBanner({ title, description, actionLabel, actionHref }: WelcomeBannerProps) {
  return (
    <section className="relative mb-6 h-[348px] overflow-hidden rounded-[18px] border border-border bg-card">
      <div className="hero-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 max-w-[520px] px-7 py-[34px] sm:px-10">
        <h1 className="font-display text-[32px] leading-tight font-extrabold tracking-[-0.04em] text-foreground sm:text-[36px]">
          {title}
        </h1>
        <p className="mt-2 mb-5 text-[15px] text-muted-foreground">{description}</p>
        <Link
          href={actionHref}
          className={cn(baseButtonVariants({ size: "sm" }), "h-9 rounded-lg px-4 text-sm font-semibold")}
        >
          {actionLabel}
        </Link>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        {DECORATIVE_STATUSES.map((status, index) => {
          const statusConfig = getBookingStatusConfig(status);

          return (
            <div
              key={status}
              className="absolute right-0 top-10 h-[230px] w-[140px] rounded-xl border border-border bg-card p-3 shadow-card"
              style={{
                right: `${60 + (2 - index) * 150}px`,
                transform: `rotate(${(index - 1) * 4}deg)`,
              }}
            >
              <div className="flex items-center gap-2 text-[11px] font-bold text-card-foreground">
                <span className={cn("size-2 rounded-full", STATUS_DOT_CLASSES[status])} />
                {statusConfig.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
