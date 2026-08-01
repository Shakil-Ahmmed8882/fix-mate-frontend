"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { format24To12, parseTo12, to24 } from "@/design-system/time/util/formatTime";
import { ScrollColumn } from "./ScrollColumn";

const HOURS_12 = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));
const PERIODS = ["AM", "PM"] as const;

type TimePickerProps = {
  /** 24-hour clock string, e.g. "14:05". */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

/**
 * Hour / minute / AM-PM scroll picker. Value in and out is always a 24-hour
 * "HH:mm" string; the 12-hour display is presentation only.
 */
export function TimePicker(props: TimePickerProps) {
  const { value, onChange, placeholder = "Select time", className } = props;

  const [isOpen, setIsOpen] = useState(false);

  const parsed = parseTo12(value);
  const hour = parsed.hour12 || "12";
  const minute = parsed.minute || "00";
  const period = parsed.period;

  function commit(nextHour: string, nextMinute: string, nextPeriod: "AM" | "PM") {
    onChange(to24(nextHour, nextMinute, nextPeriod));
  }

  return (
    <div className={cn("relative w-full", className)}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-pill border border-border",
          "bg-card px-5 py-3 text-left text-sm transition-colors hover:border-muted-foreground/40",
          "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          !value && "text-muted-foreground",
          isOpen && "border-primary/40",
        )}
      >
        <span>{value ? format24To12(value) : placeholder}</span>
        <Clock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      </button>

      {isOpen && (
        <>
          {/* Click-away layer */}
          <div className="fixed inset-0 z-100" onClick={() => setIsOpen(false)} />

          <div className="absolute left-0 top-full z-101 mt-1.5 w-full min-w-[200px] max-w-[240px] rounded-xl border border-border bg-card p-3 shadow-card">
            <div className="flex gap-2">
              <ScrollColumn
                label="Hour"
                items={HOURS_12}
                selected={hour}
                onSelect={(next) => commit(next, minute, period)}
              />
              <ScrollColumn
                label="Min"
                items={MINUTES}
                selected={minute}
                onSelect={(next) => commit(hour, next, period)}
              />
              <ScrollColumn
                label="AM/PM"
                items={PERIODS}
                selected={period}
                onSelect={(next) => commit(hour, minute, next)}
                closeOnSelect
                onClose={() => setIsOpen(false)}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-2 w-full cursor-pointer rounded-lg bg-primary py-3 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Done
            </button>
          </div>
        </>
      )}
    </div>
  );
}
