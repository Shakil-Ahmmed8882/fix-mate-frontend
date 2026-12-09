"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";
import { CustomerOverviewSection } from "./sections/CustomerOverviewSection";

export function CustomerDashboardLayout() {
  const profileQuery = useMyProfileQuery();
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Overview"
      brand={{ label: "FixMate" }}
      contentClassName="px-6 py-7 lg:px-9"
    >
      <CustomerOverviewSection name={user?.name} />
    </AppDashboardShell>
  );
}
