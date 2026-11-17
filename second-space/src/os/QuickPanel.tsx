import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { Bluetooth, Lock, MinusCircle, Power, ShieldAlert, Sun, Volume2, Wifi } from 'lucide-react';
import { Stealth } from '../lib/native';
import { useNow } from '../ui/hooks';
import { dialog } from '../ui/Dialogs';
import { useOS } from './store';

function Tile({ on, icon, label, onClick, danger }: { on: boolean; icon: ReactNode; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button onClick={onClick} className="press flex flex-col items-center gap-2">
      <div
        className="flex h-[58px] w-[58px] items-center justify-center rounded-full transition-colors"
        style={{ background: danger ? '#ff4545' : on ? '#3e91ff' : 'rgba(255,255,255,.12)' }}
      >
        {icon}
      </div>
      <span className="max-w-[72px] truncate text-[12px] text-white/85">{label}</span>
    </button>
  );
}

function Slider({ icon, value, onChange }: { icon: ReactNode; value: number; onChange: (v: number) => void }) {
  return (
    <div className="relative flex h-12 items-center overflow-hidden rounded-full bg-white/12">
      <div className="absolute inset-y-0 left-0 bg-white/85" style={{ width: `${Math.max(14, value * 100)}%` }} />
      <div className="relative z-10 pl-4 text-black mix-blend-difference" style={{ color: '#fff' }}>{icon}</div>
      <input
        type="range" min={0} max={1} step={0.01} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
      />
    </div>
  );
}

/** One UI Quick Panel: pull down from the status bar or anywhere on Home. Drag up to close. */
export function QuickPanel() {
  const s = useOS();
  const open = s.overlay === 'quick';
  const now = useNow(10_000);
  const [vol, setVol] = useState(0.5);
  const controls = useDragControls();

  useEffect(() => { if (open) Stealth.getVolume().then((v) => setVol(v.value)).catch(() => {}); }, [open]);

  const panic = async () => {
    if (await dialog.confirm('Panic exit', 'Close Second Space immediately and wipe the browser session?', { confirmText: 'Exit now', danger: true })) {
      await s.panic();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="qp-scrim"
            className="absolute inset-0 z-[70] bg-black/60 backdrop-blur-xl"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => s.setOverlay('none')}
          />
          <motion.div
            key="qp"
            className="absolute inset-x-0 top-0 z-[71] px-4 pb-4 pt-[38px]"
            initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            drag="y" dragControls={controls} dragListener={false}
            dragConstraints={{ top: -600, bottom: 0 }} dragElastic={{ top: 0.2, bottom: 0.05 }}
            onDragEnd={(_, info) => { if (info.offset.y < -80 || info.velocity.y < -400) s.setOverlay('none'); }}
          >
            <div className="mb-5 flex items-end justify-between px-2">
              <div>
                <div className="text-[34px] font-light tabular-nums leading-none">
                  {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !s.settings.clock24h }).replace(/\s?[AP]M/i, '')}
                </div>
                <div className="mt-1 text-[14px] text-white/70">{now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long' })}</div>
              </div>
              <button className="press rounded-full bg-white/12 p-2.5" onClick={s.lock} aria-label="Lock"><Lock size={18} /></button>
            </div>

            <div className="rounded-[30px] bg-white/[.07] p-5">
              <div className="grid grid-cols-4 gap-y-5">
                <Tile on={s.internalWifi} icon={<Wifi size={22} />} label={s.internalWifi ? 'Online' : 'Offline'} onClick={() => s.toggle('internalWifi')} />
                <Tile on={s.internalBluetooth} icon={<Bluetooth size={22} />} label="Bluetooth" onClick={() => s.toggle('internalBluetooth')} />
                <Tile on={s.dnd} icon={<MinusCircle size={22} />} label="Do not disturb" onClick={() => s.toggle('dnd')} />
                <Tile on={false} icon={<Power size={22} />} label="Lock" onClick={s.lock} />
              </div>
              <div className="mt-6 space-y-3">
                <Slider icon={<Sun size={20} />} value={s.brightness} onChange={s.setBrightness} />
                <Slider icon={<Volume2 size={20} />} value={vol} onChange={(v) => { setVol(v); void Stealth.setVolume({ value: v }); }} />
              </div>
            </div>

            <button onClick={panic} className="press mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#ff4545] py-3.5 text-[15px] font-semibold">
              <ShieldAlert size={18} /> Panic Exit
            </button>

            <div className="flex justify-center pt-4 touch-none" onPointerDown={(e) => controls.start(e)}>
              <div className="h-1.5 w-12 rounded-full bg-white/40" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
