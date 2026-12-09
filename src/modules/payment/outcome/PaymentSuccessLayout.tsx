import { BookingPaymentOutcomeLayout } from "./BookingPaymentOutcomeLayout";

export function PaymentSuccessLayout({ bookingId }: { bookingId?: string }) {
  return <BookingPaymentOutcomeLayout bookingId={bookingId} outcome="success" />;
}
