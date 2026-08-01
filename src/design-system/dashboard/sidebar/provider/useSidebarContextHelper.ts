"use client";

import { useCallback, useMemo, useState } from "react";
import type { SidebarControls } from "./types";

export function useSidebarContextHelper(): SidebarControls {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleCollapsed = useCallback(() => setCollapsed((value) => !value), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return useMemo(
    () => ({
      collapsed,
      setCollapsed,
      toggleCollapsed,
      mobileOpen,
      setMobileOpen,
      closeMobile,
    }),
    [collapsed, toggleCollapsed, mobileOpen, closeMobile],
  );
}
