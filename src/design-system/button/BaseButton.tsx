"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import type { VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { baseButtonVariants } from "./button.variants";

export { baseButtonVariants };

export interface BaseButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof baseButtonVariants> {
  /** Shows a spinner and blocks interaction. */
  isLoading?: boolean;
}

export const BaseButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  function BaseButton(
    { className, size, shape, intent, fullWidth, isLoading, children, disabled, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={cn(
          "relative",
          baseButtonVariants({ size, shape, intent, fullWidth }),
          className,
        )}
        disabled={isLoading || disabled}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          </span>
        )}
        {/* Keep layout stable while the spinner overlays the label. */}
        <span className={cn("inline-flex items-center gap-2", isLoading && "invisible")}>
          {children}
        </span>
      </button>
    );
  },
);
