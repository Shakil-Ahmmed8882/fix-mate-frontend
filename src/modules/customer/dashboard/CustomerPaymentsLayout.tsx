"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";
import { CustomerPaymentsSection } from "./sections/CustomerPaymentsSection";

interface CustomerPaymentsLayoutProps {
  accessToken: string | null;
}

export function CustomerPaymentsLayout({ accessToken }: CustomerPaymentsLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Payments"
      brand={{ label: "FixMate" }}
    >
      <CustomerPaymentsSection accessToken={accessToken} />
    </AppDashboardShell>
  );
}
