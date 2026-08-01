"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/design-system/overlay/tooltip/Tooltip";
import { BaseAvatar } from "./BaseAvatar";
import type { AvatarSize, GroupAvatarsProps } from "./avatar.type";

const OVERLAP_MAP: Record<AvatarSize, string> = {
  xs: "-ml-2",
  sm: "-ml-2.5",
  md: "-ml-3",
  lg: "-ml-3.5",
  xl: "-ml-4",
};

const CHIP_SIZE_MAP: Record<AvatarSize, string> = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-lg",
};

/**
 * Stacked avatars with an overflow counter. Shows up to `maxCount`, collapsing
 * the rest into a "+N" chip that lists the remaining names on hover.
 */
export function GroupAvatar(props: GroupAvatarsProps) {
  const {
    users,
    maxCount = 4,
    size = "xs",
    isLoading = false,
    className,
    tooltip = true,
    overflowContent,
  } = props;

  const visible = users.slice(0, maxCount);
  const remaining = Math.max(0, users.length - maxCount);
  const overlap = OVERLAP_MAP[size];

  const overflowNames = users
    .slice(maxCount)
    .map((user) => user.name)
    .filter(Boolean)
    .join(", ");

  return (
    <div className={cn("flex items-center", className)}>
      {visible.map((user, index) => (
        <BaseAvatar
          key={user.id ?? `${user.name ?? "user"}-${index}`}
          src={user.src}
          name={user.name}
          size={size}
          isLoading={isLoading}
          tooltip={tooltip}
          ring
          className={index === 0 ? undefined : overlap}
        />
      ))}

      {remaining > 0 && (
        <OverflowChip
          remaining={remaining}
          size={size}
          overlap={overlap}
          tooltip={tooltip}
          tooltipLabel={overflowNames}
          content={overflowContent}
        />
      )}
    </div>
  );
}

type OverflowChipProps = {
  remaining: number;
  size: AvatarSize;
  overlap: string;
  tooltip: boolean;
  tooltipLabel: string;
  content?: (remaining: number) => ReactNode;
};

function OverflowChip({
  remaining,
  size,
  overlap,
  tooltip,
  tooltipLabel,
  content,
}: OverflowChipProps) {
  const chip = (
    <div
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center",
        "overflow-hidden rounded-full bg-primary/10 font-medium text-primary ring-2 ring-card",
        CHIP_SIZE_MAP[size],
        overlap,
      )}
    >
      {content ? content(remaining) : `+${remaining}`}
    </div>
  );

  if (!tooltip || !tooltipLabel) return chip;
  return <Tooltip label={tooltipLabel}>{chip}</Tooltip>;
}
