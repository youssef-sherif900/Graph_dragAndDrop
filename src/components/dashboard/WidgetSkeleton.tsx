import type { WidgetType } from "@/lib/types";
import type { CSSProperties } from "react";

function ShimmerBlock({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`animate-shimmer rounded-md bg-[var(--color-panel-raised)] ${className}`}
      style={style}
    />
  );
}

function TickerSkeleton() {
  return (
    <div className="flex items-center gap-8 h-full overflow-hidden">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-1.5 shrink-0">
          <ShimmerBlock className="h-2.5 w-20" />
          <ShimmerBlock className="h-4 w-16" />
        </div>
      ))}
    </div>
  );
}

function TrendSkeleton() {
  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex gap-4">
        <ShimmerBlock className="h-3 w-24" />
        <ShimmerBlock className="h-3 w-24" />
      </div>
      <div className="flex-1 flex items-end gap-1 px-1">
        {[40, 55, 35, 70, 60, 80, 65, 90, 75, 95, 85, 60].map((h, i) => (
          <ShimmerBlock key={i} className="flex-1" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="flex justify-between">
        {Array.from({ length: 6 }).map((_, i) => (
          <ShimmerBlock key={i} className="h-2 w-8" />
        ))}
      </div>
    </div>
  );
}

function DistributionSkeleton() {
  return (
    <div className="flex flex-col h-full gap-2.5 justify-center">
      {[85, 60, 95, 40, 70].map((w, i) => (
        <div key={i} className="flex items-center gap-2">
          <ShimmerBlock className="h-2.5 w-16 shrink-0" />
          <ShimmerBlock className="h-5 flex-1" style={{ maxWidth: `${w}%` }} />
        </div>
      ))}
    </div>
  );
}

function VenueSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 h-full">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-2 justify-center">
          <ShimmerBlock className="h-2.5 w-20" />
          <ShimmerBlock className="h-2 w-full" />
        </div>
      ))}
    </div>
  );
}

export function WidgetSkeleton({ type }: { type: WidgetType }) {
  switch (type) {
    case "ticker":
      return <TickerSkeleton />;
    case "trend":
      return <TrendSkeleton />;
    case "distribution":
      return <DistributionSkeleton />;
    case "venue":
      return <VenueSkeleton />;
    default:
      return <ShimmerBlock className="h-full w-full" />;
  }
}
