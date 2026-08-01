import { LayoutDashboard, Users, ClipboardList, Tags } from "lucide-react";
import type { NavItem } from "@/design-system/dashboard/navigation/navigation.type";
import type { DashboardRole } from "@/modules/dashboard/shared/types/dashboard.types";

export const ADMIN_NAV: NavItem<DashboardRole>[] = [
  {
    label: "Overview",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
    roles: ["ADMIN"],
  },
  {
    label: "Users",
    href: "/dashboard/admin/users",
    icon: Users,
    roles: ["ADMIN"],
  },
  {
    label: "Bookings",
    href: "/dashboard/admin/bookings",
    icon: ClipboardList,
    roles: ["ADMIN"],
  },
  {
    label: "Categories",
    href: "/dashboard/admin/categories",
    icon: Tags,
    roles: ["ADMIN"],
  },
];
