"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { ADMIN_NAV } from "./admin.navigation";
import { AdminOverviewSection } from "./sections/AdminOverviewSection";

export function AdminDashboardLayout() {
  const profileQuery = useMyProfileQuery();
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={ADMIN_NAV}
      role="ADMIN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Overview"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, users, technicians"
      sidebarWidth="compact"
      contentClassName="px-6 py-6 lg:px-8"
      wideSearch
    >
      <AdminOverviewSection />
    </AppDashboardShell>
  );
}
