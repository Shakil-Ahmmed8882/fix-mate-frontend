import { SiteNavbar } from "@/design-system/layout/navbar/SiteNavbar";
import { SiteFooter } from "@/design-system/layout/footer/SiteFooter";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteNavbar />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
