"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, LogOut, X } from "lucide-react";
import { BaseButton, baseButtonVariants } from "@/design-system/button/BaseButton";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { useLogoutMutation } from "@/modules/auth/shared/services/auth.service.hooks";
import { cn } from "@/lib/utils";
import { PRIMARY_NAV_LINKS } from "./nav-links";
import { NavLink } from "./NavLink";
import type { NavbarCurrentUser } from "./navbar-user.type";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: NavbarCurrentUser | null;
}

export function MobileNavDrawer({ isOpen, onClose, currentUser }: MobileNavDrawerProps) {
  const logoutMutation = useLogoutMutation();
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-foreground/30 min-[641px]:hidden"
            aria-hidden="true"
          />
          <motion.div
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
            className="fixed inset-y-0 right-0 z-50 flex w-72 max-w-[80vw] flex-col gap-8 bg-card p-6 shadow-card min-[641px]:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-semibold tracking-tight text-card-foreground">
                Menu
              </span>
              <BaseButton
                type="button"
                intent="ghost"
                size="icon"
                shape="round"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X className="size-5" aria-hidden="true" />
              </BaseButton>
            </div>

            <nav className="flex flex-col gap-5">
              {PRIMARY_NAV_LINKS.filter((link) => !link.hideWhenAuthenticated || !currentUser).map(
                (link) => (
                  <NavLink key={link.href} {...link} className="text-base" onNavigate={onClose} />
                ),
              )}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              {currentUser ? (
                <>
                  <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                    <BaseAvatar name={currentUser.name} src={currentUser.avatarUrl} size="sm" />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-semibold text-card-foreground">
                        {currentUser.name}
                      </span>
                      {currentUser.email && (
                        <span className="truncate text-xs text-muted-foreground">
                          {currentUser.email}
                        </span>
                      )}
                    </div>
                  </div>
                  <Link
                    href={currentUser.dashboardHref}
                    onClick={onClose}
                    className={cn(baseButtonVariants({ intent: "primary", fullWidth: true }))}
                  >
                    <LayoutDashboard className="size-4" aria-hidden="true" />
                    Go to dashboard
                  </Link>
                  <BaseButton
                    intent="outline"
                    fullWidth
                    onClick={() => {
                      onClose();
                      logoutMutation.mutate();
                    }}
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    Sign out
                  </BaseButton>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={onClose}
                    className={cn(baseButtonVariants({ intent: "outline", fullWidth: true }))}
                  >
                    Log in
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={onClose}
                    className={cn(baseButtonVariants({ intent: "primary", fullWidth: true }))}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
