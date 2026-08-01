"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface DonutChartDatum {
  label: string;
  value: number;
  tone: "chart-1" | "chart-2" | "chart-3";
}

interface DonutChartProps {
  data: DonutChartDatum[];
  centerLabel: string;
  centerValue: string;
  size?: number;
}

const STROKE_HEX: Record<DonutChartDatum["tone"], string> = {
  "chart-1": "var(--chart-1)",
  "chart-2": "var(--chart-2)",
  "chart-3": "var(--chart-3)",
};

const TONE_DOT: Record<DonutChartDatum["tone"], string> = {
  "chart-1": "bg-chart-1",
  "chart-2": "bg-chart-2",
  "chart-3": "bg-chart-3",
};

const GAP_DEGREES = 3;

export function DonutChart(props: DonutChartProps) {
  const { data, centerLabel, centerValue, size = 168 } = props;
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const total = data.reduce((sum, d) => sum + d.value, 0);
  const stroke = 20;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const segments = data.reduce<
    Array<DonutChartDatum & { dashLength: number; rotation: number; index: number }>
  >((accumulated, datum, index) => {
    const rotation = accumulated.reduce((sum, segment) => sum + (segment.value / total) * 360, 0);
    const shareDegrees = total > 0 ? (datum.value / total) * 360 : 0;
    const segmentDegrees = Math.max(shareDegrees - GAP_DEGREES, 0);
    const dashLength = (segmentDegrees / 360) * circumference;

    accumulated.push({ ...datum, dashLength, rotation, index });
    return accumulated;
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-8">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            className="stroke-muted"
          />
          {segments.map((segment) => (
            <circle
              key={segment.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={STROKE_HEX[segment.tone]}
              strokeWidth={stroke}
              strokeDasharray={`${segment.dashLength} ${circumference - segment.dashLength}`}
              strokeDashoffset={-((segment.rotation / 360) * circumference)}
              strokeLinecap="round"
              onMouseEnter={() => setHoverIndex(segment.index)}
              onMouseLeave={() => setHoverIndex(null)}
              className={cn(
                "cursor-pointer transition-opacity duration-150",
                hoverIndex !== null && hoverIndex !== segment.index ? "opacity-40" : "opacity-100",
              )}
            >
              <title>{`${segment.label}: ${segment.value}`}</title>
            </circle>
          ))}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <span className="font-display text-2xl font-semibold tracking-tight text-card-foreground">
            {centerValue}
          </span>
          <span className="text-xs text-muted-foreground">{centerLabel}</span>
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {data.map((datum, index) => {
          const share = total > 0 ? Math.round((datum.value / total) * 100) : 0;

          return (
            <li
              key={datum.label}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
              className={cn(
                "flex items-center gap-2.5 text-sm transition-opacity",
                hoverIndex !== null && hoverIndex !== index ? "opacity-50" : "opacity-100",
              )}
            >
              <span className={cn("size-2.5 shrink-0 rounded-full", TONE_DOT[datum.tone])} aria-hidden="true" />
              <span className="text-card-foreground">{datum.label}</span>
              <span className="ml-auto font-medium text-muted-foreground tabular-nums">{share}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
