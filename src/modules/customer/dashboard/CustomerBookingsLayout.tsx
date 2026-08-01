"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";
import { CustomerBookingsSection } from "./sections/CustomerBookingsSection";

interface CustomerBookingsLayoutProps {
  accessToken: string | null;
}

export function CustomerBookingsLayout({ accessToken }: CustomerBookingsLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Bookings"
      brand={{ label: "FixMate" }}
    >
      <CustomerBookingsSection accessToken={accessToken} />
    </AppDashboardShell>
  );
}
