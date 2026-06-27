"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import type { TickerMetric } from "@/lib/types";
import { jitterTickerMetrics } from "@/lib/mockData";

const accentVar: Record<string, string> = {
  teal: "var(--color-accent-teal)",
  amber: "var(--color-accent-amber)",
  indigo: "var(--color-accent-indigo)",
  rose: "var(--color-accent-rose)",
};

function TickerItem({ metric }: { metric: TickerMetric }) {
  const isUp = metric.delta >= 0;
  return (
    <div className="flex items-center gap-3 shrink-0 px-6">
      <span
        className="h-1.5 w-1.5 rounded-full animate-pulse-dot shrink-0"
        style={{ backgroundColor: accentVar[metric.accent] }}
        aria-hidden
      />
      <span className="text-xs text-[var(--color-text-secondary)] whitespace-nowrap">
        {metric.label}
      </span>
      <span className="font-mono text-sm font-medium text-[var(--color-text-primary)] whitespace-nowrap">
        {metric.value}
      </span>
      <span
        className={`flex items-center gap-0.5 font-mono text-xs whitespace-nowrap ${
          isUp ? "text-[var(--color-accent-teal)]" : "text-[var(--color-accent-rose)]"
        }`}
      >
        {isUp ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
        {Math.abs(metric.delta).toFixed(1)}%
      </span>
    </div>
  );
}

export function LiveTicker({ initialMetrics }: { initialMetrics: TickerMetric[] }) {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => jitterTickerMetrics(prev));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Duplicate the list so the scroll loop is seamless
  const loopMetrics = [...metrics, ...metrics];

  return (
    <div
      className="relative h-full overflow-hidden flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex items-center animate-ticker"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {loopMetrics.map((m, i) => (
          <TickerItem key={`${m.id}-${i}`} metric={m} />
        ))}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[var(--color-panel)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--color-panel)] to-transparent" />
    </div>
  );
}
