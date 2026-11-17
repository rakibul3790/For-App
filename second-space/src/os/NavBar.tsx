import { motion, useMotionValue, animate } from 'framer-motion';
import { ChevronLeft, Square } from 'lucide-react';
import { useOS } from './store';
import { useSwipe } from './gestures';

export const NAV_H = { gestures: 26, buttons: 48 } as const;

/**
 * The virtual phone's own navigation, separate from the host phone's:
 *  - Gestures: swipe up = Home, swipe up & hold = Recents, swipe sideways = previous/next app.
 *  - Buttons: Recents | Home | Back (One UI order).
 */
export function NavBar() {
  const { settings, activeId, goHome, setOverlay, back, switchAdjacent, overlay } = useOS();
  const y = useMotionValue(0);
  const x = useMotionValue(0);
  const onApp = !!activeId;

  const swipe = useSwipe({
    onMove: (dx, dy) => { y.set(Math.max(-40, Math.min(0, dy / 3))); x.set(Math.max(-40, Math.min(40, dx / 3))); },
    onEnd: (e) => {
      animate(y, 0, { type: 'spring', stiffness: 500, damping: 30 });
      animate(x, 0, { type: 'spring', stiffness: 500, damping: 30 });
      if (e.dy < -40 && Math.abs(e.dy) > Math.abs(e.dx)) {
        if (e.held > 220 && e.dy > -260) setOverlay('recents');
        else goHome();
      } else if (Math.abs(e.dx) > 60) {
        switchAdjacent(e.dx > 0 ? -1 : 1);
      }
    },
  });

  if (settings.navMode === 'buttons') {
    return (
      <div className="absolute inset-x-0 bottom-0 z-[65] flex items-center justify-around" style={{ height: NAV_H.buttons, background: onApp || overlay !== 'none' ? '#000' : 'transparent' }}>
        <button className="press flex h-12 w-20 items-center justify-center" onClick={() => setOverlay(overlay === 'recents' ? 'none' : 'recents')} aria-label="Recents">
          <div className="flex gap-[3px]">{[0, 1, 2].map((i) => <span key={i} className="h-[14px] w-[2.5px] rounded bg-white/85" />)}</div>
        </button>
        <button className="press flex h-12 w-20 items-center justify-center" onClick={goHome} aria-label="Home"><Square size={20} strokeWidth={2.2} className="rounded" /></button>
        <button className="press flex h-12 w-20 items-center justify-center" onClick={back} aria-label="Back"><ChevronLeft size={26} /></button>
      </div>
    );
  }

  return (
    <div
      {...swipe}
      className="absolute inset-x-0 bottom-0 z-[65] flex items-center justify-center"
      style={{ height: NAV_H.gestures, touchAction: 'none', background: onApp ? '#000' : 'transparent' }}
    >
      <motion.div style={{ y, x }} className="h-[5px] w-[120px] rounded-full bg-white/80" />
    </div>
  );
}
