"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";
import { CustomerProfileSection } from "./sections/CustomerProfileSection";

interface CustomerProfileLayoutProps {
  accessToken: string | null;
}

export function CustomerProfileLayout({ accessToken }: CustomerProfileLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Profile"
      brand={{ label: "FixMate" }}
    >
      <CustomerProfileSection accessToken={accessToken} />
    </AppDashboardShell>
  );
}
