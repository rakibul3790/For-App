import { useEffect, useState } from 'react';
import { Stealth } from '../lib/native';
import { useNow } from '../ui/hooks';
import { Icon } from '../ui/oui/Icon';
import { useOS } from './store';
import { useSwipe } from './gestures';

export const STATUS_H = 32;

function WifiGlyph({ on }: { on: boolean }) {
  return (
    <svg width="16" height="13" viewBox="0 0 16 13" style={{ opacity: on ? 1 : 0.35 }}>
      <path d="M8 12.6l2.3-2.85a3.6 3.6 0 0 0-4.6 0z" fill="currentColor" />
      <path d="M8 1C5.1 1 2.5 2 .6 3.7l1.6 2A8.6 8.6 0 0 1 8 3.6c2.2 0 4.2.8 5.8 2.1l1.6-2C13.5 2 10.9 1 8 1z" fill="currentColor" opacity=".95" />
      <path d="M8 4.9c-1.9 0-3.6.65-4.9 1.75l1.6 2A5.3 5.3 0 0 1 8 7.5c1.25 0 2.4.43 3.3 1.15l1.6-2A7.9 7.9 0 0 0 8 4.9z" fill="currentColor" />
    </svg>
  );
}
function SignalGlyph() {
  return (
    <svg width="15" height="12" viewBox="0 0 15 12">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 4} y={9 - i * 3} width="2.6" height={3 + i * 3} rx="1" fill="currentColor" />)}
    </svg>
  );
}

/** One UI 7+ battery: rounded pill, level fill, percentage printed inside. */
function Battery({ pct, charging }: { pct: number; charging: boolean }) {
  const low = pct <= 15 && !charging;
  return (
    <span className="relative flex h-[15px] w-[27px] items-center justify-center overflow-hidden rounded-[5px] bg-white/35">
      <span className="absolute inset-y-0 left-0" style={{ width: `${pct}%`, background: low ? '#ff4d4d' : charging ? '#5fe08a' : '#fff' }} />
      <span className="relative text-[10.5px] font-bold leading-none tnum" style={{ color: '#111' }}>{pct}</span>
    </span>
  );
}

export function StatusBar({ dark }: { dark: boolean }) {
  const now = useNow(15_000);
  const { internalWifi, internalBluetooth, dnd, settings, setOverlay, soundMode, notifications } = useOS();
  const [st, setSt] = useState({ battery: 1, charging: false, online: true, wifi: true });

  useEffect(() => {
    const poll = () => Stealth.getStatus().then(setSt).catch(() => {});
    poll();
    const t = setInterval(poll, 30_000);
    return () => clearInterval(t);
  }, []);

  // One UI: pull down on the left half → notifications, right half → Quick panel.
  const swipe = useSwipe({
    onEnd: (e, start) => { if (e.dy > 24) setOverlay(start && start.x < window.innerWidth / 2 ? 'notifications' : 'quick'); },
    captureOnDown: true,
  });
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !settings.clock24h }).replace(/\s?[AP]M/i, '');

  return (
    <div
      {...swipe}
      className="absolute left-0 right-0 top-0 z-[80] flex items-center justify-between pl-7 pr-6 text-white"
      style={{ height: STATUS_H, background: dark ? '#010102' : 'transparent', touchAction: 'none' }}
    >
      <div className="flex items-center gap-1.5">
        <span className="text-[14px] font-semibold tnum tracking-[-0.01em]">{time}</span>
        {notifications.slice(0, 3).map((n) => <span key={n.id} className="h-[5px] w-[5px] rounded-full bg-white/80" />)}
      </div>
      <div className="flex items-center gap-[6px]">
        {dnd && <Icon name="do_not_disturb" size={14} />}
        {soundMode === 'vibrate' && <Icon name="vibrate" size={15} />}
        {soundMode === 'mute' && <Icon name="sound_mute" size={15} />}
        {internalBluetooth && <Icon name="bluetooth" size={14} />}
        <WifiGlyph on={internalWifi && st.online} />
        <SignalGlyph />
        <Battery pct={Math.round(st.battery * 100)} charging={st.charging} />
      </div>
    </div>
  );
}
