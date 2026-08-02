"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, LogOut, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";

export interface UserMenuUser {
  name: string;
  email?: string;
  avatarUrl?: string;
}

interface UserMenuProps {
  user: UserMenuUser;
  onSignOut?: () => void;
  /** Optional extra link shown above "View profile" — e.g. "Go to dashboard". */
  dashboardHref?: string;
}

export function UserMenu({ user, onSignOut, dashboardHref }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Open account menu"
        className="flex cursor-pointer items-center gap-2 rounded-full transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <BaseAvatar name={user.name} src={user.avatarUrl} size="sm" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className={cn(
            "absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-lg border border-border bg-card shadow-card",
          )}
        >
          <div className="flex items-center gap-3 border-b border-border px-3 py-3">
            <BaseAvatar name={user.name} src={user.avatarUrl} size="sm" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold text-card-foreground">
                {user.name}
              </span>
              {user.email && (
                <span className="truncate text-xs text-muted-foreground">{user.email}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1 p-2">
            {dashboardHref && (
              <Link
                href={dashboardHref}
                role="menuitem"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-sm text-card-foreground transition-colors hover:bg-muted"
              >
                <LayoutDashboard className="size-4" aria-hidden="true" />
                Go to dashboard
              </Link>
            )}

            <button
              type="button"
              role="menuitem"
              className="flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-sm text-card-foreground transition-colors hover:bg-muted"
            >
              <UserIcon className="size-4" aria-hidden="true" />
              View profile
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={onSignOut}
              className="flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-sm text-danger transition-colors hover:bg-danger/10"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
