"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { ADMIN_NAV } from "./admin.navigation";
import { AdminCategoriesSection } from "./sections/AdminCategoriesSection";

interface CategoriesLayoutProps {
  accessToken: string | null;
}

export function CategoriesLayout({ accessToken }: CategoriesLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={ADMIN_NAV}
      role="ADMIN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Categories"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, users, technicians"
      notificationCount={3}
    >
      <AdminCategoriesSection accessToken={accessToken} />
    </AppDashboardShell>
  );
}
