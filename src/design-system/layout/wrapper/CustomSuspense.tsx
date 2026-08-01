"use client";

import type { ReactNode } from "react";
import { useIsMounted } from "@/design-system/hook/useIsMounted";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";

type CustomSuspenseProps = {
  /** Pass react-query's `isPending` — not a Promise. */
  isLoading: boolean | undefined;
  fallback?: ReactNode;
  children: ReactNode;
};

/**
 * Loading gate for data-driven sections. Use this instead of React's
 * `<Suspense>` for react-query data: it keys off `isPending` and also covers
 * the pre-hydration frame, so server/client markup can't mismatch.
 */
export function CustomSuspense({
  isLoading,
  fallback,
  children,
}: CustomSuspenseProps) {
  const isMounted = useIsMounted();
  const shouldShowFallback = !isMounted || isLoading;

  if (shouldShowFallback) return <>{fallback ?? <SuspenseFallback />}</>;
  return <>{children}</>;
}

function SuspenseFallback() {
  return (
    <div className="flex flex-col gap-3 py-4">
      <BaseSkeleton className="h-4 w-2/3" />
      <BaseSkeleton className="h-4 w-full" />
      <BaseSkeleton className="h-4 w-5/6" />
    </div>
  );
}
