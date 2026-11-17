import { motion } from 'framer-motion';
import { useRef } from 'react';
import { LABEL, DOCK } from './apps';
import { AppIcon } from '../ui/AppIcon';
import { Icon } from '../ui/oui/Icon';
import { useOS, type AppId, type Rect } from './store';
import { useSwipe } from './gestures';
import { ClockWidget, WeatherWidget } from './Weather';

export function rectOf(el: Element | null): Rect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

export function LaunchIcon({ appId, label = true, size = 60 }: { appId: AppId; label?: boolean; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const openApp = useOS((s) => s.openApp);
  const hidden = useOS((s) => s.windows.some((w) => w.appId === appId && w.id === s.activeId));
  return (
    <button
      className="flex w-[94px] flex-col items-center gap-[7px]"
      onClick={(e) => { e.stopPropagation(); openApp(appId, rectOf(ref.current)); }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <motion.div whileTap={{ scale: 0.88 }} style={{ opacity: hidden ? 0 : 1 }}>
        <AppIcon ref={ref} appId={appId} size={size} />
      </motion.div>
      {label && <span className="max-w-full truncate text-[12px] font-medium tracking-[-0.01em] text-white [text-shadow:0_1px_4px_rgba(0,0,0,.55)]">{LABEL[appId]}</span>}
    </button>
  );
}

export function HomeScreen() {
  const { setOverlay, settings, activeId } = useOS();
  const swipe = useSwipe({
    onEnd: (e, start) => {
      if (Math.abs(e.dy) < Math.abs(e.dx)) return;
      if (e.dy < -50) setOverlay('drawer');
      else if (e.dy > 50) setOverlay(start && start.x < window.innerWidth / 2 ? 'notifications' : 'quick');
    },
  });

  return (
    <motion.div
      {...swipe}
      className="absolute inset-0 flex flex-col pt-[32px]"
      style={{ touchAction: 'none' }}
      animate={{ scale: activeId ? 0.92 : 1, opacity: activeId ? 0 : 1, filter: activeId ? 'blur(6px)' : 'blur(0px)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
    >
      <ClockWidget />
      <WeatherWidget />
      <div className="flex-1" />
      <div className="mb-5 grid grid-cols-4 justify-items-center gap-y-5 px-2">
        {settings.homeLayout.map((id) => <LaunchIcon key={id} appId={id} />)}
      </div>
      {/* One UI 9: Finder search bar on the Home screen */}
      <button
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => setOverlay('drawer')}
        className="glass mx-5 mb-4 flex h-[48px] items-center gap-3 rounded-full px-5 text-left text-white/85"
      >
        <Icon name="search" size={20} />
        <span className="flex-1 text-[15px]">Search</span>
      </button>
      <div className="mb-3 flex justify-center gap-[7px]">
        <span className="h-[6px] w-[6px] rounded-full bg-white" />
        <span className="h-[6px] w-[6px] rounded-full bg-white/40" />
      </div>
      <div className="mb-[38px] grid grid-cols-4 justify-items-center px-2">
        {DOCK.map((id) => <LaunchIcon key={id} appId={id} label={false} />)}
      </div>
    </motion.div>
  );
}
