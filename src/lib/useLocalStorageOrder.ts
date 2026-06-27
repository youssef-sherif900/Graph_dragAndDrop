"use client";

import { useEffect, useState } from "react";

/**
 * Persists an ordered list of widget IDs to localStorage.
 * Falls back to `defaultOrder` on the server and before hydration
 * to avoid SSR/client mismatches, then syncs from storage after mount.
 */
export function useLocalStorageOrder(
  storageKey: string,
  defaultOrder: string[]
) {
  const [order, setOrder] = useState<string[]>(defaultOrder);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Reading localStorage (an external system) and syncing it into React
    // state on mount is the sanctioned use case for setState-in-effect —
    // this can only run client-side, after hydration, exactly once per key.
    let nextOrder: string[] | null = null;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        // Guard against stale layouts referencing removed widgets
        const stillValid =
          parsed.every((id) => defaultOrder.includes(id)) &&
          defaultOrder.every((id) => parsed.includes(id));
        if (stillValid) {
          nextOrder = parsed;
        }
      }
    } catch {
      // Ignore malformed storage, keep default order
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from an external store (localStorage) on mount
    if (nextOrder) setOrder(nextOrder);
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  const updateOrder = (next: string[]) => {
    setOrder(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Storage might be unavailable (private mode, quota) — fail silently
    }
  };

  const resetOrder = () => {
    setOrder(defaultOrder);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  return { order, updateOrder, resetOrder, hydrated };
}
