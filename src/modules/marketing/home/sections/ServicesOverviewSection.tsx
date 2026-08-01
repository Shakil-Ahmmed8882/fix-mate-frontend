import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { Heading } from "@/design-system/typography/Heading";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";
import { SERVICE_CATEGORIES } from "../components/service-categories";

export function ServicesOverviewSection() {
  return (
    <section className="mx-auto max-w-360 px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            What you can book
          </span>
          <Heading as="h2" className="mt-2 font-display text-4xl leading-[1.05] font-bold sm:text-5xl">
            Six trades,
            <br />
            one platform.
          </Heading>
          <p className="mt-4 max-w-md text-muted-foreground">
            Every category on FixMate follows the same booking record — request, accept, pay,
            work, done. If your trade isn&apos;t listed, get in touch and we&apos;ll find someone.
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-card border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-card-foreground">
            Not sure which category fits your job?
          </p>
          <Link
            href="/services"
            className={cn(baseButtonVariants({ size: "sm" }), "shrink-0 gap-2")}
          >
            <PhoneCall className="size-4" aria-hidden="true" />
            Find a technician
          </Link>
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {SERVICE_CATEGORIES.map(({ label, description, icon: Icon }) => (
          <li key={label}>
            <Link
              href="/services"
              className="group flex cursor-pointer flex-col items-start gap-3 rounded-card border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-card-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
