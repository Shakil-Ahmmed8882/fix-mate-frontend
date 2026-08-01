import { AdminUsersLayout } from "@/modules/admin/dashboard/AdminUsersLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function AdminUsersPage() {
  const session = await getCurrentSession();
  return <AdminUsersLayout accessToken={session?.accessToken ?? null} />;
}
