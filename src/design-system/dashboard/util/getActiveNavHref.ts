import type { NavItem } from "../navigation/navigation.type";

function matchesPath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function flattenHrefs<Role extends string>(items: NavItem<Role>[]): string[] {
  return items.flatMap((item) => [item.href, ...(item.children ? flattenHrefs(item.children) : [])]);
}

/**
 * Picks the single nav item whose href is the longest (most specific) match
 * for `pathname`, out of every href in the tree — including nested children.
 *
 * A flat prefix check alone would let a parent item like `/dashboard/technician`
 * match every one of its sibling sub-routes (`/dashboard/technician/services`,
 * etc.), lighting up two sidebar rows at once. Longest-match-wins ensures only
 * the most specific route is ever active.
 */
export function getActiveNavHref<Role extends string>(
  pathname: string,
  items: NavItem<Role>[],
): string | null {
  const candidates = flattenHrefs(items).filter((href) => matchesPath(pathname, href));
  if (candidates.length === 0) return null;

  return candidates.reduce((longest, href) => (href.length > longest.length ? href : longest));
}
