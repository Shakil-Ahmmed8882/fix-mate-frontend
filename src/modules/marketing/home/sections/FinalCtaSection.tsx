import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { baseButtonVariants } from "@/design-system/button/button.variants";
import { cn } from "@/lib/utils";

export function FinalCtaSection() {
  return (
    <section className="border-t border-border bg-muted/40">
      <div className="mx-auto flex max-w-360 flex-col items-center gap-5 px-4 py-16 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Ready when you are
        </span>
        <h2 className="font-display max-w-2xl text-5xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl">
          Get your next job on the record.
        </h2>
        <p className="max-w-xl text-muted-foreground">
          Whether you need a job done or you&apos;re the one doing it — FixMate keeps the whole
          thing straightforward.
        </p>

        <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/auth/register"
            className={cn(baseButtonVariants({ size: "lg" }), "gap-2 shadow-card")}
          >
            Create an account
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className={cn(baseButtonVariants({ intent: "outline", size: "lg" }))}
          >
            Browse services first
          </Link>
        </div>
      </div>
    </section>
  );
}
