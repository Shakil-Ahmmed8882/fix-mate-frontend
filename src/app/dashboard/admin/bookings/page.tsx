import { AdminBookingsLayout } from "@/modules/admin/dashboard/AdminBookingsLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function AdminBookingsPage() {
  const session = await getCurrentSession();
  return <AdminBookingsLayout accessToken={session?.accessToken ?? null} />;
}
