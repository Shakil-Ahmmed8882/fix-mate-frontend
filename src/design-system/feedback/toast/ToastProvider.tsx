"use client";

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { makeSelectorContext } from "@/design-system/shared-context/makeSelectorContext";
import { useContextSelector } from "@/design-system/shared-context/useContextSelector";
import { ToastViewport } from "./ToastViewport";

export type ToastTone = "info" | "success" | "warning" | "danger";

export type Toast = {
  id: string;
  tone: ToastTone;
  title: string;
  description?: string;
};

type ToastInput = {
  tone?: ToastTone;
  title: string;
  description?: string;
  /** Auto-dismiss delay in ms. Pass 0 to keep it until dismissed. */
  duration?: number;
};

type ToastContextValue = {
  toasts: Toast[];
  /** Queue a toast; returns its id so it can be dismissed early. */
  notify: (input: ToastInput) => string;
  dismiss: (id: string) => void;
};

const { Context: ToastContext, Provider: ToastContextProvider } =
  makeSelectorContext<ToastContextValue>("Toast");

const DEFAULT_DURATION = 4000;

/**
 * Mount once near the root. Toasts render in a fixed viewport above content.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Timers are cleared on dismiss so a manually-closed toast can't fire later.
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const counter = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    ({ tone = "info", title, description, duration = DEFAULT_DURATION }: ToastInput) => {
      counter.current += 1;
      const id = `toast-${counter.current}`;

      setToasts((current) => [...current, { id, tone, title, description }]);

      if (duration > 0) {
        timers.current.set(
          id,
          setTimeout(() => dismiss(id), duration),
        );
      }

      return id;
    },
    [dismiss],
  );

  const value = useMemo(() => ({ toasts, notify, dismiss }), [toasts, notify, dismiss]);

  return (
    <ToastContextProvider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContextProvider>
  );
}

/**
 * Fire a toast from anywhere under the provider:
 *   const { notify } = useToast();
 *   notify({ tone: "success", title: "Order accepted" });
 */
export function useToast() {
  const notify = useContextSelector(ToastContext, "Toast", (state) => state.notify);
  const dismiss = useContextSelector(ToastContext, "Toast", (state) => state.dismiss);

  return { notify, dismiss };
}
