"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { Drawer } from "@/design-system/overlay/drawer/Drawer";
import { resolveNavForRole } from "../navigation/resolveNavForRole";
import { getActiveNavHref } from "../util/getActiveNavHref";
import { useSidebarSelector } from "./provider/SidebarContext";
import { SidebarNavItem } from "./SidebarNavItem";
import { SidebarNavGroup } from "./SidebarNavGroup";
import type { NavItem } from "../navigation/navigation.type";

interface DashboardSidebarProps<Role extends string> {
  nav: NavItem<Role>[];
  role: Role;
  brand?: { label: string; href?: string };
  width?: "default" | "compact";
}

function NavList<Role extends string>({
  items,
  collapsed,
  onNavigate,
}: {
  items: NavItem<Role>[];
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const activeHref = getActiveNavHref(pathname, items);

  return (
    <nav className="flex flex-col gap-0.5 px-3">
      {items.map((item) =>
        item.children ? (
          <SidebarNavGroup
            key={item.href}
            item={item}
            activeHref={activeHref}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ) : (
          <SidebarNavItem
            key={item.href}
            item={item}
            activeHref={activeHref}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ),
      )}
    </nav>
  );
}

function SidebarBrand({ label, href, collapsed }: { label: string; href: string; collapsed: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex h-16 shrink-0 items-center gap-2 px-7 transition-opacity hover:opacity-80",
        collapsed && "justify-center px-0",
      )}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Wrench className="size-4" aria-hidden="true" />
      </span>
      {!collapsed && (
        <span className="truncate font-display text-lg font-semibold tracking-tight text-sidebar-foreground">
          {label}
        </span>
      )}
    </Link>
  );
}

export function DashboardSidebar<Role extends string>(props: DashboardSidebarProps<Role>) {
  const { nav, role, brand, width = "default" } = props;
  const { collapsed, toggleCollapsed, mobileOpen, closeMobile } = useSidebarSelector();
  const visibleNav = resolveNavForRole(nav, role);
  const brandLabel = brand?.label ?? "Dashboard";
  const brandHref = brand?.href ?? "/";
  let sidebarSize = "w-64";
  if (collapsed) sidebarSize = "w-18";
  if (!collapsed && width === "compact") sidebarSize = "w-60";

  return (
    <>
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 md:flex",
          sidebarSize,
        )}
      >
        <SidebarBrand label={brandLabel} href={brandHref} collapsed={collapsed} />

        <div className="flex-1 overflow-y-auto py-2 scrollbar-none">
          <NavList items={visibleNav} collapsed={collapsed} />
        </div>

        <div className="border-t border-sidebar-border p-3">
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "flex w-full cursor-pointer items-center justify-center gap-2 rounded-md py-2 text-sm font-medium text-sidebar-foreground/70",
              "transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="size-[18px]" aria-hidden="true" />
            ) : (
              <>
                <PanelLeftClose className="size-[18px]" aria-hidden="true" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>

      <Drawer isOpen={mobileOpen} onClose={closeMobile} position="left" aria-label="Dashboard navigation">
        <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
          <SidebarBrand label={brandLabel} href={brandHref} collapsed={false} />
          <div className="flex-1 overflow-y-auto py-2 scrollbar-none">
            <NavList items={visibleNav} collapsed={false} onNavigate={closeMobile} />
          </div>
        </div>
      </Drawer>
    </>
  );
}
