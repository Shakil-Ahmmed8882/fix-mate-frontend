import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";
import { PaymentOutcomeCard } from "./components/PaymentOutcomeCard";

export function PaymentSuccessLayout() {
  return (
    <PaymentOutcomeCard
      docketNo="Confirmed"
      eyebrow="Payment received"
      eyebrowColor="success"
      icon={<CheckCircle2 className="size-8" aria-hidden="true" />}
      iconColor="success"
      title="You're all set"
      description="Your technician has been notified. You can track this job from your dashboard."
    >
      <Link
        href="/dashboard/customer/bookings"
        className={cn(baseButtonVariants({ fullWidth: true }))}
      >
        View booking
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
