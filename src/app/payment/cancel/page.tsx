import { PaymentCancelLayout } from "@/modules/payment/outcome/PaymentCancelLayout";

export default async function PaymentCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ bookingId?: string }>;
}) {
  const { bookingId } = await searchParams;
  return <PaymentCancelLayout bookingId={bookingId} />;
}
