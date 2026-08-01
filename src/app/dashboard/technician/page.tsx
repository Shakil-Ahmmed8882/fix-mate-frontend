import { TechnicianDashboardLayout } from "@/modules/technician/dashboard/TechnicianDashboardLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function TechnicianDashboardPage() {
  const session = await getCurrentSession();
  return <TechnicianDashboardLayout accessToken={session?.accessToken ?? null} />;
}
