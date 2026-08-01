import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const headingVariants = cva("", {
  variants: {
    as: {
      h1: "text-3xl font-bold tracking-tight",
      h2: "text-2xl font-semibold tracking-tight",
      h3: "text-xl font-medium tracking-tight",
      h4: "text-lg font-medium tracking-tight",
    },
    color: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-primary",
      danger: "text-danger",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
    weight: {
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  },
  defaultVariants: { as: "h1", color: "default", align: "left" },
});

export type HeadingProps = {
  children: React.ReactNode;
  className?: string;
} & VariantProps<typeof headingVariants> &
  Omit<HTMLAttributes<HTMLHeadingElement>, "color">;

export function Heading(props: HeadingProps) {
  const { as, color, align, weight, className, children, ...rest } = props;
  const Component: "h1" | "h2" | "h3" | "h4" = as ?? "h1";

  return (
    <Component
      className={cn(headingVariants({ as, color, align, weight }), className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
