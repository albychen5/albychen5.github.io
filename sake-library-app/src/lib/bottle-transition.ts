export interface BottleTransitionRect {
  slug: string;
  left: number;
  top: number;
  width: number;
  height: number;
  timestamp: number;
}

export interface GridReturnState {
  scrollY: number;
  search: string;
  filteredSlugs: string[];
  timestamp: number;
}

export interface SwipeTransition {
  direction: "next" | "prev";
  targetSlug: string;
  timestamp: number;
}

declare global {
  interface Window {
    __abcBottleOpen?: BottleTransitionRect;
    __abcBottleReturn?: BottleTransitionRect;
    __abcGridState?: GridReturnState;
    __abcSwipe?: SwipeTransition;
  }
}

export function setBottleOpenTransition(rect: BottleTransitionRect) {
  if (typeof window !== "undefined") {
    window.__abcBottleOpen = rect;
  }
}

export function consumeBottleOpenTransition(
  slug: string
): BottleTransitionRect | null {
  if (typeof window === "undefined" || !window.__abcBottleOpen) return null;
  const data = window.__abcBottleOpen;
  window.__abcBottleOpen = undefined;
  if (data.slug !== slug || Date.now() - data.timestamp > 4000) return null;
  return data;
}

export function setBottleReturnTransition(rect: BottleTransitionRect) {
  if (typeof window !== "undefined") {
    window.__abcBottleReturn = rect;
  }
}

export function consumeBottleReturnTransition(): BottleTransitionRect | null {
  if (typeof window === "undefined" || !window.__abcBottleReturn) return null;
  const data = window.__abcBottleReturn;
  window.__abcBottleReturn = undefined;
  if (Date.now() - data.timestamp > 4000) return null;
  return data;
}

export function saveGridState(state: Omit<GridReturnState, "timestamp">) {
  if (typeof window === "undefined") return;
  const payload: GridReturnState = { ...state, timestamp: Date.now() };
  window.__abcGridState = payload;
  try {
    sessionStorage.setItem("abc_sake_grid_state", JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

export function getGridState(): GridReturnState | null {
  if (typeof window === "undefined") return null;
  if (window.__abcGridState) return window.__abcGridState;
  try {
    const raw = sessionStorage.getItem("abc_sake_grid_state");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GridReturnState;
    window.__abcGridState = parsed;
    return parsed;
  } catch {
    return null;
  }
}

export function setSwipeTransition(swipe: Omit<SwipeTransition, "timestamp">) {
  if (typeof window !== "undefined") {
    window.__abcSwipe = { ...swipe, timestamp: Date.now() };
  }
}

export function consumeSwipeTransition(slug: string): SwipeTransition | null {
  if (typeof window === "undefined" || !window.__abcSwipe) return null;
  const data = window.__abcSwipe;
  window.__abcSwipe = undefined;
  if (data.targetSlug !== slug || Date.now() - data.timestamp > 4000) {
    return null;
  }
  return data;
}
