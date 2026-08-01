"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Toast, ToastTone } from "./ToastProvider";

const TONE_MAP = {
  info: { accent: "text-info", Icon: Info },
  success: { accent: "text-success", Icon: CheckCircle2 },
  warning: { accent: "text-warning", Icon: TriangleAlert },
  danger: { accent: "text-danger", Icon: AlertCircle },
} as const satisfies Record<ToastTone, { accent: string; Icon: typeof Info }>;

type ToastViewportProps = {
  toasts: Toast[];
  onDismiss: (id: string) => void;
};

/** Fixed stack of active toasts. Rendered by ToastProvider — not directly. */
export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-4 right-4 z-[99999] flex w-full max-w-sm flex-col gap-2"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const { accent, Icon } = TONE_MAP[toast.tone];

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className={cn(
                "pointer-events-auto flex gap-3 rounded-xl border border-border",
                "bg-card px-4 py-3 shadow-card",
              )}
            >
              <Icon className={cn("mt-0.5 size-4.5 shrink-0", accent)} aria-hidden="true" />

              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-sm font-semibold text-foreground">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs text-muted-foreground">{toast.description}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                aria-label="Dismiss notification"
                className="-mr-1 -mt-1 h-fit cursor-pointer rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
