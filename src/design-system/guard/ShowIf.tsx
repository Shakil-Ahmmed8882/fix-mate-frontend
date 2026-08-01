import type { ReactNode } from "react";

/**
 * Conditional render guard — use instead of ternaries in JSX.
 */
type ShowIfProps = {
  condition: boolean;
  children: ReactNode;
};

export function ShowIf({ condition, children }: ShowIfProps) {
  if (!condition) return null;
  return <>{children}</>;
}
