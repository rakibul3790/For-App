import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Check, ChevronLeft, FolderInput, ImagePlus, Info, MoreVertical, RotateCcw, Trash2, X } from 'lucide-react';
import { allFiles, allFolders, createFolder, kindOf, purgeFiles, restoreFiles, trashFiles, updateFile, type VaultFile } from '../lib/db';
import { importFile } from '../lib/media';
import { pickFiles } from '../lib/native';
import { dayLabel, formatBytes, formatDate } from '../lib/format';
import { dialog } from '../ui/Dialogs';
import { useBack } from '../ui/hooks';
import { FilePreview, Thumb } from '../ui/Media';
import { IconBtn } from '../ui/Scaffold';
import { useOS } from '../os/store';
import type { AppProps } from '../os/apps';

type Tab = 'pictures' | 'albums';
const isMedia = (f: VaultFile) => ['image', 'video'].includes(kindOf(f.mime));
const albumName = (path: string) => path.split('/').filter(Boolean).slice(1).join(' / ') || (path === '/Images' ? 'Pictures' : 'Videos');

export default function Gallery({ windowId }: AppProps) {
  const toast = useOS((s) => s.showToast);
  const [tab, setTab] = useState<Tab>('pictures');
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [trash, setTrash] = useState<VaultFile[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [album, setAlbum] = useState<string | null>(null);
  const [showTrash, setShowTrash] = useState(false);
  const [viewer, setViewer] = useState<{ list: VaultFile[]; index: number } | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);

  const reload = useCallback(async () => {
    const all = await allFiles(true);
    setFiles(all.filter((f) => !f.deleted && isMedia(f)).sort((a, b) => b.created - a.created));
    setTrash(all.filter((f) => f.deleted && isMedia(f)).sort((a, b) => b.deleted! - a.deleted!));
    setFolders((await allFolders()).map((f) => f.path).filter((p) => p.startsWith('/Images') || p.startsWith('/Videos')));
  }, []);
  useEffect(() => { void reload(); }, [reload]);

  const selecting = selected.size > 0;
  useBack(windowId, () => {
    if (viewer) { setViewer(null); return true; }
    if (selecting) { setSelected(new Set()); return true; }
    if (showTrash) { setShowTrash(false); return true; }
    if (album) { setAlbum(null); return true; }
    return false;
  });

  const visible = useMemo(() => (album ? files.filter((f) => f.folder === album) : files), [files, album]);

  const albums = useMemo(() => {
    const map = new Map<string, VaultFile[]>();
    for (const p of folders) map.set(p, []);
    for (const f of files) { if (!map.has(f.folder)) map.set(f.folder, []); map.get(f.folder)!.push(f); }
    return [...map.entries()].filter(([p, l]) => l.length > 0 || (p !== '/Images' && p !== '/Videos')).sort((a, b) => b[1].length - a[1].length);
  }, [files, folders]);

  const doImport = async () => {
    const picked = await pickFiles('image/*,video/*');
    if (!picked.length) return;
    for (let i = 0; i < picked.length; i++) {
      setBusy(`Importing ${i + 1} of ${picked.length}…`);
      await importFile(picked[i], album ?? undefined);
    }
    setBusy(null);
    await reload();
    await dialog.alert(
      `${picked.length} item${picked.length > 1 ? 's' : ''} moved into the vault`,
      'Copies are now stored privately inside Second Space.\n\nRemember to delete the originals from your main phone’s Gallery (and its Recycle bin), otherwise they are still visible there.',
    );
  };

  const toggleSel = (id: string) => setSelected((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const deleteSel = async (ids: string[]) => {
    if (!(await dialog.confirm(`Move ${ids.length} item${ids.length > 1 ? 's' : ''} to the Recycle bin?`, 'Items are kept for 30 days.', { confirmText: 'Move to Recycle bin', danger: true }))) return false;
    await trashFiles(ids);
    setSelected(new Set());
    await reload();
    toast('Moved to Recycle bin');
    return true;
  };

  const moveSel = async (ids: string[]) => {
    const names = albums.map(([p]) => p);
    const choice = await dialog.choose('Move to album', [...names.map(albumName), '+ New album']);
    if (!choice) return;
    let dest = names[names.map(albumName).indexOf(choice)];
    if (choice === '+ New album') {
      const n = await dialog.prompt('New album', { placeholder: 'Album name' });
      if (!n?.trim()) return;
      dest = `/Images/${n.trim().replace(/\//g, '-')}`;
      await createFolder(dest);
    }
    for (const id of ids) await updateFile(id, { folder: dest });
    setSelected(new Set());
    await reload();
    toast(`Moved to ${albumName(dest)}`);
  };

  const newAlbum = async () => {
    const n = await dialog.prompt('Create album', { placeholder: 'Album name' });
    if (!n?.trim()) return;
    await createFolder(`/Images/${n.trim().replace(/\//g, '-')}`);
    await reload();
  };

  // ---------- render helpers ----------
  const Grid = ({ list, onOpen }: { list: VaultFile[]; onOpen: (i: number) => void }) => {
    const groups: { label: string; items: { f: VaultFile; i: number }[] }[] = [];
    list.forEach((f, i) => {
      const label = dayLabel(f.created);
      if (!groups.length || groups[groups.length - 1].label !== label) groups.push({ label, items: [] });
      groups[groups.length - 1].items.push({ f, i });
    });
    return (
      <>
        {groups.map((g) => (
          <div key={g.label}>
            <div className="px-4 pb-2 pt-5 text-[14px] font-semibold text-white/85">{g.label}</div>
            <div className="grid grid-cols-4 gap-[2px]">
              {g.items.map(({ f, i }) => (
                <GridCell key={f.id} file={f} selected={selected.has(f.id)} selecting={selecting}
                  onClick={() => (selecting ? toggleSel(f.id) : onOpen(i))}
                  onLong={() => toggleSel(f.id)} />
              ))}
            </div>
          </div>
        ))}
      </>
    );
  };

  const header = (title: string, sub?: string, leading?: ReactNode, actions?: ReactNode) => (
    <div className="shrink-0">
      <div className="flex h-14 items-center px-2">{leading}<div className="flex-1" />{actions}</div>
      <div className="px-5 pb-2"><div className="text-[30px] font-light">{title}</div>{sub && <div className="text-[13px] text-oneui-sub">{sub}</div>}</div>
    </div>
  );

  // ---------- recycle bin ----------
  if (showTrash) {
    return (
      <div className="flex h-full flex-col bg-black">
        {header('Recycle bin', `${trash.length} items · deleted after 30 days`, <IconBtn onClick={() => setShowTrash(false)}><ChevronLeft /></IconBtn>,
          trash.length > 0 && (
            <button className="press px-4 text-[15px] text-oneui-red" onClick={async () => {
              if (await dialog.confirm('Empty Recycle bin?', 'All items will be permanently deleted.', { confirmText: 'Empty', danger: true })) { await purgeFiles(trash.map((f) => f.id)); await reload(); }
            }}>Empty</button>
          ))}
        <div className="no-scrollbar flex-1 overflow-y-auto pb-24">
          {trash.length === 0 ? <div className="py-32 text-center text-oneui-sub">No items</div> : (
            <div className="grid grid-cols-4 gap-[2px] pt-2">
              {trash.map((f) => (
                <button key={f.id} className="relative aspect-square" onClick={async () => {
                  const a = await dialog.choose(f.name, ['Restore', 'Delete permanently']);
                  if (a === 'Restore') await restoreFiles([f.id]);
                  if (a === 'Delete permanently') await purgeFiles([f.id]);
                  await reload();
                }}>
                  <Thumb file={f} className="h-full w-full" />
                  <span className="absolute left-1 top-1 rounded bg-black/60 px-1 text-[10px]">{Math.max(0, 30 - Math.floor((Date.now() - f.deleted!) / 86400000))}d</span>
                </button>
              ))}
            </div>
          )}
        </div>
        {trash.length > 0 && (
          <div className="absolute inset-x-0 bottom-0 flex justify-center bg-black pb-4 pt-2">
            <button className="press flex items-center gap-2 rounded-full bg-white/10 px-6 py-2.5" onClick={async () => { await restoreFiles(trash.map((f) => f.id)); await reload(); toast('All items restored'); }}>
              <RotateCcw size={17} /> Restore all
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col bg-black">
      {selecting ? (
        <div className="flex h-14 shrink-0 items-center gap-2 px-2">
          <IconBtn onClick={() => setSelected(new Set())}><X /></IconBtn>
          <div className="flex-1 text-[18px] font-medium">{selected.size} selected</div>
          <button className="press px-3 text-[14px] text-oneui-blue" onClick={() => setSelected(new Set(visible.map((f) => f.id)))}>All</button>
        </div>
      ) : album ? (
        header(albumName(album), `${visible.length} items`, <IconBtn onClick={() => setAlbum(null)}><ChevronLeft /></IconBtn>, <IconBtn onClick={doImport} label="Import"><ImagePlus size={22} /></IconBtn>)
      ) : (
        header(tab === 'pictures' ? 'Pictures' : 'Albums', tab === 'pictures' ? `${files.length} items in vault` : `${albums.length} albums`, undefined, (
          <>
            <IconBtn onClick={doImport} label="Import"><ImagePlus size={22} /></IconBtn>
            <IconBtn label="More" onClick={async () => {
              const a = await dialog.choose('Gallery', ['Recycle bin', 'Create album']);
              if (a === 'Recycle bin') setShowTrash(true);
              if (a === 'Create album') await newAlbum();
            }}><MoreVertical size={22} /></IconBtn>
          </>
        ))
      )}

      <div className="no-scrollbar flex-1 overflow-y-auto pb-28">
        {album || tab === 'pictures' ? (
          visible.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-28 text-oneui-sub">
              <ImagePlus size={46} className="opacity-50" />
              <div>No pictures or videos yet</div>
              <button onClick={doImport} className="press rounded-full bg-oneui-blue px-6 py-2.5 font-medium text-white">Import from phone</button>
            </div>
          ) : <Grid list={visible} onOpen={(i) => setViewer({ list: visible, index: i })} />
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-4 pt-3">
            {albums.map(([path, list]) => (
              <button key={path} className="press text-left" onClick={() => setAlbum(path)}>
                {list[0] ? <Thumb file={list[0]} className="aspect-square w-full" rounded={22} /> : <div className="flex aspect-square w-full items-center justify-center rounded-[22px] bg-[#1a1a1a] text-white/30"><ImagePlus /></div>}
                <div className="mt-2 truncate text-[15px] font-medium">{albumName(path)}</div>
                <div className="text-[13px] text-oneui-sub">{list.length}</div>
              </button>
            ))}
            <button className="press text-left" onClick={newAlbum}>
              <div className="flex aspect-square w-full items-center justify-center rounded-[22px] border border-dashed border-white/20 text-white/50">+</div>
              <div className="mt-2 text-[15px]">Create album</div>
            </button>
          </div>
        )}
      </div>

      {/* bottom bar: tabs or selection actions */}
      <div className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-around bg-black/90 backdrop-blur">
        {selecting ? (
          <>
            <BarBtn icon={<FolderInput size={21} />} label="Move" onClick={() => moveSel([...selected])} />
            <BarBtn icon={<Trash2 size={21} />} label="Delete" onClick={() => deleteSel([...selected])} />
          </>
        ) : !album ? (
          (['pictures', 'albums'] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className="press flex flex-col items-center px-6 py-2 text-[14px] font-semibold capitalize" style={{ color: tab === t ? '#fff' : '#777' }}>
              {t}
              <span className="mt-1 h-[3px] w-5 rounded-full" style={{ background: tab === t ? '#fff' : 'transparent' }} />
            </button>
          ))
        ) : null}
      </div>

      <AnimatePresence>
        {viewer && (
          <Viewer
            list={viewer.list}
            index={viewer.index}
            onClose={() => setViewer(null)}
            onDelete={async (f) => { if (await deleteSel([f.id])) setViewer(null); }}
            onMove={async (f) => { await moveSel([f.id]); setViewer(null); }}
          />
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

function GridCell({ file, selected, selecting, onClick, onLong }: { file: VaultFile; selected: boolean; selecting: boolean; onClick: () => void; onLong: () => void }) {
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [long, setLong] = useState(false);
  return (
    <button
      className="relative aspect-square"
      onPointerDown={() => { setLong(false); setTimer(setTimeout(() => { setLong(true); navigator.vibrate?.(15); onLong(); }, 450)); }}
      onPointerUp={() => timer && clearTimeout(timer)}
      onPointerLeave={() => timer && clearTimeout(timer)}
      onPointerCancel={() => timer && clearTimeout(timer)}
      onClick={() => { if (!long) onClick(); }}
    >
      <Thumb file={file} className="h-full w-full" />
      {selecting && (
        <span className="absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white" style={{ background: selected ? '#3e91ff' : 'rgba(0,0,0,.3)' }}>
          {selected && <Check size={12} strokeWidth={3} />}
        </span>
      )}
      {selected && <span className="absolute inset-0 bg-white/20" />}
    </button>
  );
}

function BarBtn({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="press flex flex-col items-center gap-1 px-5 text-[12px]">{icon}{label}</button>
  );
}

function Viewer({ list, index, onClose, onDelete, onMove }: { list: VaultFile[]; index: number; onClose: () => void; onDelete: (f: VaultFile) => void; onMove: (f: VaultFile) => void }) {
  const [i, setI] = useState(index);
  const [zoomed, setZoomed] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [info, setInfo] = useState(false);
  const f = list[i];
  if (!f) return null;

  return (
    <motion.div
      className="absolute inset-0 z-40 bg-black"
      initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
    >
      <motion.div
        key={f.id}
        className="absolute inset-0"
        drag={zoomed ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.6}
        onDragEnd={(_, inf) => {
          if (inf.offset.x < -80 && i < list.length - 1) setI(i + 1);
          else if (inf.offset.x > 80 && i > 0) setI(i - 1);
        }}
        initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}
      >
        <FilePreview file={f} onZoomChange={setZoomed} onTap={() => setChrome((c) => !c)} />
      </motion.div>

      <AnimatePresence>
        {chrome && (
          <>
            <motion.div className="absolute inset-x-0 top-0 flex h-14 items-center bg-gradient-to-b from-black/70 to-transparent px-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <IconBtn onClick={onClose}><ChevronLeft /></IconBtn>
              <div className="flex-1 truncate text-[14px]">{formatDate(f.created)} · {i + 1}/{list.length}</div>
              <IconBtn onClick={() => setInfo((v) => !v)}><Info size={21} /></IconBtn>
            </motion.div>
            <motion.div className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-around bg-gradient-to-t from-black/80 to-transparent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <BarBtn icon={<FolderInput size={21} />} label="Move" onClick={() => onMove(f)} />
              <BarBtn icon={<Trash2 size={21} />} label="Delete" onClick={() => onDelete(f)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {info && (
          <motion.div className="absolute inset-x-3 bottom-20 rounded-[26px] bg-[#1f1f1f]/95 p-5 text-[14px]" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
            <div className="mb-2 text-[16px] font-semibold">{f.name}</div>
            <div className="space-y-1 text-white/75">
              <div>Album: {albumName(f.folder)}</div>
              <div>Size: {formatBytes(f.size)}</div>
              {f.width ? <div>Resolution: {f.width} × {f.height}</div> : null}
              <div>Added: {new Date(f.created).toLocaleString()}</div>
              <div>Type: {f.mime}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
