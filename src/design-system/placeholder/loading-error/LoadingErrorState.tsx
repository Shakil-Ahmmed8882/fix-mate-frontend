"use client";

import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";

interface LoadingErrorStateProps {
  onRetry: () => void;
  className?: string;
}

export function LoadingErrorState({ onRetry, className }: LoadingErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "grid w-full grid-cols-1 gap-7 px-4 py-10 sm:px-8 lg:grid-cols-2 lg:px-16",
        className,
      )}
    >
      <div aria-hidden="true" className="flex flex-col gap-[14px]">
        <BaseSkeleton className="h-4 w-[200px] max-w-full rounded-lg animate-none before:animate-none" />
        <BaseSkeleton className="h-4 w-[320px] max-w-full rounded-lg animate-none before:animate-none" />
        <BaseSkeleton className="h-4 w-[260px] max-w-full rounded-lg animate-none before:animate-none" />
        <div className="mt-1 grid grid-cols-2 gap-3">
          <BaseSkeleton className="h-[130px] rounded-card animate-none before:animate-none" />
          <BaseSkeleton className="h-[130px] rounded-card animate-none before:animate-none" />
        </div>
      </div>

      <section className="rounded-card border border-border bg-card p-8 text-center shadow-card">
        <span className="mx-auto inline-flex size-[52px] items-center justify-center rounded-full bg-danger/10 text-danger">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-3.5 text-xl font-bold text-card-foreground">Something went wrong</h2>
        <p className="mt-1.5 mb-[18px] text-sm text-muted-foreground">
          We couldn&apos;t load this page. Try again in a moment.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-[9px] text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          Try again
        </button>
      </section>
    </div>
  );
}
