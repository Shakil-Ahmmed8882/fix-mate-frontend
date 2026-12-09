import { Badge, type BadgeProps } from "@/design-system/feedback/badge/Badge";

interface DashboardStatusPillProps {
  label: string;
  tone: NonNullable<BadgeProps["tone"]>;
}

export function DashboardStatusPill({ label, tone }: DashboardStatusPillProps) {
  return <Badge tone={tone} size="sm">{label}</Badge>;
}
