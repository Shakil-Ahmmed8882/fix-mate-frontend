import { TechnicianAvailabilityLayout } from "@/modules/technician/dashboard/TechnicianAvailabilityLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function TechnicianAvailabilityPage() {
  const session = await getCurrentSession();
  return (
    <TechnicianAvailabilityLayout
      technicianId={session?.userId ?? null}
      accessToken={session?.accessToken ?? null}
    />
  );
}
