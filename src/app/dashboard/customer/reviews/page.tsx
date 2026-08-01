import { CustomerReviewsLayout } from "@/modules/customer/dashboard/CustomerReviewsLayout";
import { getCurrentSession } from "@/modules/auth/shared/services/session.actions";

export default async function CustomerReviewsPage() {
  const session = await getCurrentSession();
  return <CustomerReviewsLayout accessToken={session?.accessToken ?? null} />;
}
