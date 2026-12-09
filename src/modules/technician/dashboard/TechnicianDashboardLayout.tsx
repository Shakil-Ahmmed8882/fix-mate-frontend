"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { TECHNICIAN_NAV } from "./technician.navigation";
import { TechnicianOverviewSection } from "./sections/TechnicianOverviewSection";

export function TechnicianDashboardLayout() {
  const profileQuery = useMyProfileQuery();
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={TECHNICIAN_NAV}
      role="TECHNICIAN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Overview"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, customers"
    >
      <TechnicianOverviewSection name={user?.name} technicianId={user?.id ?? null} />
    </AppDashboardShell>
  );
}
