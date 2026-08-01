import { TechnicianProfileLayout } from "@/modules/technician/dashboard/TechnicianProfileLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function TechnicianProfilePage() {
  const session = await getCurrentSession();
  return <TechnicianProfileLayout technicianId={session?.userId ?? null} accessToken={session?.accessToken ?? null} />;
}
