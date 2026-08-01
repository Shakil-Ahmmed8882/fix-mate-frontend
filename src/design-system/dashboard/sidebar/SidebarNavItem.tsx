"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/design-system/overlay/tooltip/Tooltip";
import { Badge } from "@/design-system/feedback/badge/Badge";
import type { NavItem } from "../navigation/navigation.type";

interface SidebarNavItemProps<Role extends string> {
  item: NavItem<Role>;
  /** The single href resolved as active across the whole nav tree (see `getActiveNavHref`). */
  activeHref: string | null;
  collapsed: boolean;
  onNavigate?: () => void;
  indent?: boolean;
}

export function SidebarNavItem<Role extends string>(props: SidebarNavItemProps<Role>) {
  const { item, activeHref, collapsed, onNavigate, indent = false } = props;
  const isActive = item.href === activeHref;
  const Icon = item.icon;

  const row = (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
        isActive && "bg-sidebar-accent text-sidebar-foreground",
        collapsed && "justify-center px-0",
        indent && !collapsed && "pl-9",
      )}
    >
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-primary"
        />
      )}

      <Icon className="size-[18px] shrink-0" aria-hidden="true" />

      {!collapsed && (
        <>
          <span className="truncate">{item.label}</span>
          {item.badge !== undefined && (
            <Badge tone="primary" size="sm" className="ml-auto">
              {item.badge}
            </Badge>
          )}
        </>
      )}
    </Link>
  );

  if (!collapsed) return row;
  return (
    <Tooltip label={item.label} side="right">
      {row}
    </Tooltip>
  );
}
