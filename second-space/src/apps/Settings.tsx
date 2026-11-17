import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from "react";
import { allFiles, getBlob, kindOf, purgeFiles, db, type VaultFile } from '../lib/db';
import { hashSecret, verifySecret } from '../lib/crypto';
import { exportBackup, importBackup } from '../lib/backup';
import { formatBytes } from '../lib/format';
import { pickFiles, Stealth } from '../lib/native';
import { dialog } from '../ui/Dialogs';
import { useBack } from '../ui/hooks';
import { Thumb } from '../ui/Media';
import { Icon } from '../ui/oui/Icon';
import { Busy, Group, Label, Page, Radio, Row, SearchField, Switch, ToolBtn } from '../ui/oui/kit';
import { ALL_APPS, LABEL } from '../os/apps';
import { useOS } from '../os/store';
import { WALLPAPERS, wallpaperStyle } from '../os/wallpapers';
import type { AppProps } from '../os/apps';

type PageId = 'main' | 'wallpaper' | 'security' | 'navigation' | 'home' | 'weather' | 'storage' | 'backup' | 'notifications' | 'about';

/** Samsung's own two-tone category icons (coloured squircle + white glyph). */
const Cat = ({ name }: { name: string }) => <Icon name={`category_${name}`} size={34} />;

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
  const [page, setPage] = useState<PageId>('main');
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState('');
  useBack(windowId, () => {
    if (searching) { setSearching(false); setQ(''); return true; }
    if (page !== 'main') { setPage('main'); return true; }
    return false;
  });
  const back = () => setPage('main');

  const entries: { id: PageId; cat: string; title: string; summary: string }[][] = [
    [
      { id: 'notifications', cat: 'notifications', title: 'Notifications', summary: 'Do not disturb · Notification history' },
      { id: 'wallpaper', cat: 'effect', title: 'Wallpaper and style', summary: 'Wallpapers · Lock screen · Home screen' },
      { id: 'home', cat: 'apps', title: 'Home screen', summary: 'Layout · Apps on Home · Clock format' },
      { id: 'weather', cat: 'location', title: 'Weather location', summary: os.settings.weather.name },
    ],
    [
      { id: 'security', cat: 'lockscreen', title: 'Lock screen and security', summary: 'PIN · Fingerprint · Panic exit' },
      { id: 'navigation', cat: 'functions', title: 'Navigation bar', summary: os.settings.navMode === 'gestures' ? 'Swipe gestures' : 'Buttons' },
    ],
    [
      { id: 'storage', cat: 'battery', title: 'Storage', summary: 'Vault usage · Recycle bin' },
      { id: 'backup', cat: 'accounts_backup', title: 'Backup and restore', summary: 'Encrypted .ssb backup file' },
    ],
    [{ id: 'about', cat: 'advanced_options', title: 'About Second Space', summary: 'Version 2.0 · One UI 9 style' }],
  ];
  const flat = entries.flat();
  const results = q ? flat.filter((e) => (e.title + ' ' + e.summary).toLowerCase().includes(q.toLowerCase())) : [];

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div key={page} className="absolute inset-0" initial={{ opacity: 0, x: page === 'main' ? -40 : 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: page === 'main' ? 40 : -40 }} transition={{ type: 'spring', stiffness: 420, damping: 40 }}>
        {page === 'main' && (searching ? (
          <div className="flex h-full flex-col bg-oui-bg">
            <div className="flex items-center gap-1 px-1 py-2">
              <ToolBtn icon="back" onClick={() => { setSearching(false); setQ(''); }} />
              <div className="flex-1 pr-3"><SearchField value={q} onChange={setQ} autoFocus placeholder="Search settings" /></div>
            </div>
            <div className="no-scrollbar flex-1 overflow-y-auto px-3 pt-2">
              {results.length > 0 && <Group>{results.map((e) => <Row key={e.id} icon={<Cat name={e.cat} />} title={e.title} summary={e.summary} onClick={() => { setSearching(false); setQ(''); setPage(e.id); }} />)}</Group>}
              {q && results.length === 0 && <div className="pt-20 text-center text-oui-sub">No results</div>}
            </div>
          </div>
        ) : (
          <Page title="Settings" actions={<ToolBtn icon="search" onClick={() => setSearching(true)} label="Search" />}>
            <Group>
              <button className="oui-press flex w-full items-center gap-4 px-5 py-4 text-left" onClick={() => setPage('security')}>
                <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full text-white" style={{ background: 'linear-gradient(140deg,#7aa8ff,#7b5cff)' }}><Icon name="samsung_account" size={30} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[18px] font-semibold">Second Space</span>
                  <span className="block text-[14px] text-oui-sub">Private space · {os.pinHash ? 'Protected with PIN' : 'No PIN'}</span>
                </span>
              </button>
            </Group>
            {entries.map((g, i) => (
              <Group key={i}>
                {g.map((e) => <Row key={e.id} icon={<Cat name={e.cat} />} title={e.title} summary={e.summary} onClick={() => setPage(e.id)} />)}
              </Group>
            ))}
          </Page>
        ))}
        {page === 'wallpaper' && <WallpaperPage onBack={back} />}
        {page === 'security' && <SecurityPage onBack={back} />}
        {page === 'notifications' && (
          <Page title="Notifications" onBack={back}>
            <Group>
              <Row title="Do not disturb" summary="Mute notifications inside Second Space" right={<Switch on={os.dnd} onChange={() => os.toggle('dnd')} />} onClick={() => os.toggle('dnd')} />
            </Group>
            <Label>Recent notifications</Label>
            <Group>
              {os.notifications.length === 0 && <Row title="No notifications" divider={false} />}
              {os.notifications.slice(0, 10).map((n) => <Row key={n.id} title={n.title} summary={`${LABEL[n.appId]} · ${n.text}`} />)}
            </Group>
          </Page>
        )}
        {page === 'navigation' && (
          <Page title="Navigation bar" onBack={back}>
            <Group>
              {(['gestures', 'buttons'] as const).map((m) => (
                <Row key={m} icon={<Radio on={os.settings.navMode === m} />}
                  title={m === 'gestures' ? 'Swipe gestures' : 'Buttons'}
                  summary={m === 'gestures' ? 'Swipe up for Home, swipe up and hold for Recents, swipe sideways on the bar to switch apps' : 'Recents · Home · Back'}
                  onClick={() => os.updateSettings({ navMode: m })} />
              ))}
            </Group>
            <p className="px-6 pt-1 text-[14px] leading-relaxed text-oui-sub">These controls only move around inside Second Space. The phone's own Back gesture is redirected here too; the phone's Home gesture leaves and closes Second Space.</p>
          </Page>
        )}
        {page === 'home' && (
          <Page title="Home screen" onBack={back}>
            <Label>Apps on Home screen</Label>
            <Group>
              {ALL_APPS.map((id) => (
                <Row key={id} title={LABEL[id]}
                  right={<Switch on={os.settings.homeLayout.includes(id)} onChange={(v) => os.updateSettings({ homeLayout: v ? [...os.settings.homeLayout, id] : os.settings.homeLayout.filter((x) => x !== id) })} />} />
              ))}
            </Group>
            <Group>
              <Row title="24-hour clock" summary="Status bar, Home and Lock screen" right={<Switch on={os.settings.clock24h} onChange={(v) => os.updateSettings({ clock24h: v })} />} onClick={() => os.updateSettings({ clock24h: !os.settings.clock24h })} />
            </Group>
          </Page>
        )}
        {page === 'weather' && <WeatherPage onBack={back} />}
        {page === 'storage' && <StoragePage onBack={back} />}
        {page === 'backup' && <BackupPage onBack={back} />}
        {page === 'about' && (
          <Page title="About Second Space" onBack={back}>
            <Group>
              <Row title="Version" summary="2.0 · One UI 9 style" />
              <Row title="Where data lives" summary="App-private storage inside /data/data/com.rakib.secondspace. Not scanned by the phone's Gallery or My Files, excluded from Google backup and Smart Switch." />
              <Row title="Protection" summary="Screenshots and screen recording blocked · hidden from Recent apps · closes itself the moment you leave" />
              <Row title="Icons" summary="One UI glyphs from OneUIProject/oneui-icons (MIT)" />
            </Group>
          </Page>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function WallpaperPage({ onBack }: { onBack: () => void }) {
  const { settings, updateSettings, showToast } = useOS();
  const [target, setTarget] = useState<'home' | 'lock' | 'both'>('both');
  const [vaultPics, setVaultPics] = useState<VaultFile[] | null>(null);

  const apply = async (value: string) => {
    if (target !== 'lock') await updateSettings({ homeWallpaper: value });
    if (target !== 'home') await updateSettings({ lockWallpaper: value });
    showToast('Wallpaper applied');
  };

  return (
    <Page title="Wallpaper and style" onBack={onBack}>
      <Group className="p-5">
        <div className="flex justify-center gap-5">
          {[['Lock screen', settings.lockWallpaper, true], ['Home screen', settings.homeWallpaper, false]].map(([label, wp, lock]) => (
            <div key={label as string} className="flex flex-col items-center gap-2.5">
              <div className="relative flex h-[220px] w-[104px] flex-col items-center overflow-hidden rounded-[20px] border border-white/10 pt-6 text-white" style={wallpaperStyle(wp as string)}>
                {lock ? <div className="text-[26px] font-semibold tracking-tight">12:45</div> : (
                  <div className="mt-auto mb-4 grid grid-cols-4 gap-1.5">{[0, 1, 2, 3].map((i) => <span key={i} className="h-3.5 w-3.5 rounded-[5px] bg-white/80" />)}</div>
                )}
              </div>
              <span className="text-[14px] text-oui-sub">{label as string}</span>
            </div>
          ))}
        </div>
      </Group>
      <div className="mx-1 mb-3 flex rounded-full bg-oui-card p-1">
        {(['lock', 'home', 'both'] as const).map((t) => (
          <button key={t} onClick={() => setTarget(t)} className="flex-1 rounded-full py-2.5 text-[15px] font-medium transition-colors" style={{ background: target === t ? '#3a3a3e' : 'transparent', color: target === t ? '#fff' : '#a2a2a3' }}>
            {t === 'home' ? 'Home' : t === 'lock' ? 'Lock' : 'Both'}
          </button>
        ))}
      </div>
      <Group>
        <Row icon={<Icon name="image" size={24} />} title="From Gallery" summary="Pictures inside Second Space" onClick={async () => setVaultPics((await allFiles()).filter((f) => kindOf(f.mime) === 'image'))} />
        <Row icon={<Icon name="download" size={24} />} title="Import from phone" summary="The picked image is copied in" onClick={async () => { const [f] = await pickFiles('image/*', false); if (f) await apply(await toWallpaper(f)); }} />
      </Group>
      {vaultPics && (
        <div className="mb-4 grid grid-cols-4 gap-1">
          {vaultPics.map((f) => (
            <button key={f.id} className="aspect-[9/16]" onClick={async () => { const b = await getBlob(f.id); if (b) await apply(await toWallpaper(b)); setVaultPics(null); }}>
              <Thumb file={f} className="h-full w-full" rounded={12} />
            </button>
          ))}
          {vaultPics.length === 0 && <div className="col-span-4 py-6 text-center text-oui-sub">No pictures yet</div>}
        </div>
      )}
      <Label>Featured</Label>
      <div className="grid grid-cols-3 gap-3 px-1">
        {Object.entries(WALLPAPERS).map(([id, w]) => {
          const on = settings.homeWallpaper === id || settings.lockWallpaper === id;
          return (
            <button key={id} onClick={() => apply(id)} className="oui-tap flex flex-col items-center gap-2 transition-transform">
              <div className="aspect-[9/19] w-full rounded-[18px]" style={{ background: w.css, outline: on ? '2.5px solid #3e91ff' : 'none', outlineOffset: 2 }} />
              <span className="text-[13px] text-oui-sub">{w.name}</span>
            </button>
          );
        })}
      </div>
    </Page>
  );
}

function SecurityPage({ onBack }: { onBack: () => void }) {
  const { settings, updateSettings, pinHash, setPinHash, showToast, lock } = useOS();
  const [bioAvail, setBioAvail] = useState(false);
  useEffect(() => { Stealth.biometricAvailable().then((r) => setBioAvail(r.available)); }, []);

  const changePin = async () => {
    const old = await dialog.prompt('Enter current PIN', { type: 'password' });
    if (!old) return;
    if (!(await verifySecret(old, pinHash))) return showToast('Incorrect PIN');
    const p1 = await dialog.prompt('New PIN', { type: 'password', message: 'Use 4 to 8 digits.' });
    if (!p1 || !/^\d{4,8}$/.test(p1)) return p1 && showToast('PIN must be 4 to 8 digits');
    const p2 = await dialog.prompt('Confirm PIN', { type: 'password' });
    if (p1 !== p2) return showToast("PINs don't match");
    await setPinHash(await hashSecret(p1));
    showToast('PIN changed');
  };

  return (
    <Page title="Lock screen and security" onBack={onBack}>
      <Label>Screen lock</Label>
      <Group>
        <Row title="Screen lock type" summary="PIN" summaryColor="#3e91ff" onClick={changePin} />
        <Row title="Fingerprints" summary={bioAvail ? 'Unlock Second Space as soon as it opens' : 'No fingerprint enrolled on this phone'}
          right={<Switch on={settings.biometric && bioAvail} disabled={!bioAvail} onChange={(v) => updateSettings({ biometric: v })} />}
          onClick={() => bioAvail && updateSettings({ biometric: !settings.biometric })} />
        <Row title="Lock now" onClick={lock} />
      </Group>
      <Label>Protection</Label>
      <Group>
        <Row title="Panic exit" summary="Quick panel → Panic exit closes everything instantly and wipes the browser session" />
        <Row title="Block screenshots" summary="Screenshots, screen recording and Recent apps previews are always blocked" right={<Switch on disabled />} />
        <Row title="Hide from Recent apps" summary="Second Space never appears in the phone's Recent apps and closes when you leave" right={<Switch on disabled />} />
      </Group>
    </Page>
  );
}

function WeatherPage({ onBack }: { onBack: () => void }) {
  const { settings, updateSettings, showToast } = useOS();
  const [q, setQ] = useState('');
  const [res, setRes] = useState<{ name: string; admin1?: string; country?: string; latitude: number; longitude: number }[]>([]);
  const search = async () => {
    if (!q.trim()) return;
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=10`);
      setRes((await r.json()).results ?? []);
    } catch { showToast("Can't search while offline"); }
  };
  return (
    <Page title="Weather location" subtitle={`Current: ${settings.weather.name}`} onBack={onBack}>
      <div className="mb-3"><SearchField value={q} onChange={setQ} onSubmit={search} placeholder="Search city" /></div>
      {res.length > 0 && (
        <Group>
          {res.map((r, i) => (
            <Row key={i} icon={<Icon name="location" size={22} />} title={r.name} summary={[r.admin1, r.country].filter(Boolean).join(', ')}
              onClick={async () => { await updateSettings({ weather: { name: r.name, lat: r.latitude, lon: r.longitude } }); showToast(`Weather location: ${r.name}`); setRes([]); }} />
          ))}
        </Group>
      )}
      {res.length === 0 && <p className="px-6 text-[14px] text-oui-sub">Type a city and press Enter.</p>}
    </Page>
  );
}

function StoragePage({ onBack }: { onBack: () => void }) {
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

  const trashSize = trash.reduce((a, f) => a + f.size, 0);
  const total = stats.reduce((a, s) => a + s.size, 0) + trashSize;
  const label: Record<string, string> = { image: 'Images', video: 'Videos', audio: 'Audio files', document: 'Documents' };

  return (
    <Page title="Storage" onBack={onBack}>
      <Group className="p-6">
        <div className="text-[32px] font-bold tracking-tight">{formatBytes(total)}</div>
        <div className="text-[14px] text-oui-sub">used by Second Space{est ? ` · ${formatBytes(Math.max(0, est.quota - est.usage))} available` : ''}</div>
        <div className="mt-5 flex h-[10px] gap-[3px] overflow-hidden rounded-full bg-white/10">
          {stats.map((s) => s.size > 0 && <div key={s.kind} className="rounded-full" style={{ width: `${(s.size / total) * 100}%`, background: s.color }} />)}
          {trashSize > 0 && <div className="rounded-full bg-[#6e6e72]" style={{ width: `${(trashSize / total) * 100}%` }} />}
        </div>
      </Group>
      <Group>
        {stats.map((s) => (
          <Row key={s.kind} icon={<span className="block h-3 w-3 rounded-full" style={{ background: s.color }} />} title={label[s.kind]} summary={`${s.count} files`} right={<span className="text-[15px] text-oui-sub">{formatBytes(s.size)}</span>} />
        ))}
        <Row icon={<span className="block h-3 w-3 rounded-full bg-[#6e6e72]" />} title="Recycle bin" summary={`${trash.length} files`} right={<span className="text-[15px] text-oui-sub">{formatBytes(trashSize)}</span>} />
        <Row icon={<span className="block h-3 w-3 rounded-full bg-oui-orange" />} title="Samsung Notes" summary={`${notes} notes`} />
      </Group>
      {trash.length > 0 && (
        <Group>
          <Row title="Empty Recycle bin" summary={`Free up ${formatBytes(trashSize)}`} danger onClick={async () => {
            if (await dialog.confirm('Empty Recycle bin?', `${trash.length} items will be deleted permanently.`, { danger: true, confirmText: 'Empty' })) { await purgeFiles(trash.map((f) => f.id)); await load(); }
          }} />
        </Group>
      )}
    </Page>
  );
}

function BackupPage({ onBack }: { onBack: () => void }) {
  const notify = useOS((s) => s.notify);
  const [busy, setBusy] = useState<string | null>(null);
  const exp = async () => {
    const p1 = await dialog.prompt('Set backup password', { type: 'password', message: 'The backup is encrypted with AES-256. A forgotten password cannot be recovered.' });
    if (!p1) return;
    if ((await dialog.prompt('Confirm password', { type: 'password' })) !== p1) return dialog.alert("Passwords don't match");
    try {
      setBusy('Encrypting backup…');
      const where = await exportBackup(p1, (p) => setBusy(`Encrypting backup… ${Math.round(p * 100)}%`));
      setBusy(null);
      notify('settings', 'Backup complete', where);
      await dialog.alert('Backup saved', where);
    } catch (e) { setBusy(null); await dialog.alert("Couldn't back up", (e as Error).message); }
  };
  const imp = async () => {
    const [f] = await pickFiles('*/*', false);
    if (!f) return;
    const pw = await dialog.prompt('Backup password', { type: 'password' });
    if (!pw) return;
    try {
      setBusy('Restoring…');
      const n = await importBackup(f, pw, (p) => setBusy(`Restoring… ${Math.round(p * 100)}%`));
      setBusy(null);
      notify('settings', 'Restore complete', `${n} files restored`);
      await dialog.alert('Restore complete', `${n} files plus notes, bookmarks and settings.`);
    } catch (e) { setBusy(null); await dialog.alert("Couldn't restore", (e as Error).message); }
  };
  return (
    <Page title="Backup and restore" onBack={onBack}>
      <Group>
        <Row title="Back up data" summary="Saves Documents/SecondSpace/…ssb with all files, notes, bookmarks and settings" onClick={exp} />
        <Row title="Restore data" summary="Pick an .ssb file and enter its password" onClick={imp} />
      </Group>
      <p className="px-6 pt-1 text-[14px] leading-relaxed text-oui-sub">Uninstalling Second Space deletes everything inside it. Back up first and copy the .ssb file off the phone.</p>
      <Busy text={busy} />
    </Page>
  );
}

