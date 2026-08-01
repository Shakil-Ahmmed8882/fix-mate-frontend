import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-medium whitespace-nowrap",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        primary: "bg-primary/10 text-primary",
        success: "bg-success/10 text-success",
        warning: "bg-warning/10 text-warning",
        danger: "bg-danger/10 text-danger",
        info: "bg-info/10 text-info",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px]",
        md: "px-2.5 py-1 text-xs",
        lg: "px-3 py-1.5 text-sm",
      },
      shape: {
        pill: "rounded-pill",
        rounded: "rounded-md",
      },
    },
    defaultVariants: { tone: "neutral", size: "md", shape: "pill" },
  },
);

export type BadgeProps = {
  children: ReactNode;
  /** Leading dot — useful for status lists. */
  withDot?: boolean;
  className?: string;
} & VariantProps<typeof badgeVariants>;

/**
 * Status chip. Map domain status → tone in the feature layer, not here, so the
 * badge stays domain-agnostic.
 */
export function Badge({ children, withDot, tone, size, shape, className }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone, size, shape }), className)}>
      {withDot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}
