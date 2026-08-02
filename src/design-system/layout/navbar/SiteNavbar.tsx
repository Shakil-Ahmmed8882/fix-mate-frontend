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
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="FixMate home">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Wrench className="size-4" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            FixMate
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {PRIMARY_NAV_LINKS.filter((link) => !link.hideWhenAuthenticated || !currentUser).map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        <SiteNavbarActions currentUser={currentUser} />
      </div>
    </header>
  );
}
