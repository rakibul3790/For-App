import { animate, AnimatePresence, motion, motionValue, useMotionValue, useTransform, type MotionValue } from 'framer-motion';
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { APPS, LABEL } from './apps';
import { AppIcon } from '../ui/AppIcon';
import { useOS, type OSWindow } from './store';
import { STATUS_H } from './StatusBar';

class AppErrorBoundary extends Component<{ children: ReactNode; name: string }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  render() {
    if (this.state.err) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 bg-oui-bg p-8 text-center">
          <div className="text-[18px] font-semibold">{this.props.name} isn't responding</div>
          <div className="text-[13px] text-oui-sub">{this.state.err}</div>
          <button className="mt-4 rounded-full bg-oui-card px-6 py-2.5" onClick={() => this.setState({ err: null })}>Restart app</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const SCALE = 0.68;
const scrollX = motionValue(0);

function Window({ win, active, recents, slotIndex, count, top, bottom, onClose }: {
  win: OSWindow; active: boolean; recents: boolean; slotIndex: number; count: number; top: number; bottom: number; onClose: () => void;
}) {
  const { focusWindow } = useOS();
  const app = APPS[win.appId];
  const App = app.component;
  const visible = active || recents;
  const [hidden, setHidden] = useState(!visible);
  useEffect(() => { if (visible) setHidden(false); }, [visible]);

  const vw = window.innerWidth;
  const vh = window.innerHeight - top - bottom;
  const spacing = vw * SCALE + 18;

  // Recents geometry: slot offset + shared horizontal scroll + this card's own vertical swipe.
  const slot = useMotionValue(0);
  const cardY = useMotionValue(0);
  const x = useTransform([slot, scrollX] as MotionValue<number>[], ([a, b]) => (a as number) + (b as number));
  useEffect(() => {
    const target = recents ? (slotIndex - (count - 1)) * spacing : 0;
    animate(slot, target, { type: 'spring', stiffness: 380, damping: 38 });
    if (!recents) animate(cardY, 0, { duration: 0.2 });
  }, [recents, slotIndex, count, spacing, slot, cardY]);

  // Grow from / shrink into the launcher icon.
  const o = win.origin;
  const ox = o ? o.x + o.w / 2 : vw / 2;
  const oy = o ? o.y + o.h / 2 - top : vh / 2;
  const iconScale = o ? Math.max(0.08, o.w / vw) : 0.85;
  const target = recents
    ? { scale: SCALE, opacity: 1, borderRadius: 34 / SCALE }
    : active ? { scale: 1, opacity: 1, borderRadius: 0 } : { scale: win.minimized ? iconScale : 0.92, opacity: 0, borderRadius: 48 };

  // Pan handling for a recents card: sideways = scroll list, up = close app.
  const pan = useRef<{ axis: 'x' | 'y' | null; sx: number }>({ axis: null, sx: 0 });

  return (
    <motion.div
      className="absolute inset-x-0"
      style={{ top, bottom, x: recents ? x : 0, y: cardY, zIndex: active && !recents ? 20 : 10 + slotIndex, visibility: hidden ? 'hidden' : 'visible', pointerEvents: visible ? 'auto' : 'none' }}
    >
      {recents && (
        <motion.div
          className="absolute left-0 right-0 flex items-center justify-center gap-2 text-[15px] font-semibold"
          style={{ top: (vh - vh * SCALE) / 2 - 46 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        >
          <AppIcon appId={win.appId} size={30} /> {LABEL[win.appId]}
        </motion.div>
      )}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ background: app.bg, transformOrigin: recents ? '50% 50%' : `${ox}px ${oy}px`, boxShadow: recents ? '0 20px 60px rgba(0,0,0,.5)' : 'none' }}
        initial={{ scale: iconScale, opacity: 0, borderRadius: 48 }}
        animate={target}
        transition={{ type: 'spring', stiffness: 400, damping: 38, mass: 0.9 }}
        onAnimationComplete={() => { if (!visible) setHidden(true); }}
      >
        <AppErrorBoundary name={app.name}>
          <Suspense fallback={<div className="h-full" style={{ background: app.bg }} />}>
            <App windowId={win.id} launchArgs={win.launchArgs} />
          </Suspense>
        </AppErrorBoundary>
        {recents && (
          <motion.div
            className="absolute inset-0 z-50"
            style={{ touchAction: 'none' }}
            onPanStart={(_, i) => { pan.current = { axis: Math.abs(i.delta.x) > Math.abs(i.delta.y) ? 'x' : 'y', sx: scrollX.get() }; }}
            onPan={(_, i) => {
              if (pan.current.axis === 'x') scrollX.set(pan.current.sx + i.offset.x);
              else cardY.set(Math.min(0, i.offset.y));
            }}
            onPanEnd={(_, i) => {
              if (pan.current.axis === 'x') snapScroll(count, spacing, i.velocity.x);
              else if (i.offset.y < -140 || i.velocity.y < -700) animate(cardY, -window.innerHeight, { duration: 0.22 }).then(onClose);
              else animate(cardY, 0, { type: 'spring', stiffness: 500, damping: 35 });
            }}
            onTap={() => focusWindow(win.id)}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

function snapScroll(count: number, spacing: number, velocity = 0) {
  const projected = scrollX.get() + velocity * 0.18;
  const idx = Math.min(count - 1, Math.max(0, Math.round(projected / spacing)));
  animate(scrollX, idx * spacing, { type: 'spring', stiffness: 300, damping: 34 });
}

/**
 * Keeps every opened app mounted (state survives switching) and shows only the active one.
 * In Recents, the real windows shrink into cards (live previews, like One UI).
 */
export function WindowManager({ navH }: { navH: number }) {
  const { windows, activeId, overlay, closeWindow, closeAll, goHome } = useOS();
  const recents = overlay === 'recents';
  const ordered = [...windows].sort((a, b) => a.lastActive - b.lastActive);
  const spacing = window.innerWidth * SCALE + 18;
  const bgPan = useRef(0);

  useEffect(() => { if (recents) scrollX.set(0); }, [recents]);

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      <AnimatePresence>
        {recents && (
          <motion.div
            key="recents-bg"
            className="pointer-events-auto absolute inset-0"
            style={{ background: 'rgba(8,8,12,.5)', WebkitBackdropFilter: 'blur(30px)', backdropFilter: 'blur(30px)', touchAction: 'none' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onPanStart={() => { bgPan.current = scrollX.get(); }}
            onPan={(_, i) => scrollX.set(bgPan.current + i.offset.x)}
            onPanEnd={(_, i) => snapScroll(ordered.length, spacing, i.velocity.x)}
            onTap={goHome}
          >
            {ordered.length === 0 && <div className="flex h-full items-center justify-center text-[16px] text-white/65">No recent apps</div>}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="pointer-events-auto">
        {ordered.map((w, i) => (
          <Window
            key={w.id} win={w} active={w.id === activeId} recents={recents}
            slotIndex={i} count={ordered.length} top={STATUS_H} bottom={navH}
            onClose={() => closeWindow(w.id)}
          />
        ))}
      </div>
      <AnimatePresence>
        {recents && ordered.length > 0 && (
          <motion.button
            key="closeall"
            className="pointer-events-auto absolute bottom-[60px] left-1/2 z-[45] -translate-x-1/2 rounded-full px-7 py-3 text-[15px] font-semibold"
            style={{ background: 'rgba(255,255,255,.16)', WebkitBackdropFilter: 'blur(20px)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            onClick={closeAll}
          >
            Close all
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
