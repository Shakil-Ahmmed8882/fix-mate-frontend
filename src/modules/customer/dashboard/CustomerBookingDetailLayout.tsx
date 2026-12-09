"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";
import { CustomerBookingDetailSection } from "./sections/CustomerBookingDetailSection";

interface CustomerBookingDetailLayoutProps {
  bookingId: string;
}

export function CustomerBookingDetailLayout({ bookingId }: CustomerBookingDetailLayoutProps) {
  const profileQuery = useMyProfileQuery();
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Booking detail"
      brand={{ label: "FixMate" }}
    >
      <CustomerBookingDetailSection bookingId={bookingId} />
    </AppDashboardShell>
  );
}
