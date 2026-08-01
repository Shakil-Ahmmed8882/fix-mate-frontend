import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Shimmer placeholder. Compose it into feature-specific skeletons
 * (card, row, grid) rather than building new shimmer logic each time.
 */
export function BaseSkeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-muted relative overflow-hidden",
        "before:absolute before:inset-0 before:-translate-x-full",
        "before:animate-[shimmer_2s_infinite]",
        "before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent",
        className,
      )}
      {...props}
    />
  );
}
