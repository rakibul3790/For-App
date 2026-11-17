import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  allFiles, allFolders, createFolder, deleteFolder, kindOf, purgeFiles, renameFolder, restoreFiles, ROOT_FOLDERS,
  trashFiles, updateFile, type VaultFile,
} from '../lib/db';
import { exportBackup, importBackup } from '../lib/backup';
import { importFile } from '../lib/media';
import { pickFiles } from '../lib/native';
import { formatBytes, formatDate } from '../lib/format';
import { dialog } from '../ui/Dialogs';
import { useBack } from '../ui/hooks';
import { FilePreview, Thumb } from '../ui/Media';
import { Icon } from '../ui/oui/Icon';
import { ActionBar, Busy, Check, Empty, Group, Label, Row, SearchField, ToolBtn, popupMenu } from '../ui/oui/kit';
import { useOS } from '../os/store';
import type { AppProps } from '../os/apps';

type Kind = 'image' | 'video' | 'audio' | 'document';
type View =
  | { type: 'home' }
  | { type: 'folder'; path: string }
  | { type: 'category'; kind: Kind }
  | { type: 'trash' }
  | { type: 'analyse' };

const CATS: { kind: Kind; label: string; icon: string; color: string }[] = [
  { kind: 'image', label: 'Images', icon: 'image', color: '#8f6bff' },
  { kind: 'video', label: 'Videos', icon: 'video', color: '#ff5277' },
  { kind: 'audio', label: 'Audio files', icon: 'audio', color: '#2fb8f0' },
  { kind: 'document', label: 'Documents', icon: 'document', color: '#ff9b2f' },
];

const base = (p: string) => p.split('/').filter(Boolean).pop() ?? 'Internal storage';
const parent = (p: string) => p.split('/').slice(0, -1).join('/') || '/';

/** Samsung My Files yellow folder. */
function FolderIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <defs><linearGradient id="fdr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf4a" /><stop offset="1" stopColor="#ffab1a" /></linearGradient></defs>
      <path d="M5 11.5a3.5 3.5 0 0 1 3.5-3.5h7.3a3.5 3.5 0 0 1 2.6 1.15L20.5 11.5H31.5A3.5 3.5 0 0 1 35 15v1H5z" fill="#f29a12" />
      <rect x="4" y="13.5" width="32" height="20" rx="4" fill="url(#fdr)" />
    </svg>
  );
}

function CatIcon({ icon, color, size = 40 }: { icon: string; color: string; size?: number }) {
  return (
    <span className="flex items-center justify-center rounded-full" style={{ width: size, height: size, background: color + '29', color }}>
      <Icon name={icon} size={size * 0.52} />
    </span>
  );
}

export default function Files({ windowId }: AppProps) {
  const { showToast: toast, notify } = useOS();
  const [stack, setStack] = useState<View[]>([{ type: 'home' }]);
  const view = stack[stack.length - 1];
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [preview, setPreview] = useState<VaultFile | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const reload = useCallback(async () => {
    setFiles(await allFiles(true));
    setFolders((await allFolders()).map((f) => f.path).sort((a, b) => a.localeCompare(b)));
  }, []);
  useEffect(() => { void reload(); }, [reload]);

  const push = (v: View) => { setSelected(new Set()); setStack((s) => [...s, v]); };
  const pop = () => { setSelected(new Set()); setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)); };

  useBack(windowId, () => {
    if (preview) { setPreview(null); return true; }
    if (selected.size) { setSelected(new Set()); return true; }
    if (searching) { setSearching(false); return true; }
    if (stack.length > 1) { pop(); return true; }
    return false;
  });

  const live = useMemo(() => files.filter((f) => !f.deleted), [files]);
  const trash = useMemo(() => files.filter((f) => f.deleted), [files]);
  const totalSize = live.reduce((a, f) => a + f.size, 0);
  const selecting = selected.size > 0;
  const toggle = (id: string) => setSelected((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  /* ---------------- actions ---------------- */
  const importHere = async (folder?: string) => {
    const picked = await pickFiles('*/*');
    if (!picked.length) return;
    for (let i = 0; i < picked.length; i++) {
      setBusy(`Adding ${i + 1} of ${picked.length}`);
      await importFile(picked[i], folder);
    }
    setBusy(null);
    await reload();
    notify('files', `${picked.length} file${picked.length > 1 ? 's' : ''} added`, 'Delete the originals from your phone');
    toast('Added · delete the originals from your phone');
  };

  const newFolder = async (inPath: string) => {
    const name = await dialog.prompt('Create folder', { placeholder: 'Folder name' });
    if (!name?.trim()) return;
    const path = `${inPath === '/' ? '' : inPath}/${name.trim().replace(/\//g, '-')}`;
    if (folders.includes(path)) return dialog.alert('A folder with this name already exists');
    await createFolder(path);
    await reload();
  };

  const rename = async (f: VaultFile) => {
    const n = await dialog.prompt('Rename', { value: f.name });
    if (n?.trim()) { await updateFile(f.id, { name: n.trim() }); await reload(); }
  };
  const move = async (ids: string[]) => {
    const dest = await dialog.choose('Move to', folders);
    if (!dest) return;
    for (const id of ids) await updateFile(id, { folder: dest });
    setSelected(new Set());
    await reload();
    toast(`Moved to ${base(dest)}`);
  };
  const remove = async (ids: string[]) => {
    if (!(await dialog.confirm(`Move ${ids.length} item${ids.length > 1 ? 's' : ''} to the Recycle bin?`, undefined, { confirmText: 'Move to Recycle bin', danger: true }))) return;
    await trashFiles(ids);
    setSelected(new Set());
    await reload();
  };
  const details = (f: VaultFile) =>
    dialog.alert('Details', `Name: ${f.name}\nPath: ${f.folder}\nSize: ${formatBytes(f.size)}\nType: ${f.mime}\nAdded: ${new Date(f.created).toLocaleString()}\nModified: ${new Date(f.modified).toLocaleString()}`);

  const folderMenu = async (path: string) => {
    if ((ROOT_FOLDERS as readonly string[]).includes(path)) return toast('System folders can’t be renamed or deleted');
    const a = await dialog.choose(base(path), ['Rename', 'Delete']);
    if (a === 'Rename') {
      const n = await dialog.prompt('Rename folder', { value: base(path) });
      if (n?.trim()) { await renameFolder(path, `${parent(path) === '/' ? '' : parent(path)}/${n.trim().replace(/\//g, '-')}`); await reload(); }
    }
    if (a === 'Delete' && (await dialog.confirm('Delete folder?', 'Files inside it move to the Recycle bin.', { confirmText: 'Delete', danger: true }))) {
      await deleteFolder(path); await reload();
    }
  };

  const backup = async () => {
    const p1 = await dialog.prompt('Set backup password', { type: 'password', message: 'The backup is encrypted with AES-256. Without this password it can’t be opened.' });
    if (!p1) return;
    if ((await dialog.prompt('Confirm password', { type: 'password' })) !== p1) return dialog.alert("Passwords don't match");
    try {
      setBusy('Encrypting backup…');
      const where = await exportBackup(p1, (p) => setBusy(`Encrypting backup… ${Math.round(p * 100)}%`));
      setBusy(null);
      notify('files', 'Backup saved', where);
      await dialog.alert('Backup saved', `${where}\n\nCopy it somewhere safe. It’s unreadable without your password.`);
    } catch (e) { setBusy(null); await dialog.alert("Couldn't back up", (e as Error).message); }
  };
  const restore = async () => {
    const [file] = await pickFiles('*/*', false);
    if (!file) return;
    const pw = await dialog.prompt('Backup password', { type: 'password' });
    if (!pw) return;
    try {
      setBusy('Restoring…');
      const n = await importBackup(file, pw, (p) => setBusy(`Restoring… ${Math.round(p * 100)}%`));
      setBusy(null);
      await reload();
      await dialog.alert('Restore complete', `${n} files restored, plus notes, bookmarks and settings.`);
    } catch (e) { setBusy(null); await dialog.alert("Couldn't restore", (e as Error).message); }
  };

  const more = async () => {
    const inFolder = view.type === 'folder';
    const items = inFolder ? ['Create folder', ...(view.path !== '/' ? ['Add files'] : []), 'Select'] : ['Back up', 'Restore'];
    const a = await popupMenu(moreRef.current, items);
    if (a === 'Create folder' && inFolder) await newFolder(view.path);
    if (a === 'Add files' && inFolder) await importHere(view.path);
    if (a === 'Select') { const first = currentFiles()[0]; if (first) setSelected(new Set([first.id])); }
    if (a === 'Back up') await backup();
    if (a === 'Restore') await restore();
  };

  /* ---------------- rows ---------------- */
  const currentFiles = (): VaultFile[] => {
    if (view.type === 'folder') return live.filter((f) => f.folder === view.path).sort((a, b) => a.name.localeCompare(b.name));
    if (view.type === 'category') return live.filter((f) => kindOf(f.mime) === view.kind).sort((a, b) => b.modified - a.modified);
    return [];
  };

  const FileRow = ({ f }: { f: VaultFile }) => (
    <Row
      icon={<div className="relative">{<Thumb file={f} className="h-11 w-11" rounded={10} />}{selecting && <span className="absolute -left-1 -top-1"><Check on={selected.has(f.id)} size={20} /></span>}</div>}
      title={<span className="block truncate">{f.name}</span>}
      summary={`${formatDate(f.modified)} · ${formatBytes(f.size)}`}
      onClick={() => (selecting ? toggle(f.id) : setPreview(f))}
      onLongPress={() => toggle(f.id)}
    />
  );
  const FolderRow = ({ path }: { path: string }) => {
    const count = live.filter((f) => f.folder === path).length + folders.filter((p) => p !== path && parent(p) === path).length;
    return (
      <Row icon={<FolderIcon size={44} />} title={base(path)} summary={`${count} item${count === 1 ? '' : 's'}`}
        onClick={() => push({ type: 'folder', path })} onLongPress={() => folderMenu(path)}
        right={<span role="button" className="-mr-2 p-2 text-oui-sub" onClick={(e) => { e.stopPropagation(); void folderMenu(path); }}><Icon name="more" size={20} /></span>} />
    );
  };

  const Title = ({ title, sub }: { title: string; sub?: ReactNode }) => (
    <div className="px-6 pb-4 pt-6">
      <div className="truncate text-[34px] font-bold leading-tight tracking-[-0.02em]">{title}</div>
      {sub && <div className="mt-1 truncate text-[14px] text-oui-sub">{sub}</div>}
    </div>
  );

  let title = 'My Files';
  let body: ReactNode = null;
  if (view.type === 'home') {
    const recent = [...live].sort((a, b) => b.modified - a.modified).slice(0, 10);
    body = (
      <>
        <Title title="My Files" />
        <div className="mb-2 flex items-center justify-between px-6"><span className="text-[17px] font-semibold">Recent files</span></div>
        {recent.length ? (
          <div className="no-scrollbar mb-3 flex gap-3 overflow-x-auto px-4 pb-1">
            {recent.map((f) => (
              <button key={f.id} className="oui-tap w-[104px] shrink-0 text-left transition-transform" onClick={() => setPreview(f)}>
                <div className="flex h-[104px] w-[104px] items-center justify-center overflow-hidden rounded-[20px] bg-oui-card"><Thumb file={f} className="h-full w-full" /></div>
                <div className="mt-1.5 truncate text-[13px]">{f.name}</div>
              </button>
            ))}
          </div>
        ) : <div className="mx-3 mb-3 rounded-[22px] bg-oui-card px-5 py-6 text-center text-[14px] text-oui-sub">Files you add appear here</div>}
        <Label>Categories</Label>
        <Group className="mx-3">
          {CATS.map((c) => {
            const l = live.filter((f) => kindOf(f.mime) === c.kind);
            return <Row key={c.kind} icon={<CatIcon icon={c.icon} color={c.color} />} title={c.label} summary={`${l.length} · ${formatBytes(l.reduce((a, f) => a + f.size, 0))}`} onClick={() => push({ type: 'category', kind: c.kind })} />;
          })}
        </Group>
        <Label>Storage</Label>
        <Group className="mx-3">
          <button className="oui-press block w-full px-5 py-4 text-left" onClick={() => push({ type: 'folder', path: '/' })}>
            <div className="flex items-center gap-4">
              <CatIcon icon="analyze_storage" color="#3e91ff" />
              <div className="flex-1"><div className="text-[17px]">Internal storage</div><div className="mt-0.5 text-[14px] text-oui-sub">{formatBytes(totalSize)} used · private to Second Space</div></div>
            </div>
          </button>
        </Group>
        <Label>Utilities</Label>
        <Group className="mx-3">
          <Row icon={<CatIcon icon="manage_storage" color="#2fc28a" />} title="Analyse storage" onClick={() => push({ type: 'analyse' })} />
          <Row icon={<CatIcon icon="delete" color="#9a9aa0" />} title="Recycle bin" summary={`${trash.length} items`} onClick={() => push({ type: 'trash' })} />
        </Group>
      </>
    );
  } else if (view.type === 'folder') {
    title = base(view.path);
    const sub = folders.filter((p) => p !== view.path && parent(p) === view.path);
    const here = currentFiles();
    const crumbs = view.path === '/' ? [] : view.path.split('/').filter(Boolean);
    body = (
      <>
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto px-5 pb-3 pt-2 text-[14px]">
          <button className="shrink-0 font-medium" style={{ color: crumbs.length ? '#a2a2a3' : '#fafaff' }} onClick={() => setStack((s) => [...s.slice(0, 1), { type: 'folder', path: '/' }])}>Internal storage</button>
          {crumbs.map((c, i) => (
            <span key={i} className="flex shrink-0 items-center gap-1">
              <Icon name="keyboard_arrow_right" size={16} style={{ color: '#6e6e72' }} />
              <button className="font-medium" style={{ color: i === crumbs.length - 1 ? '#fafaff' : '#a2a2a3' }} onClick={() => setStack((s) => [...s.slice(0, 1), { type: 'folder', path: '/' + crumbs.slice(0, i + 1).join('/') }])}>{c}</button>
            </span>
          ))}
        </div>
        {sub.length + here.length === 0 ? <Empty icon="folder_outline" title="No files" text={view.path === '/' ? undefined : 'Tap ⋮ › Add files to add files here'} /> : (
          <Group className="mx-3">
            {sub.map((p) => <FolderRow key={p} path={p} />)}
            {here.map((f) => <FileRow key={f.id} f={f} />)}
          </Group>
        )}
      </>
    );
  } else if (view.type === 'category') {
    const c = CATS.find((x) => x.kind === view.kind)!;
    title = c.label;
    const list = currentFiles();
    body = (
      <>
        <Title title={c.label} sub={`${list.length} files · ${formatBytes(list.reduce((a, f) => a + f.size, 0))}`} />
        {list.length === 0 ? <Empty icon={c.icon} title={`No ${c.label.toLowerCase()}`} /> : view.kind === 'image' || view.kind === 'video' ? (
          <div className="grid grid-cols-4 gap-[2px]">
            {list.map((f) => (
              <button key={f.id} className="relative aspect-square" onClick={() => (selecting ? toggle(f.id) : setPreview(f))} onContextMenu={(e) => { e.preventDefault(); toggle(f.id); }}>
                <Thumb file={f} className="h-full w-full" />
                {selecting && <span className="absolute left-2 top-2"><Check on={selected.has(f.id)} size={20} /></span>}
              </button>
            ))}
          </div>
        ) : <Group className="mx-3">{list.map((f) => <FileRow key={f.id} f={f} />)}</Group>}
      </>
    );
  } else if (view.type === 'trash') {
    title = 'Recycle bin';
    body = (
      <>
        <Title title="Recycle bin" sub="Items are deleted after 30 days" />
        {trash.length === 0 ? <Empty icon="delete_outline" title="No items" /> : (
          <Group className="mx-3">
            {trash.map((f) => (
              <Row key={f.id} icon={<Thumb file={f} className="h-11 w-11" rounded={10} />} title={<span className="block truncate">{f.name}</span>}
                summary={`${Math.max(0, 30 - Math.floor((Date.now() - f.deleted!) / 86400000))} days left · ${formatBytes(f.size)}`}
                onClick={async () => {
                  const a = await dialog.choose(f.name, ['Restore', 'Delete permanently']);
                  if (a === 'Restore') await restoreFiles([f.id]);
                  if (a === 'Delete permanently') await purgeFiles([f.id]);
                  await reload();
                }} />
            ))}
          </Group>
        )}
      </>
    );
  } else if (view.type === 'analyse') {
    title = 'Analyse storage';
    const large = [...live].sort((a, b) => b.size - a.size).slice(0, 12);
    body = (
      <>
        <Title title="Analyse storage" sub={`${formatBytes(totalSize)} in ${live.length} files`} />
        <Label>Large files</Label>
        {large.length ? <Group className="mx-3">{large.map((f) => <FileRow key={f.id} f={f} />)}</Group> : <Empty icon="manage_storage" title="Nothing to analyse yet" />}
      </>
    );
  }

  const list = currentFiles();
  return (
    <div className="relative flex h-full flex-col bg-oui-bg">
      {searching ? <SearchView files={live} onClose={() => setSearching(false)} onOpen={setPreview} /> : (
        <>
          <div className="relative z-10 flex h-14 shrink-0 items-center bg-oui-bg px-1">
            {selecting ? (
              <>
                <button className="flex items-center gap-3 pl-4 pr-2" onClick={() => setSelected(selected.size === list.length ? new Set() : new Set(list.map((f) => f.id)))}>
                  <Check on={selected.size === list.length && list.length > 0} /><span className="text-[12px] text-oui-sub">All</span>
                </button>
                <div className="flex-1 pl-2 text-[20px] font-semibold">{selected.size} selected</div>
              </>
            ) : (
              <>
                {stack.length > 1 ? <ToolBtn icon="back" onClick={pop} /> : <div className="w-3" />}
                <div className="min-w-0 flex-1 truncate text-[20px] font-semibold transition-opacity" style={{ opacity: scrolled || view.type === 'folder' ? 1 : 0 }}>{title}</div>
                <ToolBtn icon="search" onClick={() => setSearching(true)} label="Search" />
                <div ref={moreRef}><ToolBtn icon="more" onClick={more} label="More options" /></div>
              </>
            )}
          </div>
          <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-28" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 70)}>
            <div className="-mx-3">{body}</div>
          </div>
        </>
      )}

      <AnimatePresence>
        {selecting && (
          <ActionBar key="act" items={[
            { icon: 'move', label: 'Move', onClick: () => move([...selected]) },
            { icon: 'edit_outline', label: 'Rename', disabled: selected.size !== 1, onClick: () => { const f = live.find((x) => x.id === [...selected][0]); if (f) void rename(f).then(() => setSelected(new Set())); } },
            { icon: 'info_outline', label: 'Details', disabled: selected.size !== 1, onClick: () => { const f = live.find((x) => x.id === [...selected][0]); if (f) void details(f); } },
            { icon: 'delete_outline', label: 'Delete', onClick: () => remove([...selected]) },
          ]} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {preview && (
          <motion.div className="absolute inset-0 z-40 flex flex-col bg-black" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ type: 'spring', stiffness: 420, damping: 38 }}>
            <div className="flex h-14 shrink-0 items-center px-1">
              <ToolBtn icon="back" onClick={() => setPreview(null)} />
              <div className="min-w-0 flex-1 truncate text-[16px] font-semibold">{preview.name}</div>
              <ToolBtn icon="info_outline" onClick={() => details(preview)} />
            </div>
            <div className="flex flex-1 items-center justify-center overflow-hidden"><FilePreview file={preview} /></div>
            <div className="flex h-[68px] items-center justify-around">
              <ToolBtn icon="edit_outline" onClick={async () => { await rename(preview); setPreview(null); }} />
              <ToolBtn icon="move" onClick={async () => { await move([preview.id]); setPreview(null); }} />
              <ToolBtn icon="delete_outline" onClick={async () => { await remove([preview.id]); setPreview(null); }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Busy text={busy} />
    </div>
  );
}

function SearchView({ files, onClose, onOpen }: { files: VaultFile[]; onClose: () => void; onOpen: (f: VaultFile) => void }) {
  const [q, setQ] = useState('');
  const res = q.trim() ? files.filter((f) => f.name.toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1 px-1 py-2">
        <ToolBtn icon="back" onClick={onClose} />
        <div className="flex-1 pr-3"><SearchField value={q} onChange={setQ} autoFocus placeholder="Search files" /></div>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-24 pt-2">
        {res.length > 0 && (
          <Group className="mx-3">
            {res.map((f) => <Row key={f.id} icon={<Thumb file={f} className="h-11 w-11" rounded={10} />} title={<span className="block truncate">{f.name}</span>} summary={f.folder} onClick={() => onOpen(f)} />)}
          </Group>
        )}
        {q && res.length === 0 && <div className="pt-20 text-center text-oui-sub">No results found</div>}
      </div>
    </div>
  );
}
