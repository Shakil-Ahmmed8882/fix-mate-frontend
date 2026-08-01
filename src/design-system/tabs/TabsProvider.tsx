"use client";

import { useState } from "react";
import { makeSelectorContext } from "@/design-system/shared-context/makeSelectorContext";
import { useContextSelector } from "@/design-system/shared-context/useContextSelector";
import { TabItem } from "./TabItem";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import type { TabsContextValue, TabsProps, TabsProviderProps } from "./tabs.type";

export const { Context: TabsContext, Provider: TabsContextProvider } =
  makeSelectorContext<TabsContextValue>("Tabs");

/**
 * Supports both modes:
 *   controlled   — pass `activeTabs` + `setActiveTabs`
 *   uncontrolled — pass `defaultActive` and let the provider own state
 */
export function TabsProvider(props: TabsProviderProps) {
  const { children, activeTabs, setActiveTabs, defaultActive = [], multiple = false } = props;

  const [internalActiveTabs, setInternalActiveTabs] = useState<string[]>(() =>
    Array.isArray(defaultActive) ? defaultActive : [defaultActive],
  );

  const isControlled = activeTabs !== undefined && setActiveTabs !== undefined;

  return (
    <TabsContextProvider
      value={{
        activeTabs: isControlled ? activeTabs : internalActiveTabs,
        setActiveTabs: isControlled ? setActiveTabs : setInternalActiveTabs,
        multiple,
      }}
    >
      {children}
    </TabsContextProvider>
  );
}

export function Tabs({ loading = false, children, className, ...rest }: TabsProps) {
  if (loading) {
    return (
      <div className="flex gap-3">
        {Array.from({ length: 3 }, (_, i) => (
          <BaseSkeleton key={i} className="h-9 w-24 rounded-pill" />
        ))}
      </div>
    );
  }

  return (
    <div className={className ?? "flex flex-wrap gap-3"} {...rest}>
      {children}
    </div>
  );
}

Tabs.Item = TabItem;

export function useTabsSelector<R>(selector: (state: TabsContextValue) => R) {
  return useContextSelector(TabsContext, "Tabs", selector);
}
