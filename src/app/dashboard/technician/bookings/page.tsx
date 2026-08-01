import { TechnicianBookingsLayout } from "@/modules/technician/dashboard/TechnicianBookingsLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function TechnicianBookingsPage() {
  const session = await getCurrentSession();
  return <TechnicianBookingsLayout accessToken={session?.accessToken ?? null} />;
}
