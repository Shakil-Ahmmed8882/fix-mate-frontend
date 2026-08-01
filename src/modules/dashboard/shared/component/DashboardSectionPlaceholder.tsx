import type { ReactNode } from "react";
import { ClipboardList } from "lucide-react";

interface DashboardSectionPlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
  icon?: ReactNode;
}

export function DashboardSectionPlaceholder(props: DashboardSectionPlaceholderProps) {
  const { eyebrow, title, description, icon } = props;

  return (
    <div className="overflow-hidden rounded-card border border-border bg-card shadow-card">
      <div className="ticket-notch flex items-center justify-between border-b border-dashed border-border px-6 py-3">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {eyebrow}
        </span>
      </div>

      <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          {icon ?? <ClipboardList className="size-6" aria-hidden="true" />}
        </div>
        <div className="flex max-w-sm flex-col gap-1.5">
          <h2 className="font-display text-xl font-semibold tracking-tight text-card-foreground">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
}
