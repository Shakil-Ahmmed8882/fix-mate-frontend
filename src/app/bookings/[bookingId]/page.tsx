import { BookingPaymentOutcomeLayout } from "@/modules/payment/outcome/BookingPaymentOutcomeLayout";

export default async function BookingPaymentOutcomePage({
  params,
  searchParams,
}: {
  params: Promise<{ bookingId: string }>;
  searchParams: Promise<{ payment?: string }>;
}) {
  const { bookingId } = await params;
  const { payment } = await searchParams;
  const outcome = payment === "cancel" ? "cancel" : "success";

  return <BookingPaymentOutcomeLayout bookingId={bookingId} outcome={outcome} />;
}
