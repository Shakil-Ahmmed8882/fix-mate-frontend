import type { ReactNode } from "react";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export type BaseAvatarProps = {
  src?: string | null;
  name?: string;
  alt?: string;
  size?: AvatarSize;
  isLoading?: boolean;
  className?: string;
  /** Show the name in a tooltip on hover/focus. */
  tooltip?: boolean;
  ring?: boolean;
  /** Tone of the initials fallback shown when there is no image. */
  fallbackTone?: "muted" | "primary";
  /** How many initials to show. Defaults to all; pass 1 for first letter only. */
  initialsCount?: number;
};

export type GroupAvatarUser = {
  src?: string | null;
  name?: string;
  id?: string | number;
};

export type GroupAvatarsProps = {
  users: GroupAvatarUser[];
  maxCount?: number;
  size?: AvatarSize;
  isLoading?: boolean;
  className?: string;
  tooltip?: boolean;
  overflowContent?: (remaining: number) => ReactNode;
};

export type ActiveInactiveAvatarProps = BaseAvatarProps & {
  status?: "active" | "inactive";
  showStatus?: boolean;
};
