"use client";

import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type RadialStatTone = "chart-1" | "chart-2" | "chart-3";

interface RadialStatProps {
  label: string;
  value: string;
  /** 0–100. Drives the ring fill. */
  progress: number;
  delta?: { value: string; direction: "up" | "down" };
  tone?: RadialStatTone;
  icon?: ReactNode;
}

const TONE_STROKE: Record<RadialStatTone, string> = {
  "chart-1": "stroke-chart-1",
  "chart-2": "stroke-chart-2",
  "chart-3": "stroke-chart-3",
};

const TONE_TEXT: Record<RadialStatTone, string> = {
  "chart-1": "text-chart-1",
  "chart-2": "text-chart-2",
  "chart-3": "text-chart-3",
};

const SIZE = 84;
const STROKE = 7;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function RadialStat(props: RadialStatProps) {
  const { label, value, progress, delta, tone = "chart-1", icon } = props;
  const clamped = Math.min(100, Math.max(0, progress));
  const dashOffset = CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <div className="flex items-center justify-between gap-5 rounded-card border border-border bg-card p-6 shadow-card">
      <div className="flex min-w-0 flex-col gap-3">
        {delta && (
          <span
            className={cn(
              "inline-flex w-fit items-center gap-1 rounded-pill px-2 py-0.5 text-xs font-semibold",
              delta.direction === "up" ? "bg-success/10 text-success" : "bg-danger/10 text-danger",
            )}
          >
            {delta.direction === "up" ? (
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            ) : (
              <ArrowDownRight className="size-3.5" aria-hidden="true" />
            )}
            {delta.value}
          </span>
        )}

        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
          <span className="font-display text-3xl font-semibold tracking-tight text-card-foreground">
            {value}
          </span>
        </div>
      </div>

      <div className="relative flex shrink-0 items-center justify-center">
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="-rotate-90"
          role="img"
          aria-label={`${label}: ${clamped}%`}
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            strokeWidth={STROKE}
            className="stroke-muted"
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            strokeWidth={STROKE}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className={cn("transition-[stroke-dashoffset] duration-700 ease-out", TONE_STROKE[tone])}
          />
        </svg>
        <span className={cn("absolute flex items-center justify-center", TONE_TEXT[tone])}>
          {icon ?? <span className="text-sm font-semibold">{clamped}%</span>}
        </span>
      </div>
    </div>
  );
}
