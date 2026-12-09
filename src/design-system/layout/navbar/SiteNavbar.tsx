import Link from "next/link";
import { Wrench } from "lucide-react";
import { getCurrentUserProfile } from "@/modules/auth/shared/services/current-user.query";
import { getDashboardPathForRole } from "@/modules/auth/shared/config/route-registry";
import { PRIMARY_NAV_LINKS } from "./nav-links";
import { NavLink } from "./NavLink";
import { SiteNavbarActions } from "./SiteNavbarActions";
import type { NavbarCurrentUser } from "./navbar-user.type";

export async function SiteNavbar() {
  const user = await getCurrentUserProfile();

  const currentUser: NavbarCurrentUser | null = user
    ? {
        name: user.name,
        email: user.email,
        avatarUrl: user.profile?.profilePhoto ?? undefined,
        dashboardHref: getDashboardPathForRole(user.role),
      }
    : null;

  return (
    <header className="absolute inset-x-4 top-4 z-50 mx-auto flex h-[58px] max-w-[1440px] items-center rounded-2xl border border-border bg-card px-3 pl-5 shadow-floating sm:inset-x-7">
      <div className="flex w-full items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="FixMate home">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Wrench className="size-4" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            FixMate
          </span>
        </Link>

        <nav className="hidden items-center gap-[34px] min-[641px]:flex" aria-label="Primary">
          {PRIMARY_NAV_LINKS.filter((link) => !link.hideWhenAuthenticated || !currentUser).map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        <SiteNavbarActions currentUser={currentUser} />
      </div>
    </header>
  );
}
