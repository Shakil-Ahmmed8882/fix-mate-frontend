"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";
import { CustomerReviewsSection } from "./sections/CustomerReviewsSection";

export function CustomerReviewsLayout() {
  const profileQuery = useMyProfileQuery();
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Reviews"
      brand={{ label: "FixMate" }}
    >
      <CustomerReviewsSection />
    </AppDashboardShell>
  );
}
