import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PrivateBrowser, Stealth, isNative } from '../lib/native';
import { useNow } from '../ui/hooks';
import { dialog } from '../ui/Dialogs';
import { Icon } from '../ui/oui/Icon';
import { useOS } from './store';

/* One UI 9 Quick panel: floating glass tiles over a strongly blurred wallpaper. */

const tileBg = 'rgba(255,255,255,0.14)';

function Circle({ on, children, onClick, size = 52, danger }: { on?: boolean; children: ReactNode; onClick?: () => void; size?: number; danger?: boolean }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="flex shrink-0 items-center justify-center rounded-full transition-colors duration-200"
      style={{ width: size, height: size, background: danger ? '#ff4a4a' : on ? '#ffffff' : tileBg, color: danger ? '#fff' : on ? '#2f7cf6' : '#fff', border: on ? 'none' : '1px solid rgba(255,255,255,.08)' }}
    >
      {children}
    </motion.button>
  );
}

/** Wi-Fi / Bluetooth style pill: round icon on the left, label + status. */
function Pill({ on, icon, label, status, onClick, onIcon }: { on: boolean; icon: string; label: string; status?: string; onClick: () => void; onIcon?: () => void }) {
  return (
    <motion.button whileTap={{ scale: 0.97 }} onClick={onClick} className="flex h-[64px] min-w-0 flex-1 items-center gap-3 rounded-[32px] pl-[6px] pr-3 text-left" style={{ background: tileBg, border: '1px solid rgba(255,255,255,.08)' }}>
      <span onClick={(e) => { if (onIcon) { e.stopPropagation(); onIcon(); } }} className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full transition-colors" style={{ background: on ? '#fff' : 'rgba(255,255,255,.12)', color: on ? '#2f7cf6' : '#fff' }}>
        <Icon name={icon} size={24} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-medium leading-tight">{label}</span>
        {status && <span className="block truncate text-[12.5px] leading-tight text-white/70">{status}</span>}
      </span>
    </motion.button>
  );
}

/** One UI 8.5/9 thick vertical slider: fills from the bottom, glyph near the bottom. */
function VSlider({ value, onChange, icon }: { value: number; onChange: (v: number) => void; icon: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (clientY: number) => {
    const r = ref.current!.getBoundingClientRect();
    onChange(Math.min(1, Math.max(0, (r.bottom - clientY) / r.height)));
  };
  const fill = Math.max(0.12, value);
  return (
    <div
      ref={ref}
      className="relative h-full w-full touch-none overflow-hidden rounded-[30px]"
      style={{ background: tileBg, border: '1px solid rgba(255,255,255,.08)' }}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); set(e.clientY); }}
      onPointerMove={(e) => e.buttons && set(e.clientY)}
    >
      <div className="absolute inset-x-0 bottom-0 rounded-[30px] bg-white" style={{ height: `${fill * 100}%`, transition: 'height .05s linear' }} />
      <div className="absolute inset-x-0 bottom-4 flex justify-center" style={{ color: fill > 0.18 ? '#2f7cf6' : '#fff' }}>
        <Icon name={icon} size={26} />
      </div>
    </div>
  );
}

function Toggle({ on, icon, label, onClick }: { on: boolean; icon: string; label: string; onClick: () => void }) {
  return (
    <div className="flex w-[74px] flex-col items-center gap-[7px]">
      <Circle on={on} onClick={onClick} size={60}><Icon name={icon} size={26} /></Circle>
      <span className="w-full text-center text-[12px] leading-tight text-white/90">{label}</span>
    </div>
  );
}

export function QuickPanel() {
  const s = useOS();
  const open = s.overlay === 'quick';
  const now = useNow(10_000);
  const [vol, setVol] = useState(0.5);
  const controls = useDragControls();

  useEffect(() => { if (open) Stealth.getVolume().then((v) => setVol(v.value)).catch(() => {}); }, [open]);

  const panic = async () => {
    if (await dialog.confirm('Panic exit', 'Close Second Space immediately and wipe the browser session?', { confirmText: 'Exit now', danger: true })) await s.panic();
  };
  const clearBrowsing = async () => {
    if (!(await dialog.confirm('Clear browsing data?', 'Deletes cookies, logins and cache of the private Internet app.', { confirmText: 'Clear', danger: true }))) return;
    if (isNative) await PrivateBrowser.clearSession().catch(() => {});
    s.showToast('Browsing data cleared');
  };
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !s.settings.clock24h }).replace(/\s?[AP]M/i, '');

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="qp-bg"
            className="absolute inset-0 z-[70]"
            style={{ background: 'rgba(10,10,18,.38)', WebkitBackdropFilter: 'blur(44px) saturate(1.5)', backdropFilter: 'blur(44px) saturate(1.5)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => s.setOverlay('none')}
          />
          <motion.div
            key="qp"
            className="absolute inset-x-0 top-0 z-[71] px-[18px] pt-[44px]"
            initial={{ y: -40, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: -40, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            drag="y" dragControls={controls} dragListener={false}
            dragConstraints={{ top: -500, bottom: 0 }} dragElastic={{ top: 0.25, bottom: 0.05 }}
            onDragEnd={(_, info) => { if (info.offset.y < -70 || info.velocity.y < -400) s.setOverlay('none'); }}
            onClick={(e) => { if (e.target === e.currentTarget) s.setOverlay('none'); }}
          >
            {/* header: edit · time/date · power · settings */}
            <div className="mb-5 flex items-center gap-3 px-1">
              <Circle size={40} onClick={() => s.showToast('Quick panel layout is fixed in Second Space')}><Icon name="pencil" size={19} /></Circle>
              <div className="flex-1 leading-tight">
                <div className="text-[19px] font-semibold tnum">{time}</div>
                <div className="text-[12.5px] text-white/75">{now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</div>
              </div>
              <Circle size={40} onClick={s.lock}><Icon name="power" size={19} /></Circle>
              <Circle size={40} onClick={() => s.openApp('settings')}><Icon name="settings" size={19} /></Circle>
            </div>

            <div className="mb-3 flex gap-3">
              <Pill on={s.internalWifi} icon="wifi" label="Wi-Fi" status={s.internalWifi ? 'Connected' : 'Off'} onClick={() => s.toggle('internalWifi')} />
              <Pill on={s.internalBluetooth} icon="bluetooth" label="Bluetooth" status={s.internalBluetooth ? 'On' : 'Off'} onClick={() => s.toggle('internalBluetooth')} />
            </div>

            {/* media card + vertical brightness / volume sliders */}
            <div className="mb-3 flex h-[184px] gap-3">
              <div className="flex flex-1 flex-col justify-between rounded-[30px] p-4" style={{ background: tileBg, border: '1px solid rgba(255,255,255,.08)' }}>
                <div className="flex items-center justify-between text-white/80"><Icon name="audio" size={22} /><Icon name="smart_view" size={22} /></div>
                <div>
                  <div className="text-[15px] text-white/75">Not playing</div>
                  <div className="mt-3 flex items-center justify-between px-1 text-white/70">
                    <Icon name="keyboard_arrow_left" size={22} /><Icon name="control_play" size={24} /><Icon name="keyboard_arrow_right" size={22} />
                  </div>
                </div>
              </div>
              <div className="w-[76px]"><VSlider icon="brightness" value={s.brightness} onChange={s.setBrightness} /></div>
              <div className="w-[76px]"><VSlider icon="volume" value={vol} onChange={(v) => { setVol(v); void Stealth.setVolume({ value: v }); }} /></div>
            </div>

            {/* sound mode segment + panic pill */}
            <div className="mb-5 flex gap-3">
              <div className="flex h-[64px] flex-1 items-center justify-between rounded-[32px] px-[6px]" style={{ background: tileBg, border: '1px solid rgba(255,255,255,.08)' }}>
                {(['sound', 'vibrate', 'mute'] as const).map((m) => (
                  <Circle key={m} on={s.soundMode === m} size={52} onClick={() => s.setSoundMode(m)}>
                    <Icon name={m === 'sound' ? 'notification' : m === 'vibrate' ? 'vibrate' : 'sound_mute'} size={22} />
                  </Circle>
                ))}
              </div>
              <Pill on={false} icon="security" label="Panic exit" status="Close & wipe" onClick={panic} onIcon={panic} />
            </div>

            <div className="grid grid-cols-4 justify-items-center gap-y-4">
              <Toggle on={s.eyeComfort} icon="eye_comfort_shield" label="Eye comfort shield" onClick={() => s.toggle('eyeComfort')} />
              <Toggle on={s.extraDim} icon="dark" label="Extra dim" onClick={() => s.toggle('extraDim')} />
              <Toggle on={s.dnd} icon="do_not_disturb" label="Do not disturb" onClick={() => s.toggle('dnd')} />
              <Toggle on={!s.internalWifi} icon="airplane_mode" label="Offline mode" onClick={() => s.toggle('internalWifi')} />
              <Toggle on={false} icon="lock" label="Lock now" onClick={s.lock} />
              <Toggle on={false} icon="clear" label="Clear browsing" onClick={clearBrowsing} />
            </div>

            <div className="mt-4 flex justify-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-white" /></div>
            <div className="flex touch-none justify-center pb-3 pt-4" onPointerDown={(e) => controls.start(e)}>
              <div className="h-[5px] w-10 rounded-full bg-white/45" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
