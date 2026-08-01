"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { ADMIN_NAV } from "./admin.navigation";
import { AdminUsersSection } from "./sections/AdminUsersSection";

interface AdminUsersLayoutProps {
  accessToken: string | null;
}

export function AdminUsersLayout({ accessToken }: AdminUsersLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={ADMIN_NAV}
      role="ADMIN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Users"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, users, technicians"
      notificationCount={3}
    >
      <div className="flex flex-col gap-6">
        <AdminUsersSection accessToken={accessToken} />
      </div>
    </AppDashboardShell>
  );
}
