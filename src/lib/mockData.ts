import type {
  TickerMetric,
  TrendPoint,
  DistributionBucket,
  VenueZone,
} from "./types";

/** Deterministic pseudo-random so server/client render match on first paint */
function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

export function generateTrendData(points = 24): TrendPoint[] {
  const rand = seededRandom(42);
  const data: TrendPoint[] = [];
  let sales = 120;
  let checkIns = 0;
  for (let i = 0; i < points; i++) {
    const hour = 9 + Math.floor(i / 2);
    const minute = i % 2 === 0 ? "00" : "30";
    sales += rand() * 60 - 10;
    sales = Math.max(40, sales);
    checkIns = i > points * 0.4 ? checkIns + rand() * 45 : checkIns + rand() * 5;
    data.push({
      time: `${String(hour).padStart(2, "0")}:${minute}`,
      ticketSales: Math.round(sales),
      checkIns: Math.round(Math.min(checkIns, sales * 0.95)),
      capacity: 480,
    });
  }
  return data;
}

export function generateDistributionData(): DistributionBucket[] {
  return [
    { segment: "Early Bird", count: 612 },
    { segment: "General", count: 1284 },
    { segment: "VIP", count: 284 },
    { segment: "Sponsor", count: 96 },
    { segment: "Press", count: 42 },
    { segment: "Staff", count: 58 },
  ];
}

export function generateVenueZones(): VenueZone[] {
  return [
    { zone: "Outdoor Plaza", occupancy: 71, capacity: 1200 },
    { zone: "VIP Lounge", occupancy: 92, capacity: 150 },
    { zone: "Food Court", occupancy: 63, capacity: 600 },
  ];
}

export function generateTickerMetrics(): TickerMetric[] {
  return [
    { id: "rev", label: "Live Revenue", value: "$184,920", delta: 4.2, accent: "teal" },
    { id: "checkins", label: "Check-ins / min", value: "38", delta: 12.5, accent: "amber" },
    { id: "occ", label: "Venue Occupancy", value: "76%", delta: 2.1, accent: "indigo" },
    { id: "wait", label: "Avg. Gate Wait", value: "4m 12s", delta: -8.4, accent: "rose" },
    { id: "social", label: "Social Mentions", value: "2,847", delta: 21.6, accent: "teal" },
    { id: "concession", label: "Concession Sales", value: "$42,310", delta: 6.8, accent: "amber" },
  ];
}

/** Simulates a small live tick — used client-side only, after mount */
export function jitterTickerMetrics(metrics: TickerMetric[]): TickerMetric[] {
  return metrics.map((m) => ({
    ...m,
    delta: m.delta + (Math.random() * 0.6 - 0.3),
  }));
}
