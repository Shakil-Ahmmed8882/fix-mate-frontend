"use client";

import { cn } from "@/lib/utils";
import { useTabsSelector } from "./TabsProvider";
import type { TabItemProps } from "./tabs.type";

/**
 * One tab pill. Toggles in multiple mode, replaces the selection otherwise.
 */
export function TabItem({ tab, onSelect, className, ...rest }: TabItemProps) {
  const activeTabs = useTabsSelector((state) => state.activeTabs);
  const setActiveTabs = useTabsSelector((state) => state.setActiveTabs);
  const multiple = useTabsSelector((state) => state.multiple);

  const isActive = activeTabs.includes(tab.id);

  function handleClick() {
    const next = multiple
      ? isActive
        ? activeTabs.filter((id) => id !== tab.id)
        : [...activeTabs, tab.id]
      : [tab.id];

    setActiveTabs(next);
    onSelect?.(next);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isActive}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-pill px-6 py-2 text-sm transition-colors",
        isActive
          ? "bg-primary font-semibold text-primary-foreground"
          : "bg-muted text-muted-foreground hover:bg-muted/70",
        className,
      )}
      {...rest}
    >
      {tab.icon}
      {tab.value}
    </button>
  );
}
