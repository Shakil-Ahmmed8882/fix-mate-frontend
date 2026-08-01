"use client";

import { makeSelectorContext } from "@/design-system/shared-context/makeSelectorContext";
import { useContextSelector } from "@/design-system/shared-context/useContextSelector";
import type { SidebarControls } from "./types";
import { useSidebarContextHelper } from "./useSidebarContextHelper";

export const { Context: SidebarContext, Provider: SidebarContextProvider } =
  makeSelectorContext<SidebarControls>("Sidebar");

export { useSidebarContextHelper };

export const useSidebarSelector = () => ({
  collapsed: useContextSelector(SidebarContext, "Sidebar", (s) => s.collapsed),
  toggleCollapsed: useContextSelector(SidebarContext, "Sidebar", (s) => s.toggleCollapsed),
  mobileOpen: useContextSelector(SidebarContext, "Sidebar", (s) => s.mobileOpen),
  setMobileOpen: useContextSelector(SidebarContext, "Sidebar", (s) => s.setMobileOpen),
  closeMobile: useContextSelector(SidebarContext, "Sidebar", (s) => s.closeMobile),
});
