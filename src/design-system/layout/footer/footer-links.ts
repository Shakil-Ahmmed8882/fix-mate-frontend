export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Platform",
    links: [
      { label: "Browse services", href: "/services" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Become a technician", href: "/auth/register?role=technician" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/auth/login" },
      { label: "Register", href: "/auth/register" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
];
