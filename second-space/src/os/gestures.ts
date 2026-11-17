import { useRef, type PointerEvent as RPE } from 'react';

export interface SwipeEnd { dx: number; dy: number; vx: number; vy: number; held: number }

/** Minimal pointer-based swipe recognizer (works with touch, mouse and pen). */
export function useSwipe(handlers: {
  onMove?: (dx: number, dy: number) => void;
  onEnd?: (e: SwipeEnd, start?: { x: number; y: number }) => void;
  onTap?: () => void;
  /** Thin strips (status bar, gesture bar) must grab the pointer at once or a fast swipe escapes them. */
  captureOnDown?: boolean;
}) {
  const st = useRef<{ x: number; y: number; t: number; lastY: number; lastT: number; stillSince: number; id: number } | null>(null);
  return {
    onPointerDown: (e: RPE) => {
      if (handlers.captureOnDown) { try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ } }
      st.current = { x: e.clientX, y: e.clientY, t: performance.now(), lastY: e.clientY, lastT: performance.now(), stillSince: performance.now(), id: e.pointerId };
    },
    onPointerMove: (e: RPE) => {
      const s = st.current;
      if (!s || s.id !== e.pointerId) return;
      const now = performance.now();
      if (Math.abs(e.clientY - s.lastY) > 4) s.stillSince = now;
      // Capture only once it's clearly a drag, so plain taps on children still click normally.
      if (Math.hypot(e.clientX - s.x, e.clientY - s.y) > 10 && !e.currentTarget.hasPointerCapture(e.pointerId)) {
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
      s.lastY = e.clientY;
      s.lastT = now;
      handlers.onMove?.(e.clientX - s.x, e.clientY - s.y);
    },
    onPointerUp: (e: RPE) => {
      const s = st.current;
      st.current = null;
      if (!s) return;
      const dt = Math.max(1, performance.now() - s.t);
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && dt < 400) { handlers.onTap?.(); return; }
      handlers.onEnd?.({ dx, dy, vx: dx / dt, vy: dy / dt, held: performance.now() - s.stillSince }, { x: s.x, y: s.y });
    },
    onPointerCancel: () => { st.current = null; handlers.onEnd?.({ dx: 0, dy: 0, vx: 0, vy: 0, held: 0 }); },
  };
}
