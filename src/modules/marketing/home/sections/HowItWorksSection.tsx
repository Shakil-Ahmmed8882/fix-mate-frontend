import { Heading } from "@/design-system/typography/Heading";
import { HOW_IT_WORKS_STEPS } from "../components/how-it-works-steps";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-border bg-background">
      <div className="mx-auto max-w-360 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              The booking lifecycle
            </span>
            <Heading as="h2" className="mt-2 font-display text-4xl font-bold sm:text-5xl">
              How a job moves through FixMate
            </Heading>
          </div>
        </div>

        <ol className="mt-8 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS_STEPS.map(({ step, title, description }) => (
            <li
              key={step}
              className="group flex cursor-default flex-col gap-2 bg-card p-6 transition-colors hover:bg-primary/5"
            >
              <span className="font-mono text-sm font-semibold text-primary">{step}</span>
              <p className="font-display text-xl font-semibold tracking-tight text-card-foreground">
                {title}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
