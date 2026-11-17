import { AnimatePresence, motion } from 'framer-motion';
import { APPS } from './apps';
import { AppIcon } from '../ui/AppIcon';
import { useOS } from './store';

/** One UI Recents: horizontal cards, swipe a card up to close it, "Close all" at the bottom. */
export function Recents() {
  const { overlay, windows, focusWindow, closeWindow, closeAll, setOverlay } = useOS();
  const open = overlay === 'recents';
  const list = [...windows].sort((a, b) => b.lastActive - a.lastActive);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-50 flex flex-col bg-black/70 pt-[30px] backdrop-blur-2xl"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOverlay('none')}
        >
          {list.length === 0 ? (
            <div className="flex flex-1 items-center justify-center text-white/60">No recent apps</div>
          ) : (
            <div className="no-scrollbar flex flex-1 snap-x snap-mandatory items-center gap-5 overflow-x-auto px-[15vw]">
              <AnimatePresence>
                {list.map((w, i) => {
                  const app = APPS[w.appId];
                  return (
                    <motion.div
                      key={w.id}
                      layout
                      className="flex shrink-0 snap-center flex-col items-center gap-3"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1, transition: { delay: i * 0.03 } }}
                      exit={{ y: -500, opacity: 0 }}
                      drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.9, bottom: 0.1 }}
                      onDragEnd={(_, info) => { if (info.offset.y < -120 || info.velocity.y < -600) closeWindow(w.id); }}
                      onClick={(e) => { e.stopPropagation(); focusWindow(w.id); }}
                    >
                      <div className="flex items-center gap-2"><AppIcon appId={w.appId} size={30} /><span className="text-[14px] font-medium">{app.name}</span></div>
                      <div
                        className="flex h-[58vh] w-[70vw] items-center justify-center overflow-hidden rounded-[28px] border border-white/10"
                        style={{ background: `linear-gradient(160deg, ${app.gradient[0]}33, #121212 55%)` }}
                      >
                        <AppIcon appId={w.appId} size={96} />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
          {list.length > 0 && (
            <button className="press mx-auto mb-[54px] rounded-full bg-white/15 px-7 py-2.5 text-[15px] font-medium" onClick={(e) => { e.stopPropagation(); closeAll(); }}>
              Close all
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
