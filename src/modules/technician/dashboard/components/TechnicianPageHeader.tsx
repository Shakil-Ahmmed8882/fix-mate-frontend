import type { ReactNode } from "react";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import type { TechnicianDetail } from "@/modules/technician/shared/types/technician.types";

interface TechnicianPageHeaderProps {
  technician: TechnicianDetail;
  title: string;
  subtitle: string;
  action?: ReactNode;
}

export function TechnicianPageHeader({ technician, title, subtitle, action }: TechnicianPageHeaderProps) {
  return (
    <header className="flex flex-wrap items-center gap-4 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
      <BaseAvatar
        name={technician.name}
        src={technician.profile?.profilePhoto ?? undefined}
        size="lg"
        fallbackTone="primary"
      />
      <div className="min-w-0 flex-1">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-card-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {action}
    </header>
  );
}
