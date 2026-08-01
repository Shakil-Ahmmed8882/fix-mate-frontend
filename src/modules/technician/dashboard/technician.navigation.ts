import { LayoutDashboard, UserCog, CalendarClock, Wrench, Inbox } from "lucide-react";
import type { NavItem } from "@/design-system/dashboard/navigation/navigation.type";
import type { DashboardRole } from "@/modules/dashboard/shared/types/dashboard.types";

export const TECHNICIAN_NAV: NavItem<DashboardRole>[] = [
  {
    label: "Overview",
    href: "/dashboard/technician",
    icon: LayoutDashboard,
    roles: ["TECHNICIAN"],
  },
  {
    label: "Incoming Bookings",
    href: "/dashboard/technician/bookings",
    icon: Inbox,
    roles: ["TECHNICIAN"],
  },
  {
    label: "Profile",
    href: "/dashboard/technician/profile",
    icon: UserCog,
    roles: ["TECHNICIAN"],
  },
  {
    label: "Availability",
    href: "/dashboard/technician/availability",
    icon: CalendarClock,
    roles: ["TECHNICIAN"],
  },
  {
    label: "Service Listings",
    href: "/dashboard/technician/services",
    icon: Wrench,
    roles: ["TECHNICIAN"],
  },
];
