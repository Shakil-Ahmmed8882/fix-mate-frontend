"use client";

import { Menu } from "lucide-react";
import { useSidebarSelector } from "../sidebar/provider/SidebarContext";

export function MobileNavToggle() {
  const { setMobileOpen } = useSidebarSelector();

  return (
    <button
      type="button"
      onClick={() => setMobileOpen(true)}
      aria-label="Open navigation"
      className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden"
    >
      <Menu className="size-5" aria-hidden="true" />
    </button>
  );
}
