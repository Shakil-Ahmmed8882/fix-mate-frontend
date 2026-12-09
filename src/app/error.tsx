"use client";

import { LoadingErrorState } from "@/design-system/placeholder/loading-error/LoadingErrorState";

export default function Error({ unstable_retry: reset }: { unstable_retry: () => void }) {
  return <LoadingErrorState onRetry={reset} />;
}
