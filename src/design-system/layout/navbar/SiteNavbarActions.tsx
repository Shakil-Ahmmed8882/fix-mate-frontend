"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/BaseButton";
import { UserMenu } from "@/design-system/dashboard/topbar/UserMenu";
import { useLogoutMutation } from "@/modules/auth/shared/services/auth.service.hooks";
import { cn } from "@/lib/utils";
import { MobileNavDrawer } from "./MobileNavDrawer";
import type { NavbarCurrentUser } from "./navbar-user.type";

interface SiteNavbarActionsProps {
  currentUser: NavbarCurrentUser | null;
}

export function SiteNavbarActions({ currentUser }: SiteNavbarActionsProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const logoutMutation = useLogoutMutation();

  return (
    <>
      <div className="hidden items-center gap-4 md:flex">
        {currentUser ? (
          <UserMenu
            user={{ name: currentUser.name, email: currentUser.email, avatarUrl: currentUser.avatarUrl }}
            dashboardHref={currentUser.dashboardHref}
            onSignOut={() => logoutMutation.mutate()}
          />
        ) : (
          <>
            <Link
              href="/auth/login"
              className={cn(baseButtonVariants({ intent: "ghost", size: "sm" }))}
            >
              Log in
            </Link>
            <div className="h-6 w-px bg-border" aria-hidden="true" />
            <Link
              href="/auth/register"
              className={cn(baseButtonVariants({ intent: "primary", size: "sm" }))}
            >
              Register
            </Link>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => setIsDrawerOpen(true)}
        aria-label="Open menu"
        className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <MobileNavDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentUser={currentUser}
      />
    </>
  );
}
