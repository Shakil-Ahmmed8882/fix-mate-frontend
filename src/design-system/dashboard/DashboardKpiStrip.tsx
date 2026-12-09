import type { ReactNode } from "react";

export interface DashboardKpi {
  label: string;
  value: string;
  detail?: string;
  icon?: ReactNode;
}

export function DashboardKpiStrip({ items }: { items: DashboardKpi[] }) {
  return (
    <section aria-label="Key metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <article key={item.label} className="rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-muted-foreground">{item.label}</p>
            {item.icon && <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{item.icon}</span>}
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-card-foreground">{item.value}</p>
          {item.detail && <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>}
        </article>
      ))}
    </section>
  );
}
