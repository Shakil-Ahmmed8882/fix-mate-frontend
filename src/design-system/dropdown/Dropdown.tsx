"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type DropdownOption<T> = {
  value: T;
  label: string;
};

type DropdownProps<T> = {
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  trigger: ReactNode;
  /** Horizontal alignment of the panel against the trigger. */
  align?: "start" | "end";
  /** Match the panel width to the trigger (field-style dropdown). */
  matchTriggerWidth?: boolean;
  contentClassName?: string;
  className?: string;
};

/**
 * Single-select dropdown with no external popover dependency.
 * Closes on selection, outside click, and Escape.
 */
export function Dropdown<T extends string | number>(props: DropdownProps<T>) {
  const {
    options,
    value,
    onChange,
    trigger,
    align = "end",
    matchTriggerWidth = false,
    contentClassName,
    className,
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click / Escape while open.
  useEffect(() => {
    if (!isOpen) return;

    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  function handleSelect(next: T) {
    onChange(next);
    setIsOpen(false);
  }

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={cn("cursor-pointer", matchTriggerWidth && "w-full")}
      >
        {trigger}
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={cn(
            "absolute top-full z-50 mt-2 overflow-hidden rounded-lg border border-border bg-card shadow-card",
            align === "end" ? "right-0" : "left-0",
            matchTriggerWidth ? "w-full" : "w-50",
            contentClassName,
          )}
        >
          <div className="flex max-h-64 flex-col overflow-y-auto">
            {options.map((option) => {
              const isActive = value === option.value;

              return (
                <button
                  key={String(option.value)}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "cursor-pointer px-3 py-2 text-left text-sm transition-colors",
                    isActive
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-foreground hover:bg-muted",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
