import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { hashSecret, verifySecret } from '../lib/crypto';
import { kvGet, kvSet } from '../lib/db';
import { Stealth } from '../lib/native';
import { useNow } from '../ui/hooks';
import { Icon } from '../ui/oui/Icon';
import { useOS } from './store';
import { wallpaperStyle } from './wallpapers';
import { useWeather, weatherIcon } from './Weather';
import { useSwipe } from './gestures';
import { StatusBar } from './StatusBar';

/**
 * One UI 9 lock screen → PIN pad.
 * First launch: create a 4–8 digit PIN. Then fingerprint (BiometricPrompt) or PIN.
 * 5 wrong PINs → 30 s cooldown that grows each time.
 */
export function LockScreen() {
  const { pinHash, setPinHash, unlock, settings } = useOS();
  const now = useNow(1000);
  const weather = useWeather();
  const setup = !pinHash;
  const [pad, setPad] = useState(setup);
  const [pin, setPin] = useState('');
  const [firstPin, setFirstPin] = useState<string | null>(null);
  const [msg, setMsg] = useState(setup ? 'Create a PIN' : 'Enter PIN');
  const [sub, setSub] = useState(setup ? 'Use 4 to 8 digits to protect Second Space' : '');
  const [shake, setShake] = useState(0);
  const [bioOk, setBioOk] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const tryBiometric = useCallback(async () => {
    try {
      const r = await Stealth.authenticate({ title: 'Second Space', subtitle: 'Use your fingerprint to unlock' });
      if (r.success) unlock();
    } catch { /* cancelled */ }
  }, [unlock]);

  useEffect(() => {
    (async () => {
      const until = await kvGet<number>('lockUntil', 0);
      if (until > Date.now()) setCooldown(Math.ceil((until - Date.now()) / 1000));
      if (setup) return;
      const { available } = await Stealth.biometricAvailable();
      setBioOk(available && settings.biometric);
      if (available && settings.biometric) void tryBiometric();
    })();
  }, [setup, settings.biometric, tryBiometric]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const fail = (title: string, s = '') => { setMsg(title); setSub(s); setShake((n) => n + 1); setPin(''); navigator.vibrate?.(80); };

  const submit = async (value: string) => {
    if (setup) {
      if (value.length < 4) return fail('PIN must contain at least 4 digits');
      if (!firstPin) { setFirstPin(value); setPin(''); setMsg('Confirm PIN'); setSub('Enter the same PIN again'); return; }
      if (firstPin !== value) { setFirstPin(null); return fail("PINs don't match", 'Create your PIN again'); }
      await setPinHash(await hashSecret(value));
      unlock();
      return;
    }
    if (await verifySecret(value, pinHash)) {
      await kvSet('failCount', 0);
      unlock();
    } else {
      const fails = (await kvGet<number>('failCount', 0)) + 1;
      await kvSet('failCount', fails);
      if (fails % 5 === 0) {
        const secs = 30 * (fails / 5);
        await kvSet('lockUntil', Date.now() + secs * 1000);
        setCooldown(secs);
        fail('Too many attempts');
      } else fail('Incorrect PIN', `${5 - (fails % 5)} attempts left`);
    }
  };

  const press = (k: string) => {
    if (cooldown > 0) return;
    navigator.vibrate?.(6);
    setPin((p) => (p + k).slice(0, 8));
  };

  const swipe = useSwipe({ onEnd: (e) => { if (e.dy < -60) setPad(true); }, onTap: () => {} });
  const clock = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !settings.clock24h }).replace(/\s?[AP]M/i, '');
  const night = now.getHours() >= 18 || now.getHours() < 6;

  return (
    <motion.div
      className="absolute inset-0 z-[100] overflow-hidden"
      style={wallpaperStyle(settings.lockWallpaper)}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {/* ------- lock face ------- */}
      <motion.div
        {...swipe}
        className="absolute inset-0 flex flex-col items-center text-white"
        style={{ touchAction: 'none' }}
        animate={{ opacity: pad ? 0 : 1, scale: pad ? 0.94 : 1, y: pad ? -40 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
      >
        <div className="absolute inset-0 bg-black/10" />
        <StatusBar dark={false} />
        <div className="relative mt-[13vh] flex items-center gap-2 text-[16px] font-medium [text-shadow:0_1px_8px_rgba(0,0,0,.3)]">
          {now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long' })}
          {weather && <><span className="opacity-60">·</span><Icon name={weatherIcon(weather.code, night)} size={18} /> {weather.temp}°</>}
        </div>
        <div className="relative mt-1 text-[104px] font-semibold leading-none tracking-[-0.055em] tnum [text-shadow:0_2px_20px_rgba(0,0,0,.25)]">{clock}</div>

        <div className="relative mt-auto flex w-full flex-col items-center pb-[38px]">
          {/* Now Bar (One UI 9: darker, squarer pill) */}
          <div className="mb-[13vh] flex h-[62px] w-[74%] items-center gap-3 rounded-[24px] pl-2.5 pr-5" style={{ background: 'rgba(18,18,22,.62)', WebkitBackdropFilter: 'blur(24px)', backdropFilter: 'blur(24px)' }}>
            <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full" style={{ background: 'linear-gradient(140deg,#7aa8ff,#7b5cff)' }}><Icon name="lock" size={20} /></span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[15px] font-semibold">Second Space</div>
              <div className="truncate text-[12.5px] text-white/70">{bioOk ? 'Touch the sensor or swipe up' : 'Swipe up to unlock'}</div>
            </div>
          </div>
          {bioOk && (
            <button onClick={tryBiometric} className="mb-6 flex h-[64px] w-[64px] items-center justify-center rounded-full text-white/85" style={{ background: 'rgba(255,255,255,.08)' }}>
              <Icon name="biometric_type_fingerprint" size={38} />
            </button>
          )}
          <div className="text-[13px] text-white/75">Swipe screen to unlock</div>
        </div>
      </motion.div>

      {/* ------- PIN pad ------- */}
      <AnimatePresence>
        {pad && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center text-white"
            style={{ background: 'rgba(6,6,10,.45)', WebkitBackdropFilter: 'blur(38px)', backdropFilter: 'blur(38px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <div className="mt-[14vh] flex flex-col items-center px-8 text-center">
              <Icon name="lock" size={24} style={{ opacity: 0.85 }} />
              <div className="mt-4 text-[20px] font-semibold">{cooldown > 0 ? `Try again in ${cooldown} s` : msg}</div>
              <div className="mt-1.5 h-5 text-[14px] text-white/70">{sub}</div>
            </div>
            <motion.div key={shake} className="mt-8 flex h-8 w-[70%] items-center justify-center gap-4 border-b border-white/40 pb-3"
              animate={shake ? { x: [0, -14, 12, -8, 6, 0] } : {}} transition={{ duration: 0.4 }}>
              {pin.split('').map((_, i) => <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-[11px] w-[11px] rounded-full bg-white" />)}
              {pin.length > 0 && (
                <button className="absolute right-[15%] -mt-1 p-2 text-white/85" onClick={() => setPin((p) => p.slice(0, -1))} aria-label="Delete">
                  <Icon name="keyboard_arrow_left" size={22} />
                </button>
              )}
            </motion.div>

            <div className="mt-auto mb-[42px] grid w-full max-w-[340px] grid-cols-3 gap-y-2 px-6">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((k) => (
                <button key={k} onClick={() => press(k)} className="mx-auto flex h-[74px] w-[86px] items-center justify-center rounded-full text-[32px] font-light active:bg-white/15">{k}</button>
              ))}
              <button onClick={() => { if (setup) return; setPad(false); setPin(''); }} className="mx-auto flex h-[74px] w-[86px] items-center justify-center rounded-full text-[16px] active:bg-white/15" style={{ visibility: setup ? 'hidden' : 'visible' }}>Cancel</button>
              <button onClick={() => press('0')} className="mx-auto flex h-[74px] w-[86px] items-center justify-center rounded-full text-[32px] font-light active:bg-white/15">0</button>
              <button
                onClick={() => pin.length >= 4 && cooldown <= 0 && submit(pin)}
                className="mx-auto flex h-[74px] w-[86px] items-center justify-center rounded-full text-[16px] font-semibold active:bg-white/15"
                style={{ opacity: pin.length >= 4 ? 1 : 0.35 }}
              >
                {setup ? (firstPin ? 'OK' : 'Continue') : 'OK'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
