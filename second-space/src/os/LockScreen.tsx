import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { Delete, Fingerprint, Lock } from 'lucide-react';
import { hashSecret, verifySecret } from '../lib/crypto';
import { kvGet, kvSet } from '../lib/db';
import { Stealth } from '../lib/native';
import { useNow } from '../ui/hooks';
import { useOS } from './store';
import { wallpaperStyle } from './wallpapers';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'bio', '0', 'del'];

/**
 * Gate in front of the virtual OS.
 * - First launch: create a 4–8 digit PIN.
 * - Then: fingerprint (Android BiometricPrompt) or PIN. 5 wrong PINs → 30 s cooldown, growing each time.
 */
export function LockScreen() {
  const { pinHash, setPinHash, unlock, settings } = useOS();
  const now = useNow(1000);
  const setup = !pinHash;
  const [pin, setPin] = useState('');
  const [firstPin, setFirstPin] = useState<string | null>(null);
  const [msg, setMsg] = useState(setup ? 'Create a PIN for Second Space' : 'Enter PIN');
  const [shake, setShake] = useState(0);
  const [bioOk, setBioOk] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const tryBiometric = useCallback(async () => {
    try {
      const r = await Stealth.authenticate({ title: 'Second Space', subtitle: 'Confirm it’s you' });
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

  const fail = (text: string) => { setMsg(text); setShake((n) => n + 1); setPin(''); navigator.vibrate?.(80); };

  const submit = async (value: string) => {
    if (setup) {
      if (value.length < 4) return fail('PIN must be at least 4 digits');
      if (!firstPin) { setFirstPin(value); setPin(''); setMsg('Confirm your PIN'); return; }
      if (firstPin !== value) { setFirstPin(null); return fail('PINs didn’t match. Try again'); }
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
        fail(`Too many attempts`);
      } else fail(`Wrong PIN · ${5 - (fails % 5)} tries left`);
    }
  };

  const press = (k: string) => {
    if (cooldown > 0) return;
    navigator.vibrate?.(8);
    if (k === 'del') return setPin((p) => p.slice(0, -1));
    if (k === 'bio') return bioOk ? void tryBiometric() : undefined;
    const next = (pin + k).slice(0, 8);
    setPin(next);
  };

  return (
    <motion.div
      className="absolute inset-0 z-[100] flex flex-col items-center"
      style={wallpaperStyle(settings.lockWallpaper)}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" />
      <div className="relative mt-[12vh] flex flex-col items-center text-white drop-shadow-lg">
        <Lock size={18} className="mb-3 opacity-80" />
        <div className="text-[84px] font-extralight leading-none tabular-nums">
          {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !settings.clock24h }).replace(/\s?[AP]M/i, '')}
        </div>
        <div className="mt-2 text-[16px] opacity-90">{now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</div>
      </div>

      <div className="relative mt-auto mb-10 flex w-full max-w-sm flex-col items-center px-8">
        <div className="mb-4 h-5 text-[14px] text-white/90">{cooldown > 0 ? `Try again in ${cooldown}s` : msg}</div>
        <motion.div key={shake} className="mb-8 flex h-4 gap-3" animate={shake ? { x: [0, -14, 12, -8, 6, 0] } : {}} transition={{ duration: 0.4 }}>
          {Array.from({ length: Math.max(4, pin.length) }).map((_, i) => (
            <span key={i} className="h-3.5 w-3.5 rounded-full border border-white transition-colors" style={{ background: i < pin.length ? '#fff' : 'transparent' }} />
          ))}
        </motion.div>
        <div className="grid w-full grid-cols-3 gap-y-3">
          {KEYS.map((k) => (
            <button
              key={k}
              onClick={() => press(k)}
              className="press mx-auto flex h-[70px] w-[70px] items-center justify-center rounded-full text-[30px] font-light active:bg-white/20"
              style={{ visibility: k === 'bio' && (!bioOk || setup) ? 'hidden' : 'visible' }}
            >
              {k === 'del' ? <Delete size={26} /> : k === 'bio' ? <Fingerprint size={30} /> : k}
            </button>
          ))}
        </div>
        <AnimatePresence>
          {pin.length >= 4 && cooldown <= 0 && (
            <motion.button
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              onClick={() => submit(pin)}
              className="press mt-5 rounded-full bg-white/90 px-10 py-3 text-[16px] font-semibold text-black"
            >
              {setup ? (firstPin ? 'Confirm' : 'Continue') : 'OK'}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
