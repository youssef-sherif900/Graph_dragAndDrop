export type WidgetType = "ticker" | "trend" | "distribution" | "venue";

export interface WidgetMeta {
  id: string;
  type: WidgetType;
  title: string;
  /** Grid span in columns out of a 6-col grid, and row span in fixed-height units */
  colSpan: 2 | 3 | 4 | 6;
  rowSpan: 1 | 2;
  accent: AccentColor;
}

export type AccentColor = "teal" | "amber" | "indigo" | "rose";

export interface TickerMetric {
  id: string;
  label: string;
  value: string;
  delta: number; // signed percent
  accent: AccentColor;
}

export interface TrendPoint {
  time: string; // e.g. "18:00"
  ticketSales: number;
  checkIns: number;
  capacity: number;
}

export interface DistributionBucket {
  segment: string;
  count: number;
}

export interface VenueZone {
  zone: string;
  occupancy: number; // 0-100
  capacity: number;
}
