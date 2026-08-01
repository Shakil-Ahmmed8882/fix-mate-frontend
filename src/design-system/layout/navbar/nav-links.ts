export interface NavLinkItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Services", href: "/services" },
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Become a Technician", href: "/auth/register?role=technician" },
];
