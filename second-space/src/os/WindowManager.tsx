import { motion } from 'framer-motion';
import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import { APPS } from './apps';
import { useOS, type OSWindow } from './store';
import { STATUS_H } from './StatusBar';

class AppErrorBoundary extends Component<{ children: ReactNode; name: string }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  render() {
    if (this.state.err) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
          <div className="text-[18px] font-semibold">{this.props.name} stopped</div>
          <div className="text-[13px] text-oneui-sub">{this.state.err}</div>
          <button className="mt-4 rounded-full bg-white/10 px-6 py-2" onClick={() => this.setState({ err: null })}>Restart app</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function Window({ win, active, top, bottom }: { win: OSWindow; active: boolean; top: number; bottom: number }) {
  const app = APPS[win.appId];
  const App = app.component;
  const [hidden, setHidden] = useState(!active);
  useEffect(() => { if (active) setHidden(false); }, [active]);

  // Grow out of (and shrink back into) the icon the app was launched from.
  const vw = window.innerWidth;
  const vh = window.innerHeight - top - bottom;
  const o = win.origin;
  const ox = o ? o.x + o.w / 2 : vw / 2;
  const oy = o ? o.y + o.h / 2 - top : vh / 2;
  const iconScale = o ? Math.max(0.08, o.w / vw) : 0.85;

  return (
    <motion.div
      className="absolute inset-x-0 overflow-hidden bg-black"
      style={{ top, bottom, transformOrigin: `${ox}px ${oy}px`, visibility: hidden ? 'hidden' : 'visible', pointerEvents: active ? 'auto' : 'none', zIndex: active ? 20 : 10 }}
      initial={{ scale: iconScale, opacity: 0, borderRadius: 40 }}
      animate={active ? { scale: 1, opacity: 1, borderRadius: 0 } : { scale: win.minimized ? iconScale : 0.92, opacity: 0, borderRadius: 40 }}
      transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.9 }}
      onAnimationComplete={() => { if (!active) setHidden(true); }}
    >
      <AppErrorBoundary name={app.name}>
        <Suspense fallback={<div className="h-full bg-black" />}>
          <App windowId={win.id} launchArgs={win.launchArgs} />
        </Suspense>
      </AppErrorBoundary>
    </motion.div>
  );
}

/** Keeps every opened app mounted (state survives switching), shows only the active one. */
export function WindowManager({ navH }: { navH: number }) {
  const { windows, activeId } = useOS();
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      <div className="pointer-events-auto">
        {windows.map((w) => <Window key={w.id} win={w} active={w.id === activeId} top={STATUS_H} bottom={navH} />)}
      </div>
    </div>
  );
}
