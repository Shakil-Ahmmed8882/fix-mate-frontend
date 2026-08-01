"use client";

import { useState } from "react";
import { AppDashboardShell } from "@/modules/dashboard/shared/component/AppDashboardShell";
import { useMyProfileQuery } from "@/modules/auth/shared/services/auth.service.hooks";
import type { BookingStatus } from "@/modules/booking/shared/types/booking.types";
import { TECHNICIAN_NAV } from "./technician.navigation";
import { TechnicianBookingsSection } from "./sections/TechnicianBookingsSection";

interface TechnicianBookingsLayoutProps {
  accessToken: string | null;
}

export function TechnicianBookingsLayout({ accessToken }: TechnicianBookingsLayoutProps) {
  const [status, setStatus] = useState<BookingStatus | "ALL">("ALL");
  const [page, setPage] = useState(1);
  const profileQuery = useMyProfileQuery(accessToken);
  const user = profileQuery.data;

  return (
    <AppDashboardShell
      nav={TECHNICIAN_NAV}
      role="TECHNICIAN"
      user={{ name: user?.name ?? "", email: user?.email }}
      title="Incoming Bookings"
      brand={{ label: "FixMate" }}
      searchPlaceholder="Search bookings, customers"
      notificationCount={2}
    >
      <TechnicianBookingsSection
        accessToken={accessToken}
        status={status}
        onStatusChange={setStatus}
        page={page}
        onPageChange={setPage}
      />
    </AppDashboardShell>
  );
}
