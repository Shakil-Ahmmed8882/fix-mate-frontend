import Link from "next/link";
import { MessageSquareText } from "lucide-react";
import { DashboardSectionPlaceholder } from "@/modules/dashboard/shared/component/DashboardSectionPlaceholder";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";

export function CustomerReviewsSection() {
  return (
    <div className="flex flex-col gap-5">
      <DashboardSectionPlaceholder
        eyebrow="Docket — Reviews"
        title="Reviews are left from a completed booking"
        description="Once a technician marks your booking as completed, open it from your bookings list to rate the work and leave a comment."
        icon={<MessageSquareText className="size-6" aria-hidden="true" />}
      />
      <Link
        href="/dashboard/customer/bookings"
        className={cn(baseButtonVariants({ fullWidth: false }), "mx-auto")}
      >
        Go to your bookings
      </Link>
    </div>
  );
}
