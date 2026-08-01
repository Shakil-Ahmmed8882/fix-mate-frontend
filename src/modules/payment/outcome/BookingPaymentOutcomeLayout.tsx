import Link from "next/link";
import { CheckCircle2, CircleSlash2 } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";
import { PaymentOutcomeCard } from "./components/PaymentOutcomeCard";

interface BookingPaymentOutcomeLayoutProps {
  bookingId: string;
  outcome: "success" | "cancel";
}

/**
 * Landing spot for a Stripe redirect shaped like `/bookings/:id?payment=success|cancel` —
 * the backend's checkout session still points here rather than `/payment/success`, so this
 * route exists to catch that redirect and forward into the real dashboard, instead of 404ing.
 */
export function BookingPaymentOutcomeLayout({ bookingId, outcome }: BookingPaymentOutcomeLayoutProps) {
  const bookingHref = `/dashboard/customer/bookings/${bookingId}`;

  if (outcome === "cancel") {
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
        <Link href={bookingHref} className={cn(baseButtonVariants({ fullWidth: true }))}>
          Retry payment
        </Link>
        <Link href="/" className={cn(baseButtonVariants({ intent: "ghost", fullWidth: true }))}>
          Back to home
        </Link>
      </PaymentOutcomeCard>
    );
  }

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
      <Link href={bookingHref} className={cn(baseButtonVariants({ fullWidth: true }))}>
        View booking
      </Link>
      <Link href="/" className={cn(baseButtonVariants({ intent: "ghost", fullWidth: true }))}>
        Back to home
      </Link>
    </PaymentOutcomeCard>
  );
}
