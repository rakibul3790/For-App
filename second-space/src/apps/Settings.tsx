import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Check, ChevronLeft, ChevronRight, Clock, CloudSun, DatabaseBackup, Fingerprint, HardDrive, Home, Image as ImageIcon,
  Info, KeyRound, Lock, Navigation, Palette, Search, ShieldAlert,
} from 'lucide-react';
import { allFiles, getBlob, kindOf, purgeFiles, db, type VaultFile } from '../lib/db';
import { hashSecret, verifySecret } from '../lib/crypto';
import { exportBackup, importBackup } from '../lib/backup';
import { formatBytes } from '../lib/format';
import { pickFiles, Stealth } from '../lib/native';
import { dialog } from '../ui/Dialogs';
import { useBack } from '../ui/hooks';
import { Thumb } from '../ui/Media';
import { IconBtn, Scaffold, Toggle } from '../ui/Scaffold';
import { ALL_APPS, APPS } from '../os/apps';
import { useOS, type AppId } from '../os/store';
import { WALLPAPERS, wallpaperStyle } from '../os/wallpapers';
import type { AppProps } from '../os/apps';

type Page = 'main' | 'wallpaper' | 'security' | 'navigation' | 'home' | 'weather' | 'storage' | 'backup' | 'about';

function Row({ icon, color, title, sub, onClick, right }: { icon: ReactNode; color?: string; title: string; sub?: string; onClick?: () => void; right?: ReactNode }) {
  return (
    <button onClick={onClick} className="oneui-row w-full text-left active:bg-white/5">
      {icon && <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: color ?? '#3a3a3a' }}>{icon}</div>}
      <div className="min-w-0 flex-1">
        <div className="text-[16px]">{title}</div>
        {sub && <div className="mt-0.5 text-[13px] leading-snug text-oneui-sub">{sub}</div>}
      </div>
      {right}
    </button>
  );
}
const Card = ({ children }: { children: ReactNode }) => <div className="oneui-card mb-4 overflow-hidden">{children}</div>;

/** Downscale an image Blob to a JPEG data URL suitable as a wallpaper. */
async function toWallpaper(blob: Blob) {
  const bmp = await createImageBitmap(blob);
  const maxH = Math.round(window.innerHeight * Math.min(2.5, window.devicePixelRatio || 2));
  const scale = Math.min(1, maxH / bmp.height);
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c.toDataURL('image/jpeg', 0.88);
}

export default function Settings({ windowId }: AppProps) {
  const os = useOS();
  const [page, setPage] = useState<Page>('main');
  useBack(windowId, () => { if (page !== 'main') { setPage('main'); return true; } return false; });

  const back = <IconBtn onClick={() => setPage('main')}><ChevronLeft /></IconBtn>;
  const chev = <ChevronRight size={18} className="text-white/35" />;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={page} className="h-full" initial={{ opacity: 0, x: page === 'main' ? -30 : 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
        {page === 'main' && (
          <Scaffold title="Settings" subtitle="Second Space">
            <Card>
              <Row icon={<Palette size={18} />} color="#a46bff" title="Wallpaper and style" sub="Home and lock screen wallpapers" onClick={() => setPage('wallpaper')} right={chev} />
              <Row icon={<Home size={18} />} color="#3e91ff" title="Home screen" sub="Apps on Home, clock format" onClick={() => setPage('home')} right={chev} />
              <Row icon={<CloudSun size={18} />} color="#2fb4ff" title="Weather location" sub={os.settings.weather.name} onClick={() => setPage('weather')} right={chev} />
            </Card>
            <Card>
              <Row icon={<Lock size={18} />} color="#2fc28a" title="Lock screen and security" sub="PIN, fingerprint, panic exit" onClick={() => setPage('security')} right={chev} />
              <Row icon={<Navigation size={18} />} color="#ff8a3c" title="Navigation bar" sub={os.settings.navMode === 'gestures' ? 'Swipe gestures' : 'Buttons'} onClick={() => setPage('navigation')} right={chev} />
            </Card>
            <Card>
              <Row icon={<HardDrive size={18} />} color="#ff5d7a" title="Storage" sub="What’s using space in the vault" onClick={() => setPage('storage')} right={chev} />
              <Row icon={<DatabaseBackup size={18} />} color="#5b6bff" title="Backup and restore" sub="Encrypted .ssb backup file" onClick={() => setPage('backup')} right={chev} />
            </Card>
            <Card>
              <Row icon={<Info size={18} />} color="#6b7280" title="About Second Space" sub="Version 1.0" onClick={() => setPage('about')} right={chev} />
            </Card>
          </Scaffold>
        )}
        {page === 'wallpaper' && <WallpaperPage leading={back} />}
        {page === 'security' && <SecurityPage leading={back} />}
        {page === 'navigation' && (
          <Scaffold title="Navigation bar" leading={back}>
            <Card>
              {(['gestures', 'buttons'] as const).map((m) => (
                <Row key={m} icon={null} title={m === 'gestures' ? 'Swipe gestures' : 'Buttons'}
                  sub={m === 'gestures' ? 'Swipe up: Home · Swipe up and hold: Recents · Swipe sideways on the bar: switch apps' : 'Recents · Home · Back'}
                  onClick={() => os.updateSettings({ navMode: m })}
                  right={os.settings.navMode === m ? <Check className="text-oneui-blue" /> : null} />
              ))}
            </Card>
            <p className="px-4 text-[13px] leading-relaxed text-oneui-sub">These controls only move around inside Second Space. The phone’s own Back gesture is redirected here too; the phone’s Home gesture leaves and closes Second Space.</p>
          </Scaffold>
        )}
        {page === 'home' && (
          <Scaffold title="Home screen" leading={back}>
            <div className="px-4 pb-2 text-[13px] font-semibold text-oneui-blue">Apps on Home screen</div>
            <Card>
              {ALL_APPS.filter((id) => !['gallery', 'browser', 'files', 'settings'].includes(id)).concat(['gallery', 'browser', 'files', 'settings'] as AppId[]).map((id) => (
                <Row key={id} icon={null} title={APPS[id].name}
                  right={<Toggle on={os.settings.homeLayout.includes(id)} onChange={(v) => os.updateSettings({ homeLayout: v ? [...os.settings.homeLayout, id] : os.settings.homeLayout.filter((x) => x !== id) })} />} />
              ))}
            </Card>
            <Card>
              <Row icon={<Clock size={18} />} color="#3e91ff" title="24-hour clock" right={<Toggle on={os.settings.clock24h} onChange={(v) => os.updateSettings({ clock24h: v })} />} />
            </Card>
          </Scaffold>
        )}
        {page === 'weather' && <WeatherPage leading={back} />}
        {page === 'storage' && <StoragePage leading={back} />}
        {page === 'backup' && <BackupPage leading={back} />}
        {page === 'about' && (
          <Scaffold title="About" leading={back}>
            <Card>
              <Row icon={null} title="Second Space" sub="Version 1.0 · One UI–style private space" />
              <Row icon={null} title="Where data lives" sub="App-private storage (IndexedDB inside /data/data/com.rakib.secondspace). Not scanned by the phone’s Gallery or My Files, excluded from Google backup." />
              <Row icon={null} title="Protection" sub="Screenshots and screen recording blocked · hidden from Recents · closes itself the moment you leave" />
            </Card>
          </Scaffold>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function WallpaperPage({ leading }: { leading: ReactNode }) {
  const { settings, updateSettings, showToast } = useOS();
  const [target, setTarget] = useState<'home' | 'lock' | 'both'>('home');
  const [vaultPics, setVaultPics] = useState<VaultFile[] | null>(null);

  const apply = async (value: string) => {
    if (target === 'home') await updateSettings({ homeWallpaper: value });
    if (target === 'lock') await updateSettings({ lockWallpaper: value });
    if (target === 'both') await updateSettings({ homeWallpaper: value, lockWallpaper: value });
    showToast('Wallpaper set');
  };

  return (
    <Scaffold title="Wallpaper" leading={leading}>
      <div className="mb-5 flex justify-center gap-4">
        {[['Lock screen', settings.lockWallpaper], ['Home screen', settings.homeWallpaper]].map(([label, wp]) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div className="h-[200px] w-[100px] rounded-[18px] border border-white/15" style={wallpaperStyle(wp)} />
            <span className="text-[13px] text-oneui-sub">{label}</span>
          </div>
        ))}
      </div>
      <div className="mb-5 flex justify-center gap-2">
        {(['home', 'lock', 'both'] as const).map((t) => (
          <button key={t} onClick={() => setTarget(t)} className="press rounded-full px-4 py-2 text-[14px]" style={{ background: target === t ? '#fafafa' : '#1d1d1d', color: target === t ? '#000' : '#ddd' }}>
            {t === 'home' ? 'Home' : t === 'lock' ? 'Lock' : 'Both'}
          </button>
        ))}
      </div>
      <Card>
        <Row icon={<ImageIcon size={18} />} color="#ff5d7a" title="From private Gallery" onClick={async () => setVaultPics((await allFiles()).filter((f) => kindOf(f.mime) === 'image'))} />
        <Row icon={<ImageIcon size={18} />} color="#3e91ff" title="Import from phone" sub="Picked image is copied in; the original stays on the phone"
          onClick={async () => { const [f] = await pickFiles('image/*', false); if (f) await apply(await toWallpaper(f)); }} />
      </Card>
      {vaultPics && (
        <div className="mb-5 grid grid-cols-4 gap-1">
          {vaultPics.map((f) => (
            <button key={f.id} className="aspect-[9/16]" onClick={async () => { const b = await getBlob(f.id); if (b) await apply(await toWallpaper(b)); setVaultPics(null); }}>
              <Thumb file={f} className="h-full w-full" rounded={10} />
            </button>
          ))}
          {vaultPics.length === 0 && <div className="col-span-4 py-6 text-center text-oneui-sub">No pictures in the vault</div>}
        </div>
      )}
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(WALLPAPERS).map(([id, w]) => (
          <button key={id} onClick={() => apply(id)} className="press flex flex-col items-center gap-1.5">
            <div className="aspect-[9/16] w-full rounded-[16px]" style={{ background: w.css }} />
            <span className="text-[12px] text-oneui-sub">{w.name}</span>
          </button>
        ))}
      </div>
    </Scaffold>
  );
}

function SecurityPage({ leading }: { leading: ReactNode }) {
  const { settings, updateSettings, pinHash, setPinHash, showToast, lock } = useOS();
  const [bioAvail, setBioAvail] = useState(false);
  useEffect(() => { Stealth.biometricAvailable().then((r) => setBioAvail(r.available)); }, []);

  const changePin = async () => {
    const old = await dialog.prompt('Current PIN', { type: 'password' });
    if (!old) return;
    if (!(await verifySecret(old, pinHash))) return showToast('Wrong PIN');
    const p1 = await dialog.prompt('New PIN', { type: 'password', message: '4 to 8 digits' });
    if (!p1 || !/^\d{4,8}$/.test(p1)) return p1 && showToast('PIN must be 4–8 digits');
    const p2 = await dialog.prompt('Confirm new PIN', { type: 'password' });
    if (p1 !== p2) return showToast('PINs didn’t match');
    await setPinHash(await hashSecret(p1));
    showToast('PIN changed');
  };

  return (
    <Scaffold title="Security" leading={leading}>
      <Card>
        <Row icon={<KeyRound size={18} />} color="#2fc28a" title="Change backup PIN" sub="Used when fingerprint isn’t available or Second Space is opened from its icon" onClick={changePin} />
        <Row icon={<Fingerprint size={18} />} color="#3e91ff" title="Unlock with fingerprint"
          sub={bioAvail ? 'Asks for fingerprint as soon as Second Space opens' : 'No fingerprint enrolled on this phone'}
          right={<Toggle on={settings.biometric && bioAvail} onChange={(v) => updateSettings({ biometric: v })} />} />
        <Row icon={<Lock size={18} />} color="#6b7280" title="Lock now" onClick={lock} />
      </Card>
      <Card>
        <Row icon={<ShieldAlert size={18} />} color="#ff4545" title="Panic Exit" sub="Quick panel → Panic Exit closes everything instantly and wipes the browser session" />
      </Card>
      <p className="px-4 text-[13px] leading-relaxed text-oneui-sub">
        Always on: screenshots, screen recording and Recents thumbnails are blocked (FLAG_SECURE); Second Space is hidden from Recents and closes the moment you leave it or the screen turns off, so it always asks to unlock again.
      </p>
    </Scaffold>
  );
}

function WeatherPage({ leading }: { leading: ReactNode }) {
  const { settings, updateSettings, showToast } = useOS();
  const [q, setQ] = useState('');
  const [res, setRes] = useState<{ name: string; admin1?: string; country?: string; latitude: number; longitude: number }[]>([]);
  const search = async () => {
    if (!q.trim()) return;
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=10`);
      setRes((await r.json()).results ?? []);
    } catch { showToast('Can’t search while offline'); }
  };
  return (
    <Scaffold title="Weather" subtitle={`Current: ${settings.weather.name}`} leading={leading}>
      <div className="mb-4 flex items-center gap-2 rounded-full bg-[#1d1d1d] px-4 py-3">
        <Search size={18} className="text-white/50" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && search()} placeholder="Search city" className="flex-1 bg-transparent outline-none" />
      </div>
      <Card>
        {res.map((r, i) => (
          <Row key={i} icon={null} title={r.name} sub={[r.admin1, r.country].filter(Boolean).join(', ')}
            onClick={async () => { await updateSettings({ weather: { name: r.name, lat: r.latitude, lon: r.longitude } }); showToast(`Weather: ${r.name}`); setRes([]); }} />
        ))}
        {res.length === 0 && <div className="p-5 text-center text-[14px] text-oneui-sub">Type a city and press Enter</div>}
      </Card>
    </Scaffold>
  );
}

function StoragePage({ leading }: { leading: ReactNode }) {
  const [stats, setStats] = useState<{ kind: string; size: number; count: number; color: string }[]>([]);
  const [trash, setTrash] = useState<VaultFile[]>([]);
  const [est, setEst] = useState<{ usage: number; quota: number } | null>(null);
  const [notes, setNotes] = useState(0);

  const load = async () => {
    const files = await allFiles(true);
    const live = files.filter((f) => !f.deleted);
    const colors: Record<string, string> = { image: '#a46bff', video: '#ff5d7a', audio: '#2fc28a', document: '#ffae2b' };
    setStats((['image', 'video', 'audio', 'document'] as const).map((k) => {
      const l = live.filter((f) => kindOf(f.mime) === k);
      return { kind: k, size: l.reduce((a, f) => a + f.size, 0), count: l.length, color: colors[k] };
    }));
    setTrash(files.filter((f) => f.deleted));
    setNotes((await (await db()).getAll('notes')).length);
    const e = await navigator.storage?.estimate?.();
    if (e) setEst({ usage: e.usage ?? 0, quota: e.quota ?? 0 });
  };
  useEffect(() => { void load(); }, []);

  const total = stats.reduce((a, s) => a + s.size, 0);
  const trashSize = trash.reduce((a, f) => a + f.size, 0);
  const label: Record<string, string> = { image: 'Images', video: 'Videos', audio: 'Audio', document: 'Documents' };

  return (
    <Scaffold title="Storage" leading={leading}>
      <div className="oneui-card mb-4 p-5">
        <div className="text-[30px] font-light">{formatBytes(total + trashSize)}</div>
        <div className="text-[13px] text-oneui-sub">used by Second Space{est ? ` · ${formatBytes(Math.max(0, est.quota - est.usage))} available to the app` : ''}</div>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-white/10">
          {stats.map((s) => <div key={s.kind} style={{ width: `${total + trashSize ? (s.size / (total + trashSize)) * 100 : 0}%`, background: s.color }} />)}
          <div style={{ width: `${total + trashSize ? (trashSize / (total + trashSize)) * 100 : 0}%`, background: '#666' }} />
        </div>
      </div>
      <Card>
        {stats.map((s) => (
          <Row key={s.kind} icon={<span className="h-3 w-3 rounded-full" style={{ background: s.color }} />} color="transparent" title={label[s.kind]} sub={`${s.count} files`} right={<span className="text-[14px] text-oneui-sub">{formatBytes(s.size)}</span>} />
        ))}
        <Row icon={<span className="h-3 w-3 rounded-full bg-[#666]" />} color="transparent" title="Recycle bin" sub={`${trash.length} files`} right={<span className="text-[14px] text-oneui-sub">{formatBytes(trashSize)}</span>} />
        <Row icon={<span className="h-3 w-3 rounded-full bg-[#ff8a3c]" />} color="transparent" title="Notes" sub={`${notes} notes`} />
      </Card>
      {trash.length > 0 && (
        <button className="press w-full rounded-full bg-[#1d1d1d] py-3.5 font-semibold text-oneui-red" onClick={async () => {
          if (await dialog.confirm('Empty Recycle bin?', `Frees ${formatBytes(trashSize)}.`, { danger: true, confirmText: 'Empty' })) { await purgeFiles(trash.map((f) => f.id)); await load(); }
        }}>Empty Recycle bin · free {formatBytes(trashSize)}</button>
      )}
    </Scaffold>
  );
}

function BackupPage({ leading }: { leading: ReactNode }) {
  const [busy, setBusy] = useState<string | null>(null);
  const exp = async () => {
    const p1 = await dialog.prompt('Backup password', { type: 'password', message: 'AES-256 encrypted. There is no way to recover a forgotten password.' });
    if (!p1) return;
    if ((await dialog.prompt('Confirm password', { type: 'password' })) !== p1) return dialog.alert('Passwords didn’t match');
    try {
      const where = await exportBackup(p1, (p) => setBusy(`Encrypting… ${Math.round(p * 100)}%`));
      setBusy(null);
      await dialog.alert('Backup saved', where);
    } catch (e) { setBusy(null); await dialog.alert('Backup failed', (e as Error).message); }
  };
  const imp = async () => {
    const [f] = await pickFiles('*/*', false);
    if (!f) return;
    const pw = await dialog.prompt('Backup password', { type: 'password' });
    if (!pw) return;
    try {
      const n = await importBackup(f, pw, (p) => setBusy(`Restoring… ${Math.round(p * 100)}%`));
      setBusy(null);
      await dialog.alert('Restored', `${n} files plus notes, bookmarks and settings.`);
    } catch (e) { setBusy(null); await dialog.alert('Restore failed', (e as Error).message); }
  };
  return (
    <Scaffold title="Backup" leading={leading}>
      <Card>
        <Row icon={<DatabaseBackup size={18} />} color="#5b6bff" title="Export encrypted backup" sub="Saves Documents/SecondSpace/…ssb with all files, notes, bookmarks and settings" onClick={exp} />
        <Row icon={<DatabaseBackup size={18} />} color="#2fc28a" title="Restore from backup" sub="Pick an .ssb file and enter its password" onClick={imp} />
      </Card>
      <p className="px-4 text-[13px] leading-relaxed text-oneui-sub">Uninstalling Second Space deletes the vault permanently. Make a backup first and copy the .ssb file off the phone.</p>
      {busy && <div className="mt-6 text-center text-[15px]">{busy}</div>}
    </Scaffold>
  );
}
