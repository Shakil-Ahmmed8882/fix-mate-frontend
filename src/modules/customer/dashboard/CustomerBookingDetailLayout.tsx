"use client";

import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import { CUSTOMER_NAV } from "./customer.navigation";
import { CustomerBookingDetailSection } from "./sections/CustomerBookingDetailSection";

interface CustomerBookingDetailLayoutProps {
  bookingId: string;
  accessToken: string | null;
}

export function CustomerBookingDetailLayout({
  bookingId,
  accessToken,
}: CustomerBookingDetailLayoutProps) {
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={CUSTOMER_NAV}
      role="CUSTOMER"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Booking detail"
      brand={{ label: "FixMate" }}
    >
      <CustomerBookingDetailSection bookingId={bookingId} accessToken={accessToken} />
    </AppDashboardShell>
  );
}
