import Link from "next/link";
import { Wrench } from "lucide-react";
import { FOOTER_LINK_GROUPS } from "./footer-links";

export function SiteFooter({ categories }: { categories: string[] }) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 xl:min-h-[420px] xl:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-[1.4fr_repeat(3,1fr)] xl:gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2" aria-label="FixMate home">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Wrench className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-card-foreground">
                FixMate
              </span>
            </Link>
            <p className="mt-3.5 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
              One record for every home-service job — from request to review.
            </p>
          </div>

          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {group.title}
              </h2>
              <ul className="flex flex-col gap-[9px]">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-card-foreground transition-colors hover:underline hover:underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Services</h2>
            <ul className="flex flex-col gap-[9px]">
              {categories.map((category) => (
                <li key={category}>
                  <Link href="/services" className="text-sm text-card-foreground transition-colors hover:underline hover:underline-offset-4">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </footer>
  );
}
