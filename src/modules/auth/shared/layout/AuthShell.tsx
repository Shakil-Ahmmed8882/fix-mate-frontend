import type { ReactNode } from "react";
import Link from "next/link";
import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  docketNo: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}

function issueDate() {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function AuthShell({ docketNo, eyebrow, title, description, children, footer }: AuthShellProps) {
  return (
    <div
      data-theme="dark"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-paper-grain" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-3xl -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent"
      />

      <div className="relative w-full max-w-140">
        <Link
          href="/"
          className="mb-8 mt-4 flex items-center justify-center gap-2 transition-opacity hover:opacity-80"
        >
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Wrench className="size-4" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            FixMate
          </span>
        </Link>

        <div className="overflow-hidden rounded-card border border-border bg-card shadow-card">
          <div className="ticket-notch flex items-center justify-between border-b border-dashed border-border px-6 py-3">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Work Order {docketNo}
            </span>
            <span className="font-mono text-xs text-muted-foreground">{issueDate()}</span>
          </div>

          <div className="px-6 py-8 sm:px-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>

            <div className="mt-7">{children}</div>
          </div>
        </div>

        {footer && (
          <p className={cn("mt-6 text-center text-sm text-muted-foreground")}>{footer}</p>
        )}
      </div>
    </div>
  );
}
