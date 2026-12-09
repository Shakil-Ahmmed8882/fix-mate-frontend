"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { ADMIN_NAV } from "./admin.navigation";
import { AdminBookingsSection } from "./sections/AdminBookingsSection";

export function AdminBookingsLayout() {
  const profileQuery = useMyProfileQuery();
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={ADMIN_NAV}
      role="ADMIN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Bookings"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, users, technicians"
    >
      <AdminBookingsSection />
    </AppDashboardShell>
  );
}
