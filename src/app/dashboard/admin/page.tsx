import { AdminDashboardLayout } from "@/modules/admin/dashboard/AdminDashboardLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function AdminDashboardPage() {
  const session = await getCurrentSession();
  return <AdminDashboardLayout accessToken={session?.accessToken ?? null} />;
}
