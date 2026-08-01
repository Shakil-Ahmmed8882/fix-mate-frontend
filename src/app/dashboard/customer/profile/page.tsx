import { CustomerProfileLayout } from "@/modules/customer/dashboard/CustomerProfileLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function CustomerProfilePage() {
  const session = await getCurrentSession();
  return <CustomerProfileLayout accessToken={session?.accessToken ?? null} />;
}
