"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

type CalendarProps = {
  /** Currently selected day. */
  value?: Date | null;
  onChange?: (date: Date) => void;
  /** Days before this are not selectable. */
  minDate?: Date;
  /** Days after this are not selectable. */
  maxDate?: Date;
  className?: string;
};

/**
 * Month-grid date picker with no external calendar dependency.
 * Pair with `stampDateToUtc` when sending the value to an API.
 */
export function Calendar({ value, onChange, minDate, maxDate, className }: CalendarProps) {
  const [viewDate, setViewDate] = useState(() => startOfMonth(value ?? new Date()));

  const days = useMemo(() => buildMonthGrid(viewDate), [viewDate]);
  const today = stripTime(new Date());

  return (
    <div className={cn("w-full rounded-xl bg-card p-3", className)}>
      {/* Month navigation */}
      <div className="mb-2 flex items-center justify-between">
        <MonthNavButton
          label="Previous month"
          onClick={() => setViewDate((current) => addMonths(current, -1))}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </MonthNavButton>

        <span className="text-sm font-semibold text-foreground">
          {viewDate.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
        </span>

        <MonthNavButton
          label="Next month"
          onClick={() => setViewDate((current) => addMonths(current, 1))}
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </MonthNavButton>
      </div>

      {/* Weekday header */}
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((weekday) => (
          <span
            key={weekday}
            className="py-1 text-center text-[10px] font-medium uppercase text-muted-foreground"
          >
            {weekday}
          </span>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} />;

          const isSelected = !!value && isSameDay(day, value);
          const isToday = isSameDay(day, today);
          const isDisabled = isOutOfRange(day, minDate, maxDate);

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={isDisabled}
              onClick={() => onChange?.(day)}
              className={cn(
                "aspect-square cursor-pointer rounded-md text-sm transition-colors",
                "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-30",
                isSelected
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "text-foreground hover:bg-muted",
                !isSelected && isToday && "ring-1 ring-ring/40",
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MonthNavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {children}
    </button>
  );
}

// ── Date helpers (local time, no dependency) ──────────────────────────────────

function stripTime(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date: Date, count: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isOutOfRange(day: Date, minDate?: Date, maxDate?: Date): boolean {
  if (minDate && day < stripTime(minDate)) return true;
  if (maxDate && day > stripTime(maxDate)) return true;
  return false;
}

/** Month days padded with leading nulls so the 1st lands on its weekday. */
function buildMonthGrid(viewDate: Date): (Date | null)[] {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const leadingBlanks = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];
}
