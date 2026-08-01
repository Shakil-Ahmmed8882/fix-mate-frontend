import { CustomerDashboardLayout } from "@/modules/customer/dashboard/CustomerDashboardLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function CustomerDashboardPage() {
  const session = await getCurrentSession();
  return <CustomerDashboardLayout accessToken={session?.accessToken ?? null} />;
}
