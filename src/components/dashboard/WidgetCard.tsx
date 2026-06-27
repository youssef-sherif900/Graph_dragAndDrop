"use client";

import { ReactNode } from "react";
import { GripVertical } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { AccentColor } from "@/lib/types";

const accentMap: Record<AccentColor, string> = {
  teal: "var(--color-accent-teal)",
  amber: "var(--color-accent-amber)",
  indigo: "var(--color-accent-indigo)",
  rose: "var(--color-accent-rose)",
};

interface WidgetCardProps {
  id: string;
  title: string;
  accent: AccentColor;
  colSpan: 2 | 3 | 4 | 6;
  rowSpan: 1 | 2;
  children: ReactNode;
  headerRight?: ReactNode;
}

const colSpanClass: Record<number, string> = {
  2: "col-span-2",
  3: "col-span-2 md:col-span-3",
  4: "col-span-2 md:col-span-4",
  6: "col-span-2 md:col-span-6",
};

const rowSpanClass: Record<number, string> = {
  1: "row-span-1",
  2: "row-span-2",
};

export function WidgetCard({
  id,
  title,
  accent,
  colSpan,
  rowSpan,
  children,
  headerRight,
}: WidgetCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${colSpanClass[colSpan]} ${rowSpanClass[rowSpan]} relative flex flex-col rounded-lg border bg-[var(--color-panel)] overflow-hidden ${
        isDragging ? "opacity-50 z-10 shadow-2xl" : "shadow-sm"
      }`}
    >
      {/* Accent bar — signals "live instrument" */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ backgroundColor: accentMap[accent] }}
        aria-hidden
      />

      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            aria-label={`Drag to reorder ${title}`}
            className="cursor-grab active:cursor-grabbing text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] shrink-0 touch-none"
            {...attributes}
            {...listeners}
          >
            <GripVertical size={16} />
          </button>
          <h3 className="font-display text-sm font-medium tracking-wide truncate text-[var(--color-text-primary)]">
            {title}
          </h3>
        </div>
        {headerRight}
      </div>

      <div className="flex-1 px-4 pb-4 min-h-0">{children}</div>
    </div>
  );
}
