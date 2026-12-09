import type { ReactNode } from "react";

export function DashboardDataTable({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto rounded-card border border-border bg-card shadow-card">{children}</div>;
}
