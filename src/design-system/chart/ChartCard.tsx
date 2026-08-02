import type { ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChartCardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function ChartCard({ title, action, children, className }: ChartCardProps) {
  return (
    <div className={cn("flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6", className)}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
          {title}
        </h3>
        {action ?? (
          <button
            type="button"
            aria-label={`More options for ${title}`}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-card-foreground"
          >
            <MoreHorizontal className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {children}
    </div>
  );
}
