"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { ADMIN_NAV } from "./admin.navigation";
import { AdminBookingsSection } from "./sections/AdminBookingsSection";

interface AdminBookingsLayoutProps {
  accessToken: string | null;
}

export function AdminBookingsLayout({ accessToken }: AdminBookingsLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={ADMIN_NAV}
      role="ADMIN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Bookings"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, users, technicians"
      notificationCount={3}
    >
      <AdminBookingsSection accessToken={accessToken} />
    </AppDashboardShell>
  );
}
