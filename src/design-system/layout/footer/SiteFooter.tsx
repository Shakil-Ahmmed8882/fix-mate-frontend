import Link from "next/link";
import { Wrench } from "lucide-react";
import { FOOTER_LINK_GROUPS } from "./footer-links";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-360 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2" aria-label="FixMate home">
              <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Wrench className="size-4" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-card-foreground">
                FixMate
              </span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              One record for every home-service job — from request to review.
            </p>
          </div>

          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {group.title}
              </span>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-card-foreground/80 transition-colors hover:text-card-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {year} FixMate. All rights reserved.</span>
          <span className="font-mono">Every job, one record.</span>
        </div>
      </div>
    </footer>
  );
}
