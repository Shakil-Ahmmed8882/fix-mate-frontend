import type { BadgeProps } from "@/design-system/feedback/badge/Badge";
import type { AdminUserActiveStatus } from "@/modules/admin/shared/types/admin.types";

interface UserStatusConfig {
  label: string;
  tone: NonNullable<BadgeProps["tone"]>;
}

const STATUS_CONFIG: Record<AdminUserActiveStatus, UserStatusConfig> = {
  ACTIVE: { label: "Active", tone: "success" },
  BLOCKED: { label: "Blocked", tone: "danger" },
};

export function getUserStatusConfig(status: AdminUserActiveStatus): UserStatusConfig {
  return STATUS_CONFIG[status];
}
