"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/design-system/overlay/tooltip/Tooltip";
import { SidebarNavItem } from "./SidebarNavItem";
import type { NavItem } from "../navigation/navigation.type";

interface SidebarNavGroupProps<Role extends string> {
  item: NavItem<Role>;
  /** The single href resolved as active across the whole nav tree (see `getActiveNavHref`). */
  activeHref: string | null;
  collapsed: boolean;
  onNavigate?: () => void;
}

export function SidebarNavGroup<Role extends string>(props: SidebarNavGroupProps<Role>) {
  const { item, activeHref, collapsed, onNavigate } = props;
  const children = item.children ?? [];
  const groupIsActive =
    item.href === activeHref || children.some((child) => child.href === activeHref);
  const [isExpanded, setIsExpanded] = useState(groupIsActive);
  const Icon = item.icon;

  if (collapsed) {
    return (
      <div className="flex flex-col gap-1">
        <Tooltip label={item.label} side="right">
          <div
            className={cn(
              "flex items-center justify-center rounded-md px-0 py-2 text-sidebar-foreground/70",
              groupIsActive && "bg-sidebar-accent text-sidebar-foreground",
            )}
          >
            <Icon className="size-[18px] shrink-0" aria-hidden="true" />
          </div>
        </Tooltip>
        {children.map((child) => (
          <SidebarNavItem
            key={child.href}
            item={child}
            activeHref={activeHref}
            collapsed
            onNavigate={onNavigate}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5">
      <button
        type="button"
        onClick={() => setIsExpanded((value) => !value)}
        aria-expanded={isExpanded}
        className={cn(
          "flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
          groupIsActive && "text-sidebar-foreground",
        )}
      >
        <Icon className="size-[18px] shrink-0" aria-hidden="true" />
        <span className="truncate">{item.label}</span>
        <ChevronDown
          className={cn("ml-auto size-4 shrink-0 transition-transform", isExpanded && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-0.5 py-0.5">
              {children.map((child) => (
                <SidebarNavItem
                  key={child.href}
                  item={child}
                  activeHref={activeHref}
                  collapsed={false}
                  onNavigate={onNavigate}
                  indent
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
