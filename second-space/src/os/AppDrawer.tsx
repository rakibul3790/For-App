import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_APPS, APPS } from './apps';
import { useOS } from './store';
import { LaunchIcon } from './HomeScreen';
import { useSwipe } from './gestures';

/** One UI app drawer: blurred wallpaper, alphabetical grid, search bar at the bottom (thumb reach). */
export function AppDrawer() {
  const { overlay, setOverlay } = useOS();
  const [q, setQ] = useState('');
  const open = overlay === 'drawer';
  const list = useMemo(
    () => ALL_APPS.filter((id) => APPS[id].name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => APPS[a].name.localeCompare(APPS[b].name)),
    [q],
  );
  const swipe = useSwipe({ onEnd: (e) => e.dy > 60 && Math.abs(e.dy) > Math.abs(e.dx) && setOverlay('none') });

  return (
    <AnimatePresence onExitComplete={() => setQ('')}>
      {open && (
        <motion.div
          {...swipe}
          className="absolute inset-0 z-40 flex flex-col bg-black/45 pt-[30px] backdrop-blur-2xl"
          style={{ touchAction: 'none' }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ type: 'spring', stiffness: 380, damping: 36 }}
        >
          <div className="no-scrollbar flex-1 overflow-y-auto pt-8">
            <div className="grid grid-cols-4 justify-items-center gap-y-7 px-3">
              {list.map((id) => <LaunchIcon key={id} appId={id} />)}
            </div>
            {list.length === 0 && <div className="mt-20 text-center text-white/60">No apps found</div>}
          </div>
          <div className="mx-4 mb-[46px] flex items-center gap-3 rounded-full bg-white/15 px-5 py-3" onPointerDown={(e) => e.stopPropagation()}>
            <Search size={18} className="opacity-70" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="flex-1 bg-transparent text-[16px] outline-none placeholder:text-white/60" />
            {q && <button onClick={() => setQ('')}><X size={18} /></button>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
