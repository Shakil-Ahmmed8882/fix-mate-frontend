import type { ReactNode } from "react";
import Link from "next/link";
import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { HOW_IT_WORKS_STEPS } from "@/modules/marketing/home/components/how-it-works-steps";

interface AuthShellProps {
  docketNo: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthShell({ docketNo, eyebrow, title, description, children, footer }: AuthShellProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-background md:grid-cols-2" data-docket-no={docketNo}>
      <section className="flex min-h-screen flex-col border-b border-border bg-sidebar px-6 py-8 md:border-r md:border-b-0 md:px-[72px] md:py-10">
        <Link href="/" className="flex w-fit items-center gap-2.5 transition-opacity hover:opacity-80">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wrench className="size-[18px]" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-sidebar-foreground">
            FixMate
          </span>
        </Link>

        <div className="flex flex-1 flex-col justify-center py-10">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            The booking lifecycle
          </span>
          <h2 className="mt-4 mb-7 font-display text-[34px] leading-[1.1] font-extrabold tracking-[-0.04em] text-foreground sm:text-[40px]">
            Every job, one record.
          </h2>
          <ol>
            {HOW_IT_WORKS_STEPS.map(({ step, title: stepTitle, description: stepDescription }, index) => (
                <li key={step} className="flex gap-4 border-t border-sidebar-border py-3.5">
                <span
                  className={cn(
                    "flex size-[34px] shrink-0 items-center justify-center rounded-full border-[1.5px] font-mono text-xs",
                    index < 2
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-chart-axis text-muted-foreground",
                  )}
                >
                  {step}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] leading-5 font-semibold text-sidebar-foreground">{stepTitle}</p>
                  <p className="mt-0.5 text-[13px] leading-[1.45] text-muted-foreground">
                    {stepDescription}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center bg-card px-6 py-12 sm:px-10 md:px-12 lg:px-[72px]">
        <div className="w-full max-w-[420px]">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-[32px] leading-[1.1] font-extrabold tracking-[-0.035em] text-foreground">
            {title}
          </h1>
          <p className="mt-2 mb-[26px] text-[15px] text-muted-foreground">{description}</p>
          <div>{children}</div>
          {footer && (
            <p className="mt-[22px] text-center text-sm text-muted-foreground">{footer}</p>
          )}
        </div>
      </section>
    </div>
  );
}
