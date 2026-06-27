"use client";

import type { VenueZone } from "@/lib/types";

function occupancyColor(pct: number) {
  if (pct >= 85) return "var(--color-accent-rose)";
  if (pct >= 65) return "var(--color-accent-amber)";
  return "var(--color-accent-teal)";
}

export function VenueOccupancy({ zones }: { zones: VenueZone[] }) {
  return (
    <div className="flex flex-col h-full justify-center gap-3.5">
      {zones.map((z) => (
        <div key={z.zone}>
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-xs text-[var(--color-text-secondary)]">{z.zone}</span>
            <span className="font-mono text-xs text-[var(--color-text-primary)]">
              {z.occupancy}%{" "}
              <span className="text-[var(--color-text-tertiary)]">
                · {Math.round((z.occupancy / 100) * z.capacity)}/{z.capacity}
              </span>
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--color-panel-raised)] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${z.occupancy}%`,
                backgroundColor: occupancyColor(z.occupancy),
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
