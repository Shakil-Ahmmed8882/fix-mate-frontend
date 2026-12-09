"use client";

import type { ReactNode } from "react";
import { MobileNavToggle } from "./MobileNavToggle";
import { NotificationButton } from "./NotificationButton";
import { TopbarSearch } from "./TopbarSearch";
import { UserMenu, type UserMenuUser } from "./UserMenu";

interface DashboardTopbarProps {
  title?: ReactNode;
  user: UserMenuUser;
  onSignOut?: () => void;
  searchPlaceholder?: string;
  notificationCount?: number;
  wideSearch?: boolean;
}

export function DashboardTopbar(props: DashboardTopbarProps) {
  const { title, user, onSignOut, searchPlaceholder, notificationCount, wideSearch } = props;

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-5 border-b border-border bg-topbar px-4 backdrop-blur sm:px-7">
      <MobileNavToggle />

      {title && (
        <span className="hidden shrink-0 truncate font-display text-lg font-semibold tracking-tight text-foreground md:inline-block">
          {title}
        </span>
      )}

      <div className="flex flex-1 justify-center sm:justify-start">
        <TopbarSearch placeholder={searchPlaceholder} wide={wideSearch} />
      </div>

      <div className="flex items-center gap-3">
        <NotificationButton count={notificationCount} />
        <UserMenu user={user} onSignOut={onSignOut} />
      </div>
    </header>
  );
}
