import Link from "next/link";
import { CircleSlash2 } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";
import { PaymentOutcomeCard } from "./components/PaymentOutcomeCard";

export function PaymentCancelLayout() {
  return (
    <PaymentOutcomeCard
      docketNo="Not completed"
      eyebrow="Payment not completed"
      eyebrowColor="warning"
      icon={<CircleSlash2 className="size-8" aria-hidden="true" />}
      iconColor="warning"
      title="No charge was made"
      description="Your card wasn't charged and your booking is still waiting. You can retry payment whenever you're ready."
    >
      <Link
        href="/dashboard/customer/bookings"
        className={cn(baseButtonVariants({ fullWidth: true }))}
      >
        Retry payment
      </Link>
      <Link
        href="/"
        className={cn(baseButtonVariants({ intent: "ghost", fullWidth: true }))}
      >
        Back to home
      </Link>
    </PaymentOutcomeCard>
  );
}
