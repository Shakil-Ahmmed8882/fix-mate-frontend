"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavLinkItem } from "./nav-links";

interface NavLinkProps extends NavLinkItem {
  className?: string;
  onNavigate?: () => void;
}

export function NavLink({ label, href, className, onNavigate }: NavLinkProps) {
  const pathname = usePathname();
  const routeOnly = href.split("?")[0]?.split("#")[0];
  const isHomeServicesLink = pathname === "/" && routeOnly === "/services";
  const isActive = isHomeServicesLink || (routeOnly !== "/" && routeOnly !== "" && pathname.startsWith(routeOnly ?? ""));

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "text-sm font-medium text-foreground/70 transition-colors hover:text-foreground",
        isActive && "text-foreground",
        className,
      )}
    >
      {label}
    </Link>
  );
}
