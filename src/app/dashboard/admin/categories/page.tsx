import { CategoriesLayout } from "@/modules/admin/dashboard/CategoriesLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function AdminCategoriesPage() {
  const session = await getCurrentSession();
  return <CategoriesLayout accessToken={session?.accessToken ?? null} />;
}
