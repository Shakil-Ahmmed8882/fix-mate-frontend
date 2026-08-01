import type { ReactNode } from "react";
import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaymentOutcomeCardProps {
  docketNo: string;
  eyebrow: string;
  eyebrowColor: "success" | "warning";
  icon: ReactNode;
  iconColor: "success" | "warning";
  title: string;
  description: string;
  children: ReactNode;
}

function issueDate() {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function PaymentOutcomeCard({
  docketNo,
  eyebrow,
  eyebrowColor,
  icon,
  iconColor,
  title,
  description,
  children,
}: PaymentOutcomeCardProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-paper-grain" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-3xl -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent"
      />

      <div className="relative w-full max-w-[440px]">
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Wrench className="size-4" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            FixMate
          </span>
        </div>

        <div className="overflow-hidden rounded-card border border-border bg-card shadow-card">
          <div className="ticket-notch flex items-center justify-between border-b border-dashed border-border px-6 py-3">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Payment {docketNo}
            </span>
            <span className="font-mono text-xs text-muted-foreground">{issueDate()}</span>
          </div>

          <div className="flex flex-col items-center px-6 py-10 text-center sm:px-8">
            <span
              className={cn(
                "flex size-16 items-center justify-center rounded-full border-2",
                iconColor === "success" && "border-success text-success",
                iconColor === "warning" && "border-warning text-warning",
              )}
              aria-hidden="true"
            >
              {icon}
            </span>

            <p
              className={cn(
                "mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em]",
                eyebrowColor === "success" && "text-success",
                eyebrowColor === "warning" && "text-warning",
              )}
            >
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 max-w-[36ch] text-sm text-muted-foreground">{description}</p>

            <div className="mt-7 flex w-full flex-col gap-3">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
