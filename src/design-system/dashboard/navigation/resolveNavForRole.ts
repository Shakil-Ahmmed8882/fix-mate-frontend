import type { NavItem } from "./navigation.type";

/**
 * Filters a nav tree down to entries visible to `role`, pruning parents whose
 * children all become invisible.
 */
export function resolveNavForRole<Role extends string>(
  items: NavItem<Role>[],
  role: Role,
): NavItem<Role>[] {
  return items.reduce<NavItem<Role>[]>((visible, item) => {
    if (!item.roles.includes(role)) return visible;

    if (!item.children) {
      visible.push(item);
      return visible;
    }

    const visibleChildren = resolveNavForRole(item.children, role);
    if (visibleChildren.length === 0) return visible;

    visible.push({ ...item, children: visibleChildren });
    return visible;
  }, []);
}
