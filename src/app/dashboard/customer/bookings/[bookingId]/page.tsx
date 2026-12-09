import { CustomerBookingDetailLayout } from "@/modules/customer/dashboard/CustomerBookingDetailLayout";

export default async function CustomerBookingDetailPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  return <CustomerBookingDetailLayout bookingId={bookingId} />;
}
