"use client";

import { CalendarCheck } from "lucide-react";
import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { DashboardSectionPlaceholder } from "@/modules/dashboard/shared/component/DashboardSectionPlaceholder";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";

interface CustomerDashboardLayoutProps {
  accessToken: string | null;
}

export function CustomerDashboardLayout({ accessToken }: CustomerDashboardLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Overview"
      brand={{ label: "FixMate" }}
    >
      <DashboardSectionPlaceholder
        eyebrow="Docket — Customer Overview"
        title="Your bookings will show up here"
        description="Once you request a service, track its status — accepted, paid, in progress, completed — right from this page."
        icon={<CalendarCheck className="size-6" aria-hidden="true" />}
      />
    </AppDashboardShell>
  );
}
