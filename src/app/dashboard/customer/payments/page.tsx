import { CustomerPaymentsLayout } from "@/modules/customer/dashboard/CustomerPaymentsLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function CustomerPaymentsPage() {
  const session = await getCurrentSession();
  return <CustomerPaymentsLayout accessToken={session?.accessToken ?? null} />;
}
