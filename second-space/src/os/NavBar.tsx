import { motion, useMotionValue, animate } from 'framer-motion';
import { Icon } from '../ui/oui/Icon';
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
    captureOnDown: true,
    onMove: (dx, dy) => { y.set(Math.max(-40, Math.min(0, dy / 3))); x.set(Math.max(-40, Math.min(40, dx / 3))); },
    onEnd: (e) => {
      animate(y, 0, { type: 'spring', stiffness: 500, damping: 30 });
      animate(x, 0, { type: 'spring', stiffness: 500, damping: 30 });
      if (e.dy < -40 && Math.abs(e.dy) > Math.abs(e.dx)) {
        if (e.held > 200) setOverlay("recents");
        else goHome();
      } else if (Math.abs(e.dx) > 60) {
        switchAdjacent(e.dx > 0 ? -1 : 1);
      }
    },
  });

  if (settings.navMode === 'buttons') {
    return (
      <div className="absolute inset-x-0 bottom-0 z-[65] flex items-center justify-around" style={{ height: NAV_H.buttons, background: onApp && overlay === 'none' ? '#010102' : 'transparent' }}>
        <button className="oui-press flex h-12 w-20 items-center justify-center rounded-full" onClick={() => setOverlay(overlay === 'recents' ? 'none' : 'recents')} aria-label="Recents"><Icon name="sysbar_recent" size={24} /></button>
        <button className="oui-press flex h-12 w-20 items-center justify-center rounded-full" onClick={goHome} aria-label="Home"><Icon name="sysbar_home" size={24} /></button>
        <button className="oui-press flex h-12 w-20 items-center justify-center rounded-full" onClick={back} aria-label="Back"><Icon name="sysbar_back" size={24} /></button>
      </div>
    );
  }

  return (
    <div
      {...swipe}
      className="absolute inset-x-0 bottom-0 z-[65] flex items-center justify-center"
      style={{ height: NAV_H.gestures, touchAction: 'none', background: onApp && overlay === 'none' ? '#010102' : 'transparent' }}
    >
      <motion.div style={{ y, x }} className="h-[4px] w-[132px] rounded-full bg-white/85" />
    </div>
  );
}
