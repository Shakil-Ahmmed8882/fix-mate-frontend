import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { BaseImage } from "@/design-system/image/BaseImage";
import { cn } from "@/lib/utils";

const HERO_IMAGE_SRC =
  "https://images.stockcake.com/public/c/9/f/c9fffbaf-62cf-40ec-bf67-61f8d008f165_large/power-line-hero-stockcake.jpg";

const HERO_STATS = [
  { value: "6", label: "Service categories" },
  { value: "5-step", label: "Booking record" },
];

export function HeroSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-360 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24 lg:px-8">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Home services, on the record
          </span>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl">
            If your home needs work, bring it to FixMate.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Book a vetted plumber, electrician, cleaner, or painter — and track the whole job,
            from request to review, without a single phone call.
          </p>

          <div className="mt-8">
            <Link href="/services" className={cn(baseButtonVariants({ size: "lg" }), "gap-2")}>
              Browse services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <dl className="mt-12 flex gap-10">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-3xl font-bold text-foreground">{stat.value}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative hidden lg:block">
          <div
            className="absolute -right-4 -bottom-4 h-full w-full rounded-card border border-border bg-muted"
            aria-hidden="true"
          />
          <BaseImage
            src={HERO_IMAGE_SRC}
            alt="A technician's line of work FixMate helps customers book."
            className="relative aspect-4/5 w-full overflow-hidden rounded-card border border-border"
            sizes="(min-width: 1024px) 40vw, 0px"
          />
        </div>
      </div>
    </section>
  );
}
