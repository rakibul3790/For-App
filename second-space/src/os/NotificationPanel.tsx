import { AnimatePresence, motion } from 'framer-motion';
import { useNow } from '../ui/hooks';
import { AppIcon } from '../ui/AppIcon';
import { LABEL } from './apps';
import { useOS } from './store';

/** One UI 7+ notification panel (pulled from the left side of the status bar). */
export function NotificationPanel() {
  const { overlay, setOverlay, notifications, dismissNotification, openApp, settings } = useOS();
  const now = useNow(10_000);
  const open = overlay === 'notifications';
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !settings.clock24h }).replace(/\s?[AP]M/i, '');
  const ago = (t: number) => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? 'now' : m < 60 ? `${m}m` : `${Math.floor(m / 60)}h`; };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-[72] flex flex-col"
          style={{ background: 'rgba(10,10,18,.42)', WebkitBackdropFilter: 'blur(44px) saturate(1.5)', backdropFilter: 'blur(44px) saturate(1.5)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOverlay('none')}
        >
          <motion.div
            className="flex flex-1 flex-col px-3 pt-[56px]"
            initial={{ y: -30 }} animate={{ y: 0 }} exit={{ y: -30 }} transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.3, bottom: 0 }}
            onDragEnd={(_, i) => { if (i.offset.y < -60) setOverlay('none'); }}
          >
            <div className="mb-5 flex items-baseline gap-2.5 px-3">
              <span className="text-[34px] font-semibold tnum tracking-[-0.02em]">{time}</span>
              <span className="text-[16px] text-white/80">{now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
            </div>
            {notifications.length === 0 ? (
              <div className="flex flex-1 items-start justify-center pt-24 text-[16px] text-white/60">No notifications</div>
            ) : (
              <div className="no-scrollbar flex-1 space-y-2 overflow-y-auto pb-6" onClick={(e) => e.stopPropagation()}>
                <AnimatePresence initial={false}>
                  {notifications.map((n) => (
                    <motion.div
                      key={n.id} layout
                      initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 300 }}
                      drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.8}
                      onDragEnd={(_, i) => Math.abs(i.offset.x) > 110 && dismissNotification(n.id)}
                      onClick={() => { dismissNotification(n.id); openApp(n.appId); }}
                      className="flex items-start gap-3 rounded-[26px] p-4"
                      style={{ background: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.08)' }}
                    >
                      <AppIcon appId={n.appId} size={40} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2"><span className="truncate text-[15px] font-semibold">{n.title}</span><span className="text-[12px] text-white/60">{LABEL[n.appId]} · {ago(n.time)}</span></div>
                        <div className="mt-0.5 text-[14px] leading-snug text-white/85">{n.text}</div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
            <div className="mb-[44px] flex justify-between px-1" onClick={(e) => e.stopPropagation()}>
              <button className="rounded-full bg-black/35 px-5 py-3 text-[15px]" onClick={() => { setOverlay('none'); openApp('settings'); }}>Notification settings</button>
              {notifications.length > 0 && <button className="rounded-full bg-black/35 px-6 py-3 text-[15px]" onClick={() => dismissNotification()}>Clear</button>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
