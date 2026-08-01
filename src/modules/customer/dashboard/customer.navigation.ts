import { LayoutDashboard, CalendarCheck, CreditCard, Star, UserCog } from "lucide-react";
import type { NavItem } from "@/design-system/dashboard/navigation/navigation.type";
import type { DashboardRole } from "@/modules/dashboard/shared/types/dashboard.types";

export const CUSTOMER_NAV: NavItem<DashboardRole>[] = [
  {
    label: "Overview",
    href: "/dashboard/customer",
    icon: LayoutDashboard,
    roles: ["CUSTOMER"],
  },
  {
    label: "Bookings",
    href: "/dashboard/customer/bookings",
    icon: CalendarCheck,
    roles: ["CUSTOMER"],
  },
  {
    label: "Payments",
    href: "/dashboard/customer/payments",
    icon: CreditCard,
    roles: ["CUSTOMER"],
  },
  {
    label: "Reviews",
    href: "/dashboard/customer/reviews",
    icon: Star,
    roles: ["CUSTOMER"],
  },
  {
    label: "Profile",
    href: "/dashboard/customer/profile",
    icon: UserCog,
    roles: ["CUSTOMER"],
  },
];
