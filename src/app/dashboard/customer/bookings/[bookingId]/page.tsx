import { CustomerBookingDetailLayout } from "@/modules/customer/dashboard/CustomerBookingDetailLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function CustomerBookingDetailPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  const session = await getCurrentSession();
  return (
    <CustomerBookingDetailLayout
      bookingId={bookingId}
      accessToken={session?.accessToken ?? null}
    />
  );
}
