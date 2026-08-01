import { CustomerBookingsLayout } from "@/modules/customer/dashboard/CustomerBookingsLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function CustomerBookingsPage() {
  const session = await getCurrentSession();
  return <CustomerBookingsLayout accessToken={session?.accessToken ?? null} />;
}
