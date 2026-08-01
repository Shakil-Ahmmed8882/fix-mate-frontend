import { TechnicianProfileLayout } from "@/modules/technician/profile/TechnicianProfileLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

interface TechnicianProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function TechnicianProfilePage({ params }: TechnicianProfilePageProps) {
  const { id } = await params;
  const session = await getCurrentSession();
  return <TechnicianProfileLayout technicianId={id} accessToken={session?.accessToken ?? null} />;
}
