"use client";

import type { ReactNode } from "react";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { cn } from "@/lib/utils";
import { SidebarContextProvider } from "./sidebar/provider/SidebarContext";
import { useSidebarContextHelper } from "./sidebar/provider/useSidebarContextHelper";
import { DashboardSidebar } from "./sidebar/DashboardSidebar";
import { DashboardTopbar } from "./topbar/DashboardTopbar";
import type { UserMenuUser } from "./topbar/UserMenu";
import type { NavItem } from "./navigation/navigation.type";

interface DashboardShellProps<Role extends string> {
  nav: NavItem<Role>[];
  role: Role;
  user: UserMenuUser;
  title?: ReactNode;
  brand?: { label: string; href?: string };
  onSignOut?: () => void;
  searchPlaceholder?: string;
  notificationCount?: number;
  sidebarWidth?: "default" | "compact";
  contentClassName?: string;
  wideSearch?: boolean;
  children: ReactNode;
}

export function DashboardShell<Role extends string>(props: DashboardShellProps<Role>) {
  const {
    nav,
    role,
    user,
    title,
    brand,
    onSignOut,
    searchPlaceholder,
    notificationCount,
    sidebarWidth,
    contentClassName,
    wideSearch,
    children,
  } = props;
  const sidebarControls = useSidebarContextHelper();

  return (
    <SidebarContextProvider value={sidebarControls}>
      <div className="flex min-h-screen justify-center bg-background">
        <div className="flex w-full max-w-360">
          <DashboardSidebar nav={nav} role={role} brand={brand} width={sidebarWidth} />

          <div className="flex min-w-0 flex-1 flex-col">
            <DashboardTopbar
              title={title}
              user={user}
              onSignOut={onSignOut}
              searchPlaceholder={searchPlaceholder}
              notificationCount={notificationCount}
              wideSearch={wideSearch}
            />

            <main className={cn("flex-1 px-6 py-8 lg:px-10", contentClassName)}>
              <SectionErrorBoundary sectionName="Dashboard content">{children}</SectionErrorBoundary>
            </main>
          </div>
        </div>
      </div>
    </SidebarContextProvider>
  );
}
