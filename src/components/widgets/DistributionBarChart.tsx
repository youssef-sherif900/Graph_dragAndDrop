"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import type { DistributionBucket } from "@/lib/types";

const tickStyle = {
  fontSize: 11,
  fontFamily: "var(--font-mono)",
  fill: "var(--color-text-tertiary)",
};

const barColors = [
  "var(--color-accent-teal)",
  "var(--color-accent-indigo)",
  "var(--color-accent-amber)",
  "var(--color-accent-rose)",
  "var(--color-accent-indigo)",
  "var(--color-accent-teal)",
];

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: DistributionBucket }[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-md border border-[var(--color-border-hover)] bg-[var(--color-panel-raised)] px-3 py-2 shadow-xl">
      <p className="font-mono text-xs text-[var(--color-text-tertiary)] mb-1">{item.segment}</p>
      <p className="font-mono text-sm text-[var(--color-text-primary)]">{item.count.toLocaleString()} attendees</p>
    </div>
  );
}

export function DistributionBarChart({ data }: { data: DistributionBucket[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="segment"
          tick={tickStyle}
          axisLine={{ stroke: "var(--color-border)" }}
          tickLine={false}
          interval={0}
          angle={-15}
          textAnchor="end"
          height={40}
        />
        <YAxis tick={tickStyle} axisLine={false} tickLine={false} width={36} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--color-border)", opacity: 0.3 }} />
        <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={48}>
          {data.map((_, i) => (
            <Cell key={i} fill={barColors[i % barColors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
