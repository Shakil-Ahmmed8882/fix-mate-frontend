import { Heading } from "@/design-system/typography/Heading";
import { TRUST_HIGHLIGHTS } from "../components/trust-highlights";

export function TrustSection() {
  return (
    <section className="mx-auto max-w-360 px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Why people trust the record
          </span>
          <Heading as="h2" className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            Built so nothing gets lost between &ldquo;booked&rdquo; and &ldquo;done&rdquo;
          </Heading>
        </div>
        <p className="max-w-sm text-sm text-foreground/70 sm:text-right">
          Illustrative examples of what the record looks like from both sides of a job.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {TRUST_HIGHLIGHTS.map(({ quote, name, role }) => (
          <figure
            key={quote}
            className="flex cursor-default flex-col justify-between gap-6 rounded-card border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <blockquote className="text-sm leading-relaxed text-card-foreground">
              &ldquo;{quote}&rdquo;
            </blockquote>
            <figcaption className="font-mono text-xs font-semibold text-muted-foreground">
              {name} · {role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
