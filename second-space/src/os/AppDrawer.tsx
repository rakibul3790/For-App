import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { ALL_APPS, LABEL } from './apps';
import { Icon } from '../ui/oui/Icon';
import { useOS } from './store';
import { LaunchIcon } from './HomeScreen';
import { useSwipe } from './gestures';

/** One UI 8/9 Apps screen: blurred wallpaper, 4-column grid, Finder search bar at the bottom. */
export function AppDrawer() {
  const { overlay, setOverlay } = useOS();
  const [q, setQ] = useState('');
  const open = overlay === 'drawer';
  const list = useMemo(
    () => ALL_APPS.filter((id) => LABEL[id].toLowerCase().includes(q.toLowerCase())).sort((a, b) => LABEL[a].localeCompare(LABEL[b])),
    [q],
  );
  const swipe = useSwipe({ onEnd: (e) => e.dy > 70 && Math.abs(e.dy) > Math.abs(e.dx) && setOverlay('none') });

  return (
    <AnimatePresence onExitComplete={() => setQ('')}>
      {open && (
        <motion.div
          {...swipe}
          className="absolute inset-0 z-40 flex flex-col pt-[32px]"
          style={{ touchAction: 'none', background: 'rgba(8,8,14,.42)', WebkitBackdropFilter: 'blur(36px) saturate(1.3)', backdropFilter: 'blur(36px) saturate(1.3)' }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: 'spring', stiffness: 360, damping: 36 }}
        >
          <div className="no-scrollbar flex-1 overflow-y-auto pt-10">
            <div className="grid grid-cols-4 justify-items-center gap-y-7 px-2">
              {list.map((id) => <LaunchIcon key={id} appId={id} />)}
            </div>
            {list.length === 0 && <div className="mt-24 text-center text-[15px] text-white/60">No results</div>}
          </div>
          <div className="mb-3 flex justify-center gap-[7px]"><span className="h-[6px] w-[6px] rounded-full bg-white" /></div>
          <div className="mx-4 mb-[42px] flex h-[50px] items-center gap-3 rounded-full bg-white/[.14] px-5" onPointerDown={(e) => e.stopPropagation()}>
            <Icon name="search" size={20} style={{ opacity: 0.8 }} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-white/60" />
            {q ? <button onClick={() => setQ('')}><Icon name="close" size={20} /></button> : <Icon name="more" size={20} style={{ opacity: 0.8 }} />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
