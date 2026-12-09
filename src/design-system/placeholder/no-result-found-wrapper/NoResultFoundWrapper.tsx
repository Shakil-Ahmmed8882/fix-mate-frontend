"use client";

import type { ReactNode } from "react";
import { SearchX } from "lucide-react";
import { cn } from "@/lib/utils";
import { LoadingErrorState } from "@/design-system/placeholder/loading-error/LoadingErrorState";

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
  /** Optional page-specific action for a genuinely empty result set. */
  action?: ReactNode;
  /** Render the shared error state and retry its query. */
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
    action,
    onRetry,
    className,
  } = props;

  if (data && data.length > 0) return <>{children}</>;
  if (fallback) return <>{fallback}</>;
  if (onRetry) return <LoadingErrorState onRetry={onRetry} className={className} />;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 py-12 text-center",
        className,
      )}
    >
      <div className="mb-[18px] flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        {icon ?? <SearchX className="size-[30px]" aria-hidden="true" />}
      </div>

      <div className="max-w-[380px]">
        <p className="text-[22px] leading-tight font-bold text-foreground">{title}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{message}</p>
      </div>

      {action && <div className="mt-5">{action}</div>}

    </div>
  );
}
