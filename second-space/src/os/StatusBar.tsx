import { useEffect, useState } from 'react';
import { BatteryCharging, Bluetooth, MinusCircle, Wifi, WifiOff } from 'lucide-react';
import { Stealth } from '../lib/native';
import { useNow } from '../ui/hooks';
import { useOS } from './store';
import { useSwipe } from './gestures';

export const STATUS_H = 30;

export function StatusBar({ dark }: { dark: boolean }) {
  const now = useNow(15_000);
  const { internalWifi, internalBluetooth, dnd, settings, setOverlay } = useOS();
  const [st, setSt] = useState({ battery: 1, charging: false, online: true, wifi: true });

  useEffect(() => {
    const poll = () => Stealth.getStatus().then(setSt).catch(() => {});
    poll();
    const t = setInterval(poll, 30_000);
    return () => clearInterval(t);
  }, []);

  // Pull down on the status bar from anywhere (inside apps too) → Quick Panel
  const swipe = useSwipe({ onEnd: (e) => e.dy > 30 && setOverlay('quick'), onTap: () => {} });
  const pct = Math.round(st.battery * 100);
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !settings.clock24h }).replace(/\s?[AP]M/i, '');

  return (
    <div
      {...swipe}
      className="absolute left-0 right-0 top-0 z-[60] flex items-center justify-between px-6 text-[13px] font-medium"
      style={{ height: STATUS_H, background: dark ? '#000' : 'transparent', touchAction: 'none' }}
    >
      <span className="tabular-nums">{time}</span>
      <div className="flex items-center gap-1.5">
        {dnd && <MinusCircle size={13} />}
        {internalBluetooth && <Bluetooth size={13} />}
        {internalWifi && st.online ? <Wifi size={14} /> : <WifiOff size={14} className="opacity-60" />}
        <div className="ml-1 flex items-center gap-1">
          {st.charging && <BatteryCharging size={14} />}
          <span className="tabular-nums">{pct}</span>
          <div className="relative h-[11px] w-[20px] rounded-[3px] border border-white/80 p-[1px]">
            <div className="h-full rounded-[1.5px] bg-white" style={{ width: `${pct}%`, background: pct <= 15 ? '#ff5b5b' : '#fff' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
