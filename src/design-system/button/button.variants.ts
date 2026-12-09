import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const baseButtonVariants = cva(
  cn(
    "inline-flex items-center justify-center gap-2 font-medium transition-all cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
  ),
  {
    variants: {
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-base",
        lg: "h-12 px-6 text-lg",
        icon: "size-10 p-2",
      },
      shape: {
        default: "rounded-md",
        round: "rounded-pill",
        square: "rounded-none",
      },
      intent: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
        secondary: "border border-field-border bg-field text-foreground hover:bg-muted/70 active:bg-muted",
        outline: "border border-primary text-primary hover:bg-primary/10 active:bg-primary/20",
        ghost: "text-foreground hover:bg-muted active:bg-muted/70",
        danger: "bg-danger text-white hover:bg-danger/90 active:bg-danger/80",
      },
      fullWidth: { true: "w-full", false: "w-auto" },
    },
    defaultVariants: {
      size: "md",
      shape: "default",
      intent: "primary",
      fullWidth: false,
    },
  },
);
