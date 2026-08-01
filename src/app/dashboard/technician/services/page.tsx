import { TechnicianServicesLayout } from "@/modules/technician/dashboard/TechnicianServicesLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function TechnicianServicesPage() {
  const session = await getCurrentSession();
  return (
    <TechnicianServicesLayout
      technicianId={session?.userId ?? null}
      accessToken={session?.accessToken ?? null}
    />
  );
}
