"use client";

import type { ReactNode } from "react";
import { RotateCcw, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Renders `children` when `data` is non-empty, otherwise an empty-state
 * placeholder. Keeps empty-state branching out of section JSX.
 */
type NoResultFoundWrapperProps<T> = {
  data: T[] | undefined;
  children: ReactNode;
  /** Replace the placeholder UI entirely. */
  fallback?: ReactNode;
  icon?: ReactNode;
  title?: string;
  message?: string;
  /** Show a retry button that re-runs the passed handler (or reloads). */
  onRetry?: () => void;
  className?: string;
};

export function NoResultFoundWrapper<T>(props: NoResultFoundWrapperProps<T>) {
  const {
    data,
    children,
    fallback,
    icon,
    title = "No results found",
    message = "Try adjusting your filters or search terms.",
    onRetry,
    className,
  } = props;

  if (data && data.length > 0) return <>{children}</>;
  if (fallback) return <>{fallback}</>;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-5 px-6 py-16 text-center",
        className,
      )}
    >
      <div className="flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
        {icon ?? <SearchX className="size-9" aria-hidden="true" />}
      </div>

      <div className="flex max-w-xs flex-col items-center gap-2">
        <p className="text-xl font-bold leading-snug text-foreground">{title}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className={cn(
            "inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5",
            "bg-primary text-sm font-semibold text-primary-foreground",
            "transition-colors hover:bg-primary/90",
          )}
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  );
}
