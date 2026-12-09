import { BookingPaymentOutcomeLayout } from "./BookingPaymentOutcomeLayout";

export function PaymentCancelLayout({ bookingId }: { bookingId?: string }) {
  return <BookingPaymentOutcomeLayout bookingId={bookingId} outcome="cancel" />;
}
