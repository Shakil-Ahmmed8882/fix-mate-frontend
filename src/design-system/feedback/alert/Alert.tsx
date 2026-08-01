import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

type AlertTone = "info" | "success" | "warning" | "danger";

type AlertProps = {
  tone?: AlertTone;
  title?: string;
  children?: ReactNode;
  /** Renders a dismiss button when provided. */
  onDismiss?: () => void;
  className?: string;
};

const TONE_MAP = {
  info: { wrap: "border-info/20 bg-info/5 text-info", Icon: Info },
  success: { wrap: "border-success/20 bg-success/5 text-success", Icon: CheckCircle2 },
  warning: { wrap: "border-warning/20 bg-warning/5 text-warning", Icon: TriangleAlert },
  danger: { wrap: "border-danger/20 bg-danger/5 text-danger", Icon: AlertCircle },
} as const satisfies Record<AlertTone, { wrap: string; Icon: typeof Info }>;

/**
 * Inline banner for form errors, permission notices and API failures.
 * For transient confirmations use the Toast instead.
 */
export function Alert({ tone = "info", title, children, onDismiss, className }: AlertProps) {
  const { wrap, Icon } = TONE_MAP[tone];

  return (
    <div
      role="alert"
      className={cn("flex gap-3 rounded-lg border px-4 py-3", wrap, className)}
    >
      <Icon className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title && <p className="text-sm font-semibold">{title}</p>}
        {children && (
          <div className="text-sm text-foreground/80">{children}</div>
        )}
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="-mr-1 -mt-1 h-fit cursor-pointer rounded p-1 transition-opacity hover:opacity-70"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
