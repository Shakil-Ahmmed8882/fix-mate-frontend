"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TooltipSide = "top" | "bottom" | "left" | "right";

type TooltipProps = {
  /** Text or node shown in the bubble. Nothing renders when empty. */
  label: ReactNode;
  children: ReactNode;
  side?: TooltipSide;
  className?: string;
};

const SIDE_CLASS: Record<TooltipSide, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

/**
 * CSS-only tooltip — no portal, no external dependency. Wrap any trigger.
 * For rich/interactive popovers use a dropdown or modal instead.
 */
export function Tooltip({ label, children, side = "top", className }: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!label) return <>{children}</>;

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      {children}

      {isOpen && (
        <span
          role="tooltip"
          className={cn(
            "pointer-events-none absolute z-50 whitespace-nowrap rounded-md px-2.5 py-1.5",
            "bg-foreground text-xs font-medium text-background shadow-card",
            SIDE_CLASS[side],
            className,
          )}
        >
          {label}
        </span>
      )}
    </span>
  );
}
