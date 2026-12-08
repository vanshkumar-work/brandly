"use client";

import { useState } from "react";
import type { DailySubmissionPoint } from "@/lib/admin/queries";

export function SubmissionsChart({
  data,
}: {
  data: DailySubmissionPoint[];
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const maxTotal = Math.max(1, ...data.map((d) => d.total));
  const chartWidth = 720;
  const chartHeight = 200;
  const padLeft = 28;
  const padRight = 10;
  const padTop = 16;
  const padBottom = 26;
  const plotWidth = chartWidth - padLeft - padRight;
  const plotHeight = chartHeight - padTop - padBottom;
  const stepWidth = plotWidth / Math.max(1, data.length);
  const barWidth = Math.max(6, stepWidth * 0.62);

  const activePoint =
    hoveredIdx !== null ? data[hoveredIdx] : data[data.length - 1];

  const tickValues = [0, Math.ceil(maxTotal / 2), maxTotal];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-muted">
        <span>
          {activePoint ? (
            <>
              <strong className="text-navy">{activePoint.label}</strong>:{" "}
              <strong className="text-accent">{activePoint.total}</strong> total
              ({activePoint.creators} creators, {activePoint.brands} brands,{" "}
              {activePoint.contact} contact)
            </>
          ) : (
            "Last 30 days"
          )}
        </span>
        <span>Peak: {maxTotal}/day</span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="h-52 w-full min-w-[420px]"
          role="img"
          aria-label="Daily submissions chart for the last 30 days"
        >
          {/* Horizontal grid lines */}
          {tickValues.map((val, idx) => {
            const ratio = maxTotal === 0 ? 0 : val / maxTotal;
            const y = padTop + plotHeight - ratio * plotHeight;
            return (
              <g key={`${val}-${idx}`}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={chartWidth - padRight}
                  y2={y}
                  className="stroke-border-warm dark:stroke-[#22304A]"
                  strokeWidth="1"
                  strokeDasharray={val === 0 ? undefined : "3 3"}
                />
                <text
                  x={padLeft - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-slate-muted text-[10px]"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Bars */}
          {data.map((point, index) => {
            const barHeight =
              point.total === 0
                ? 2
                : Math.max(4, (point.total / maxTotal) * plotHeight);
            const x =
              padLeft + index * stepWidth + (stepWidth - barWidth) / 2;
            const y = padTop + plotHeight - barHeight;
            const isHovered = hoveredIdx === index;

            return (
              <g
                key={point.date}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx(index)}
                className="cursor-pointer"
              >
                <rect
                  x={padLeft + index * stepWidth}
                  y={padTop}
                  width={stepWidth}
                  height={plotHeight}
                  fill="transparent"
                />
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx="3"
                  className={
                    point.total === 0
                      ? "fill-border-warm/60 dark:fill-[#22304A]"
                      : isHovered
                        ? "fill-navy dark:fill-[#F1EEE9]"
                        : "fill-accent dark:fill-[#E08A6B]"
                  }
                />
                {(index === 0 ||
                  index === 9 ||
                  index === 19 ||
                  index === data.length - 1) && (
                  <text
                    x={x + barWidth / 2}
                    y={chartHeight - 6}
                    textAnchor="middle"
                    className="fill-slate-muted text-[10px]"
                  >
                    {point.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
