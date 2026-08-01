import type { ComponentType, SVGProps } from "react";

export type NavIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavItem<Role extends string = string> {
  label: string;
  href: string;
  icon: NavIcon;
  roles: Role[];
  children?: NavItem<Role>[];
  badge?: string | number;
}
