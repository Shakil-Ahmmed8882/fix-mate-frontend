"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { TECHNICIAN_NAV } from "./technician.navigation";
import { TechnicianOverviewSection } from "./sections/TechnicianOverviewSection";

interface TechnicianDashboardLayoutProps {
  accessToken: string | null;
}

export function TechnicianDashboardLayout({ accessToken }: TechnicianDashboardLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={TECHNICIAN_NAV}
      role="TECHNICIAN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Overview"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, customers"
      notificationCount={2}
    >
      <TechnicianOverviewSection accessToken={accessToken} />
    </AppDashboardShell>
  );
}
