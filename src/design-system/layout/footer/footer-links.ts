export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Services", href: "/services" },
      { label: "How it Works", href: "/#how-it-works" },
      { label: "Become a Technician", href: "/auth/register?role=technician" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/auth/login" },
      { label: "Register", href: "/auth/register" },
      { label: "Become a Technician", href: "/auth/register?role=technician" },
    ],
  },
];
