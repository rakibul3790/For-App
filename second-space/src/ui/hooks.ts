import { useEffect, useRef, useState } from 'react';
import { registerBack, useOS } from '../os/store';

/** Register an in-app Back handler (return true when you handled it). */
export function useBack(windowId: string, handler: () => boolean) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => registerBack(windowId, () => ref.current()), [windowId]);
}

/** True when this app window is the one on screen with nothing covering it. */
export function useIsForeground(windowId: string) {
  return useOS((s) => s.activeId === windowId && s.overlay === 'none' && !s.locked);
}

/** Object URL for a Blob that is revoked automatically. */
export function useObjectUrl(blob: Blob | null | undefined) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!blob) { setUrl(null); return; }
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  return url;
}

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

export function useLongPress(cb: () => void, ms = 480) {
  const t = useRef<ReturnType<typeof setTimeout>>();
  const fired = useRef(false);
  return {
    onPointerDown: () => { fired.current = false; t.current = setTimeout(() => { fired.current = true; navigator.vibrate?.(15); cb(); }, ms); },
    onPointerUp: () => clearTimeout(t.current),
    onPointerLeave: () => clearTimeout(t.current),
    onPointerCancel: () => clearTimeout(t.current),
    /** call in onClick: returns true when the click was really the end of a long press */
    wasLong: () => fired.current,
  };
}
