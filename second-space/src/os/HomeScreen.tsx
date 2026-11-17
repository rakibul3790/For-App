import { motion } from 'framer-motion';
import { useRef } from 'react';
import { APPS, DOCK } from './apps';
import { AppIcon } from '../ui/AppIcon';
import { useOS, type AppId, type Rect } from './store';
import { useSwipe } from './gestures';
import { ClockWeatherWidget } from './Weather';

export function rectOf(el: Element | null): Rect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

export function LaunchIcon({ appId, label = true, size = 58 }: { appId: AppId; label?: boolean; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const openApp = useOS((s) => s.openApp);
  return (
    <button
      className="press flex w-[76px] flex-col items-center gap-1.5"
      onClick={(e) => { e.stopPropagation(); openApp(appId, rectOf(ref.current)); }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <AppIcon ref={ref} appId={appId} size={size} />
      {label && <span className="max-w-full truncate text-[12.5px] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.6)]">{APPS[appId].name}</span>}
    </button>
  );
}

export function HomeScreen() {
  const { setOverlay, settings, activeId } = useOS();
  const swipe = useSwipe({
    onEnd: (e) => {
      if (e.dy < -50 && Math.abs(e.dy) > Math.abs(e.dx)) setOverlay('drawer');
      else if (e.dy > 50 && Math.abs(e.dy) > Math.abs(e.dx)) setOverlay('quick');
    },
  });

  return (
    <motion.div
      {...swipe}
      className="absolute inset-0 flex flex-col pt-[30px]"
      style={{ touchAction: 'none' }}
      animate={{ scale: activeId ? 0.94 : 1, opacity: activeId ? 0.6 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <ClockWeatherWidget />
      <div className="mt-10 grid grid-cols-4 justify-items-center gap-y-6 px-3">
        {settings.homeLayout.map((id) => <LaunchIcon key={id} appId={id} />)}
      </div>
      <div className="flex-1" />
      <div className="mb-3 flex justify-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
      </div>
      <div className="mb-[34px] grid grid-cols-4 justify-items-center px-3">
        {DOCK.map((id) => <LaunchIcon key={id} appId={id} label={false} />)}
      </div>
    </motion.div>
  );
}
