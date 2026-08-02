"use client";

import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";

interface NotificationButtonProps {
  count?: number;
}

export function NotificationButton({ count = 0 }: NotificationButtonProps) {
  const hasUnread = count > 0;

  return (
    <button
      type="button"
      aria-label={hasUnread ? `${count} unread notifications` : "Notifications"}
      className="relative inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Bell className="size-4" aria-hidden="true" />
      {hasUnread && (
        <span
          className={cn(
            "absolute right-1.5 top-1.5 size-2 rounded-full bg-primary",
            "ring-2 ring-topbar",
          )}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
