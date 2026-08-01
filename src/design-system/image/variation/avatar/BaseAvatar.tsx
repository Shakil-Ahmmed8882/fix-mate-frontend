"use client";

import { useState } from "react";
import { cn, getInitials } from "@/lib/utils";
import { Tooltip } from "@/design-system/overlay/tooltip/Tooltip";
import type { AvatarSize, BaseAvatarProps } from "./avatar.type";

const SIZE_MAP: Record<AvatarSize, string> = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-lg",
};

const TONE_MAP = {
  muted: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
} as const;

/**
 * Circular avatar. Falls back to initials on a missing or broken image URL,
 * so an absent photo still reads as a deliberate placeholder.
 */
export function BaseAvatar(props: BaseAvatarProps) {
  const {
    src,
    name,
    alt,
    size = "md",
    isLoading = false,
    className,
    tooltip = false,
    ring = false,
    fallbackTone = "muted",
    initialsCount,
  } = props;

  const [isBroken, setIsBroken] = useState(false);
  const showInitials = !src || isBroken;
  const initials = name ? getInitials(name).slice(0, initialsCount) : "";

  const avatar = (
    <div
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center",
        "overflow-hidden rounded-full",
        TONE_MAP[fallbackTone],
        ring && "ring-2 ring-card",
        SIZE_MAP[size],
        className,
      )}
      aria-label={name ?? alt}
    >
      {isLoading ? (
        <span className="absolute inset-0 animate-pulse bg-muted" />
      ) : showInitials ? (
        <span className="font-semibold">{initials}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src ?? undefined}
          alt={alt || name || ""}
          className="absolute inset-0 size-full object-cover"
          onError={() => setIsBroken(true)}
        />
      )}
    </div>
  );

  if (!tooltip || !name) return avatar;
  return <Tooltip label={name}>{avatar}</Tooltip>;
}
