"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface BarChartDatum {
  label: string;
  value: number;
}

interface BarChartProps {
  data: BarChartDatum[];
  height?: number;
  formatValue?: (value: number) => string;
  className?: string;
}

const DEFAULT_FORMAT = (value: number) => value.toLocaleString();

export function BarChart(props: BarChartProps) {
  const { data, height = 220, formatValue = DEFAULT_FORMAT, className } = props;
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const niceMax = Math.ceil(maxValue / 1000) * 1000 || maxValue;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((fraction) => Math.round(niceMax * fraction));

  return (
    <div className={cn("relative", className)}>
      <div className="flex gap-3" style={{ height }}>
        <div className="flex flex-col justify-between py-0.5 text-right">
          {[...ticks].reverse().map((tick) => (
            <span key={tick} className="text-[11px] text-muted-foreground tabular-nums">
              {formatValue(tick)}
            </span>
          ))}
        </div>

        <div className="relative flex flex-1 items-end gap-3 sm:gap-4">
          {ticks.map((tick) => (
            <div
              key={tick}
              aria-hidden="true"
              className="absolute inset-x-0 border-t border-chart-grid"
              style={{ bottom: `${(tick / niceMax) * 100}%` }}
            />
          ))}

          {data.map((datum, index) => {
            const barHeightPct = (datum.value / niceMax) * 100;
            const isHovered = hoverIndex === index;

            return (
              <div
                key={datum.label}
                className="relative z-10 flex flex-1 flex-col items-center justify-end gap-2"
                style={{ height: "100%" }}
              >
                <div className="relative flex w-full flex-1 items-end justify-center">
                  <button
                    type="button"
                    onMouseEnter={() => setHoverIndex(index)}
                    onMouseLeave={() => setHoverIndex(null)}
                    onFocus={() => setHoverIndex(index)}
                    onBlur={() => setHoverIndex(null)}
                    aria-label={`${datum.label}: ${formatValue(datum.value)}`}
                    className="group relative w-full max-w-9 cursor-pointer rounded-t-[4px] transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    style={{ height: `${barHeightPct}%` }}
                  >
                    <span
                      className={cn(
                        "absolute inset-0 rounded-t-[4px] bg-chart-1 transition-opacity",
                        isHovered ? "opacity-100" : "opacity-80",
                      )}
                    />

                    {isHovered && (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-card"
                      >
                        {formatValue(datum.value)}
                      </span>
                    )}
                  </button>
                </div>

                <span className="text-xs font-medium text-muted-foreground">{datum.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
