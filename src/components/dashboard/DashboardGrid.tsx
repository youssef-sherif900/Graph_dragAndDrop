"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { RotateCcw } from "lucide-react";

import { WidgetCard } from "./WidgetCard";
import { WidgetSkeleton } from "./WidgetSkeleton";
import { LiveTicker } from "@/components/widgets/LiveTicker";
import { TrendLineChart } from "@/components/widgets/TrendLineChart";
import { DistributionBarChart } from "@/components/widgets/DistributionBarChart";
import { VenueOccupancy } from "@/components/widgets/VenueOccupancy";

import { useLocalStorageOrder } from "@/lib/useLocalStorageOrder";
import {
  generateTrendData,
  generateDistributionData,
  generateVenueZones,
  generateTickerMetrics,
} from "@/lib/mockData";
import type { WidgetMeta } from "@/lib/types";

const WIDGETS: WidgetMeta[] = [
  { id: "ticker", type: "ticker", title: "Live Event Pulse", colSpan: 6, rowSpan: 1, accent: "teal" },
  { id: "trend", type: "trend", title: "Ticket Sales vs. Check-ins", colSpan: 4, rowSpan: 2, accent: "teal" },
  { id: "distribution", type: "distribution", title: "Attendee Segments", colSpan: 2, rowSpan: 2, accent: "indigo" },
  { id: "venue", type: "venue", title: "Venue Occupancy by Zone", colSpan: 3, rowSpan: 1, accent: "amber" },
];

const STORAGE_KEY = "pulse-dashboard-layout-v1";
const DEFAULT_ORDER = WIDGETS.map((w) => w.id);

export function DashboardGrid() {
  const [loading, setLoading] = useState(true);
  const [announcement, setAnnouncement] = useState("");
  const { order, updateOrder, resetOrder, hydrated } = useLocalStorageOrder(
    STORAGE_KEY,
    DEFAULT_ORDER
  );

  // Simulate initial data fetch latency so skeletons are visible & demonstrable
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  const trendData = useMemo(() => generateTrendData(), []);
  const distributionData = useMemo(() => generateDistributionData(), []);
  const venueZones = useMemo(() => generateVenueZones(), []);
  const tickerMetrics = useMemo(() => generateTickerMetrics(), []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const widgetsById = useMemo(
    () => Object.fromEntries(WIDGETS.map((w) => [w.id, w])),
    []
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = order.indexOf(String(active.id));
    const newIndex = order.indexOf(String(over.id));
    if (oldIndex === -1 || newIndex === -1) return;
    const next = arrayMove(order, oldIndex, newIndex);
    updateOrder(next);
    const movedWidget = widgetsById[String(active.id)];
    setAnnouncement(
      `${movedWidget?.title ?? "Widget"} moved to position ${newIndex + 1} of ${next.length}.`
    );
  }

  function handleResetOrder() {
    resetOrder();
    setAnnouncement("Layout reset to default order.");
  }

  const orderedWidgets = (hydrated ? order : DEFAULT_ORDER)
    .map((id) => widgetsById[id])
    .filter(Boolean);

  function renderWidgetContent(widget: WidgetMeta) {
    if (loading) return <WidgetSkeleton type={widget.type} />;
    switch (widget.type) {
      case "ticker":
        return <LiveTicker initialMetrics={tickerMetrics} />;
      case "trend":
        return <TrendLineChart data={trendData} />;
      case "distribution":
        return <DistributionBarChart data={distributionData} />;
      case "venue":
        return <VenueOccupancy zones={venueZones} />;
      default:
        return null;
    }
  }

  return (
    <div>
      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-[var(--color-text-tertiary)]">
          Drag the grip handle on any card to rearrange. Your layout is saved automatically.
        </p>
        <button
          type="button"
          onClick={handleResetOrder}
          className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors px-2.5 py-1.5 rounded-md border border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
        >
          <RotateCcw size={12} />
          Reset layout
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={orderedWidgets.map((w) => w.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 auto-rows-[180px]">
            {orderedWidgets.map((widget) => (
              <WidgetCard
                key={widget.id}
                id={widget.id}
                title={widget.title}
                accent={widget.accent}
                colSpan={widget.colSpan}
                rowSpan={widget.rowSpan}
              >
                {renderWidgetContent(widget)}
              </WidgetCard>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
