import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ChevronLeft, ChevronRight, DatabaseBackup, FileText, Folder, FolderPlus, HardDrive, Image as ImageIcon,
  MoreVertical, Music, Search, Trash2, Upload, Video, X,
} from 'lucide-react';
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
import { IconBtn } from '../ui/Scaffold';
import { useOS } from '../os/store';
import type { AppProps } from '../os/apps';

type View =
  | { type: 'home' }
  | { type: 'folder'; path: string }
  | { type: 'category'; kind: 'image' | 'video' | 'audio' | 'document' }
  | { type: 'trash' }
  | { type: 'search'; q: string };

const CATS = [
  { kind: 'image', label: 'Images', icon: ImageIcon, color: '#a46bff' },
  { kind: 'video', label: 'Videos', icon: Video, color: '#ff5d7a' },
  { kind: 'audio', label: 'Audio files', icon: Music, color: '#2fc28a' },
  { kind: 'document', label: 'Documents', icon: FileText, color: '#ffae2b' },
] as const;

const base = (p: string) => p.split('/').filter(Boolean).pop() ?? 'Internal storage';
const parent = (p: string) => p.split('/').slice(0, -1).join('/') || '/';

export default function Files({ windowId }: AppProps) {
  const toast = useOS((s) => s.showToast);
  const [stack, setStack] = useState<View[]>([{ type: 'home' }]);
  const view = stack[stack.length - 1];
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [preview, setPreview] = useState<VaultFile | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);

  const reload = useCallback(async () => {
    setFiles(await allFiles(true));
    setFolders((await allFolders()).map((f) => f.path).sort());
  }, []);
  useEffect(() => { void reload(); }, [reload]);

  const push = (v: View) => setStack((s) => [...s, v]);
  const pop = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));

  useBack(windowId, () => {
    if (preview) { setPreview(null); return true; }
    if (searching) { setSearching(false); return true; }
    if (stack.length > 1) { pop(); return true; }
    return false;
  });

  const live = useMemo(() => files.filter((f) => !f.deleted), [files]);
  const trash = useMemo(() => files.filter((f) => f.deleted), [files]);
  const totalSize = live.reduce((a, f) => a + f.size, 0);

  // ---------- actions ----------
  const importHere = async (folder?: string) => {
    const picked = await pickFiles('*/*');
    if (!picked.length) return;
    for (let i = 0; i < picked.length; i++) {
      setBusy(`Importing ${i + 1} of ${picked.length}…`);
      await importFile(picked[i], folder);
    }
    setBusy(null);
    await reload();
    toast(`${picked.length} file${picked.length > 1 ? 's' : ''} imported · delete the originals from your phone`);
  };

  const newFolder = async (inPath: string) => {
    const name = await dialog.prompt('Create folder', { placeholder: 'Folder name' });
    if (!name?.trim()) return;
    const path = `${inPath === '/' ? '' : inPath}/${name.trim().replace(/\//g, '-')}`;
    if (folders.includes(path)) return dialog.alert('A folder with that name already exists');
    await createFolder(path);
    await reload();
  };

  const fileMenu = async (f: VaultFile) => {
    const a = await dialog.choose(f.name, ['Open', 'Rename', 'Move', 'Details', 'Delete']);
    if (a === 'Open') setPreview(f);
    if (a === 'Rename') {
      const n = await dialog.prompt('Rename', { value: f.name });
      if (n?.trim()) { await updateFile(f.id, { name: n.trim() }); await reload(); }
    }
    if (a === 'Move') {
      const dest = await dialog.choose('Move to', folders.filter((p) => p !== f.folder));
      if (dest) { await updateFile(f.id, { folder: dest }); await reload(); toast(`Moved to ${base(dest)}`); }
    }
    if (a === 'Details') {
      await dialog.alert(f.name, `Location: ${f.folder}\nSize: ${formatBytes(f.size)}\nType: ${f.mime}\nAdded: ${new Date(f.created).toLocaleString()}\nModified: ${new Date(f.modified).toLocaleString()}`);
    }
    if (a === 'Delete' && (await dialog.confirm('Move to Recycle bin?', f.name, { confirmText: 'Delete', danger: true }))) {
      await trashFiles([f.id]); await reload();
    }
  };

  const folderMenu = async (path: string) => {
    if ((ROOT_FOLDERS as readonly string[]).includes(path)) return dialog.alert('System folder', 'Images, Videos, Documents and Audio can’t be renamed or deleted.');
    const a = await dialog.choose(base(path), ['Rename', 'Delete']);
    if (a === 'Rename') {
      const n = await dialog.prompt('Rename folder', { value: base(path) });
      if (n?.trim()) { await renameFolder(path, `${parent(path) === '/' ? '' : parent(path)}/${n.trim().replace(/\//g, '-')}`); await reload(); }
    }
    if (a === 'Delete' && (await dialog.confirm('Delete folder?', 'Files inside go to the Recycle bin.', { confirmText: 'Delete', danger: true }))) {
      await deleteFolder(path); await reload();
    }
  };

  const backupMenu = async () => {
    const a = await dialog.choose('Encrypted backup', ['Export backup', 'Restore from backup']);
    if (a === 'Export backup') {
      const p1 = await dialog.prompt('Backup password', { type: 'password', message: 'The backup is encrypted with AES-256. Without this password it can’t be opened — not even by you.' });
      if (!p1) return;
      const p2 = await dialog.prompt('Confirm password', { type: 'password' });
      if (p1 !== p2) return dialog.alert('Passwords didn’t match');
      try {
        setBusy('Encrypting backup… 0%');
        const where = await exportBackup(p1, (p) => setBusy(`Encrypting backup… ${Math.round(p * 100)}%`));
        setBusy(null);
        await dialog.alert('Backup saved', `${where}\n\nKeep it somewhere safe (PC, cloud). It’s unreadable without your password.`);
      } catch (e) { setBusy(null); await dialog.alert('Backup failed', String((e as Error).message)); }
    }
    if (a === 'Restore from backup') {
      const [file] = await pickFiles('*/*', false);
      if (!file) return;
      const pw = await dialog.prompt('Backup password', { type: 'password' });
      if (!pw) return;
      try {
        setBusy('Restoring… 0%');
        const n = await importBackup(file, pw, (p) => setBusy(`Restoring… ${Math.round(p * 100)}%`));
        setBusy(null);
        await reload();
        await dialog.alert('Restore complete', `${n} files restored. Notes, bookmarks and settings were restored too.`);
      } catch (e) { setBusy(null); await dialog.alert('Restore failed', String((e as Error).message)); }
    }
  };

  // ---------- list rendering ----------
  const FileRow = ({ f }: { f: VaultFile }) => (
    <button className="oneui-row w-full text-left active:bg-white/5" onClick={() => setPreview(f)} onContextMenu={(e) => { e.preventDefault(); void fileMenu(f); }}>
      <Thumb file={f} className="h-11 w-11 shrink-0" rounded={12} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15.5px]">{f.name}</div>
        <div className="text-[12.5px] text-oneui-sub">{formatDate(f.modified)} · {formatBytes(f.size)}</div>
      </div>
      <span role="button" className="-mr-2 p-2" onClick={(e) => { e.stopPropagation(); void fileMenu(f); }}><MoreVertical size={18} className="text-white/60" /></span>
    </button>
  );

  const FolderRow = ({ path }: { path: string }) => {
    const count = live.filter((f) => f.folder === path).length + folders.filter((p) => parent(p) === path).length;
    return (
      <button className="oneui-row w-full text-left active:bg-white/5" onClick={() => push({ type: 'folder', path })}>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffb82e]/15"><Folder size={22} className="text-[#ffb82e]" fill="#ffb82e" /></div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15.5px]">{base(path)}</div>
          <div className="text-[12.5px] text-oneui-sub">{count} item{count === 1 ? '' : 's'}</div>
        </div>
        <span role="button" className="-mr-2 p-2" onClick={(e) => { e.stopPropagation(); void folderMenu(path); }}><MoreVertical size={18} className="text-white/60" /></span>
      </button>
    );
  };

  const Header = ({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) => (
    <>
      <div className="flex h-14 items-center px-2">
        {stack.length > 1 && <IconBtn onClick={pop}><ChevronLeft /></IconBtn>}
        <div className="flex-1" />
        {actions}
      </div>
      <div className="px-5 pb-4">
        <div className="truncate text-[30px] font-light">{title}</div>
        {sub && <div className="truncate text-[13px] text-oneui-sub">{sub}</div>}
      </div>
    </>
  );

  let body: ReactNode;
  if (view.type === 'home') {
    body = (
      <>
        <Header title="My Files" actions={<>
          <IconBtn onClick={() => setSearching(true)} label="Search"><Search size={21} /></IconBtn>
          <IconBtn onClick={backupMenu} label="Backup"><DatabaseBackup size={21} /></IconBtn>
        </>} />
        <div className="px-3">
          <div className="oneui-card mb-3 grid grid-cols-4 gap-y-4 p-5">
            {CATS.map((c) => {
              const n = live.filter((f) => kindOf(f.mime) === c.kind).length;
              return (
                <button key={c.kind} className="press flex flex-col items-center gap-2" onClick={() => push({ type: 'category', kind: c.kind })}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: c.color + '26' }}><c.icon size={22} color={c.color} /></div>
                  <div className="text-center text-[12px] leading-tight">{c.label}<div className="text-oneui-sub">{n}</div></div>
                </button>
              );
            })}
          </div>
          <div className="oneui-card mb-3 overflow-hidden">
            <button className="oneui-row w-full text-left active:bg-white/5" onClick={() => push({ type: 'folder', path: '/' })}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3e91ff]/15"><HardDrive size={22} className="text-[#3e91ff]" /></div>
              <div className="flex-1"><div className="text-[15.5px]">Internal storage</div><div className="text-[12.5px] text-oneui-sub">{formatBytes(totalSize)} used · private to Second Space</div></div>
              <ChevronRight size={18} className="text-white/40" />
            </button>
            <button className="oneui-row w-full text-left active:bg-white/5" onClick={() => push({ type: 'trash' })}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10"><Trash2 size={21} /></div>
              <div className="flex-1"><div className="text-[15.5px]">Recycle bin</div><div className="text-[12.5px] text-oneui-sub">{trash.length} items</div></div>
              <ChevronRight size={18} className="text-white/40" />
            </button>
          </div>
          <div className="px-2 pb-2 pt-3 text-[14px] font-semibold text-white/80">Recent files</div>
          <div className="oneui-card overflow-hidden">
            {[...live].sort((a, b) => b.modified - a.modified).slice(0, 8).map((f) => <FileRow key={f.id} f={f} />)}
            {live.length === 0 && <div className="p-6 text-center text-[14px] text-oneui-sub">No files yet</div>}
          </div>
        </div>
      </>
    );
  } else if (view.type === 'folder') {
    const sub = folders.filter((p) => p !== view.path && parent(p) === view.path);
    const here = live.filter((f) => f.folder === view.path).sort((a, b) => a.name.localeCompare(b.name));
    body = (
      <>
        <Header title={base(view.path)} sub={view.path === '/' ? 'Internal storage' : `Internal storage${view.path.split('/').join(' › ')}`} actions={<>
          <IconBtn onClick={() => newFolder(view.path)} label="New folder"><FolderPlus size={21} /></IconBtn>
          {view.path !== '/' && <IconBtn onClick={() => importHere(view.path)} label="Import"><Upload size={21} /></IconBtn>}
        </>} />
        <div className="oneui-card mx-3 overflow-hidden">
          {sub.map((p) => <FolderRow key={p} path={p} />)}
          {here.map((f) => <FileRow key={f.id} f={f} />)}
          {sub.length + here.length === 0 && <div className="p-10 text-center text-[14px] text-oneui-sub">This folder is empty</div>}
        </div>
      </>
    );
  } else if (view.type === 'category') {
    const c = CATS.find((x) => x.kind === view.kind)!;
    const list = live.filter((f) => kindOf(f.mime) === view.kind).sort((a, b) => b.modified - a.modified);
    body = (
      <>
        <Header title={c.label} sub={`${list.length} files · ${formatBytes(list.reduce((a, f) => a + f.size, 0))}`} actions={
          <IconBtn onClick={() => importHere()} label="Import"><Upload size={21} /></IconBtn>} />
        <div className="oneui-card mx-3 overflow-hidden">
          {list.map((f) => <FileRow key={f.id} f={f} />)}
          {list.length === 0 && <div className="p-10 text-center text-[14px] text-oneui-sub">No {c.label.toLowerCase()}</div>}
        </div>
      </>
    );
  } else if (view.type === 'trash') {
    body = (
      <>
        <Header title="Recycle bin" sub="Items are deleted after 30 days" actions={trash.length > 0 && (
          <button className="press px-3 text-[15px] text-oneui-red" onClick={async () => {
            if (await dialog.confirm('Empty Recycle bin?', undefined, { confirmText: 'Empty', danger: true })) { await purgeFiles(trash.map((f) => f.id)); await reload(); }
          }}>Empty</button>
        )} />
        <div className="oneui-card mx-3 overflow-hidden">
          {trash.map((f) => (
            <button key={f.id} className="oneui-row w-full text-left" onClick={async () => {
              const a = await dialog.choose(f.name, ['Restore', 'Delete permanently']);
              if (a === 'Restore') await restoreFiles([f.id]);
              if (a === 'Delete permanently') await purgeFiles([f.id]);
              await reload();
            }}>
              <Thumb file={f} className="h-11 w-11" rounded={12} />
              <div className="min-w-0 flex-1"><div className="truncate">{f.name}</div><div className="text-[12.5px] text-oneui-sub">{formatBytes(f.size)}</div></div>
            </button>
          ))}
          {trash.length === 0 && <div className="p-10 text-center text-[14px] text-oneui-sub">No items</div>}
        </div>
      </>
    );
  }

  return (
    <div className="relative flex h-full flex-col bg-black">
      {searching ? <SearchView files={live} onClose={() => setSearching(false)} onOpen={setPreview} /> : (
        <div className="no-scrollbar flex-1 overflow-y-auto pb-24">{body}</div>
      )}

      <AnimatePresence>
        {preview && (
          <motion.div className="absolute inset-0 z-40 flex flex-col bg-black" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}>
            <div className="flex h-14 shrink-0 items-center px-2">
              <IconBtn onClick={() => setPreview(null)}><ChevronLeft /></IconBtn>
              <div className="flex-1 truncate text-[15px]">{preview.name}</div>
              <IconBtn onClick={() => { const f = preview; setPreview(null); void fileMenu(f); }}><MoreVertical size={20} /></IconBtn>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-hidden"><FilePreview file={preview} /></div>
          </motion.div>
        )}
      </AnimatePresence>

      {busy && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="rounded-3xl bg-[#1f1f1f] px-7 py-5 text-[15px]">{busy}</div>
        </div>
      )}
    </div>
  );
}

function SearchView({ files, onClose, onOpen }: { files: VaultFile[]; onClose: () => void; onOpen: (f: VaultFile) => void }) {
  const [q, setQ] = useState('');
  const res = q.trim() ? files.filter((f) => f.name.toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-3 py-2">
        <div className="flex flex-1 items-center gap-2 rounded-full bg-[#1d1d1d] px-4 py-2.5">
          <Search size={18} className="text-white/50" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search files" className="flex-1 bg-transparent outline-none" />
        </div>
        <IconBtn onClick={onClose}><X /></IconBtn>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-24">
        <div className="oneui-card overflow-hidden">
          {res.map((f) => (
            <button key={f.id} className="oneui-row w-full text-left" onClick={() => onOpen(f)}>
              <Thumb file={f} className="h-11 w-11" rounded={12} />
              <div className="min-w-0 flex-1"><div className="truncate">{f.name}</div><div className="truncate text-[12.5px] text-oneui-sub">{f.folder}</div></div>
            </button>
          ))}
        </div>
        {q && res.length === 0 && <div className="py-16 text-center text-oneui-sub">No results</div>}
      </div>
    </div>
  );
}
