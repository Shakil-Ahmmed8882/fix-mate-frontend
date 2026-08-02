export interface NavLinkItem {
  label: string;
  href: string;
  /** Hide this link once the visitor is signed in — e.g. "Become a Technician" no longer applies. */
  hideWhenAuthenticated?: boolean;
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Services", href: "/services" },
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Become a Technician", href: "/auth/register?role=technician", hideWhenAuthenticated: true },
];
