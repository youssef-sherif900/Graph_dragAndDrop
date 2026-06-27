"use client";

import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { TrendPoint } from "@/lib/types";

const tickStyle = {
  fontSize: 11,
  fontFamily: "var(--font-mono)",
  fill: "var(--color-text-tertiary)",
};

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-[var(--color-border-hover)] bg-[var(--color-panel-raised)] px-3 py-2 shadow-xl">
      <p className="font-mono text-xs text-[var(--color-text-tertiary)] mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="font-mono text-xs flex items-center gap-2" style={{ color: p.color }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.color }} />
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export function TrendLineChart({ data }: { data: TrendPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <defs>
          <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent-teal)" stopOpacity={0.25} />
            <stop offset="100%" stopColor="var(--color-accent-teal)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="time" tick={tickStyle} axisLine={{ stroke: "var(--color-border)" }} tickLine={false} />
        <YAxis
          yAxisId="left"
          tick={tickStyle}
          axisLine={false}
          tickLine={false}
          width={36}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tick={tickStyle}
          axisLine={false}
          tickLine={false}
          width={36}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="ticketSales"
          name="Ticket Sales"
          stroke="var(--color-accent-teal)"
          strokeWidth={2}
          fill="url(#salesGradient)"
          dot={false}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="checkIns"
          name="Check-ins"
          stroke="var(--color-accent-amber)"
          strokeWidth={2}
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
