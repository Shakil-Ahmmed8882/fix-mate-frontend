import { PaymentSuccessLayout } from "@/modules/payment/outcome/PaymentSuccessLayout";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ bookingId?: string }>;
}) {
  const { bookingId } = await searchParams;
  return <PaymentSuccessLayout bookingId={bookingId} />;
}
