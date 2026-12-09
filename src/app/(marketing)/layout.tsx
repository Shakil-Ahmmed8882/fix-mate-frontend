import { SiteNavbar } from "@/design-system/layout/navbar/SiteNavbar";
import { SiteFooter } from "@/design-system/layout/footer/SiteFooter";
import { SERVICE_CATEGORIES } from "@/modules/marketing/home/components/service-categories";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteNavbar />
      <main className="flex-1 pt-24">{children}</main>
      <SiteFooter categories={SERVICE_CATEGORIES.map(({ label }) => label)} />
    </div>
  );
}
