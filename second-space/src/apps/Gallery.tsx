import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { allFiles, allFolders, createFolder, kindOf, purgeFiles, restoreFiles, trashFiles, updateFile, type VaultFile } from '../lib/db';
import { importFile } from '../lib/media';
import { pickFiles } from '../lib/native';
import { dayLabel, formatBytes } from '../lib/format';
import { dialog } from '../ui/Dialogs';
import { useBack } from '../ui/hooks';
import { FilePreview, Thumb } from '../ui/Media';
import { Icon } from '../ui/oui/Icon';
import { ActionBar, Busy, Check, Empty, PillButton, TabBar, ToolBtn, popupMenu } from '../ui/oui/kit';
import { useOS } from '../os/store';
import type { AppProps } from '../os/apps';

type Tab = 'pictures' | 'albums';
const FAV = '__favourites__';
const isMedia = (f: VaultFile) => ['image', 'video'].includes(kindOf(f.mime));
const albumName = (path: string) =>
  path === FAV ? 'Favourites' : path.split('/').filter(Boolean).slice(1).join(' / ') || (path === '/Images' ? 'Pictures' : 'Videos');

export default function Gallery({ windowId }: AppProps) {
  const { showToast: toast, notify } = useOS();
  const [tab, setTab] = useState<Tab>('pictures');
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [trash, setTrash] = useState<VaultFile[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [album, setAlbum] = useState<string | null>(null);
  const [showTrash, setShowTrash] = useState(false);
  const [viewer, setViewer] = useState<{ list: VaultFile[]; index: number } | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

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
    if (tab !== 'pictures') { setTab('pictures'); return true; }
    return false;
  });

  const favs = useMemo(() => files.filter((f) => f.fav), [files]);
  const visible = useMemo(() => (album === FAV ? favs : album ? files.filter((f) => f.folder === album) : files), [files, favs, album]);

  const albums = useMemo(() => {
    const map = new Map<string, VaultFile[]>();
    for (const p of folders) map.set(p, []);
    for (const f of files) { if (!map.has(f.folder)) map.set(f.folder, []); map.get(f.folder)!.push(f); }
    const list = [...map.entries()].filter(([p, l]) => l.length > 0 || (p !== '/Images' && p !== '/Videos')).sort((a, b) => b[1].length - a[1].length);
    return favs.length ? [[FAV, favs] as [string, VaultFile[]], ...list] : list;
  }, [files, folders, favs]);

  const counts = (list: VaultFile[]) => {
    const p = list.filter((f) => kindOf(f.mime) === 'image').length;
    const v = list.length - p;
    return [p && `${p} picture${p > 1 ? 's' : ''}`, v && `${v} video${v > 1 ? 's' : ''}`].filter(Boolean).join(', ') || 'No items';
  };

  const doImport = async () => {
    const picked = await pickFiles('image/*,video/*');
    if (!picked.length) return;
    for (let i = 0; i < picked.length; i++) {
      setBusy(`Moving ${i + 1} of ${picked.length} into Second Space`);
      await importFile(picked[i], album && album !== FAV ? album : undefined);
    }
    setBusy(null);
    await reload();
    notify('gallery', `${picked.length} item${picked.length > 1 ? 's' : ''} added`, 'Delete the originals from your phone’s Gallery');
    await dialog.alert(
      `${picked.length} item${picked.length > 1 ? 's' : ''} added to Second Space`,
      'Private copies are now inside Second Space.\n\nDelete the originals from your phone’s Gallery and its Recycle bin, otherwise they are still visible there.',
    );
  };

  const toggleSel = (id: string) => setSelected((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const deleteSel = async (ids: string[]) => {
    if (!(await dialog.confirm(`Move ${ids.length} item${ids.length > 1 ? 's' : ''} to the Recycle bin?`, 'Items in the Recycle bin are deleted after 30 days.', { confirmText: 'Move to Recycle bin', danger: true }))) return false;
    await trashFiles(ids);
    setSelected(new Set());
    await reload();
    return true;
  };

  const moveSel = async (ids: string[]) => {
    const names = albums.map(([p]) => p).filter((p) => p !== FAV);
    const choice = await dialog.choose('Move to album', [...names.map(albumName), 'Create album']);
    if (!choice) return;
    let dest = names[names.map(albumName).indexOf(choice)];
    if (choice === 'Create album') {
      const n = await dialog.prompt('Create album', { placeholder: 'Album name' });
      if (!n?.trim()) return;
      dest = `/Images/${n.trim().replace(/\//g, '-')}`;
      await createFolder(dest);
    }
    for (const id of ids) await updateFile(id, { folder: dest });
    setSelected(new Set());
    await reload();
    toast(`Moved to ${albumName(dest)}`);
  };

  const favSel = async (ids: string[]) => {
    const allFav = ids.every((id) => files.find((f) => f.id === id)?.fav);
    for (const id of ids) await updateFile(id, { fav: !allFav });
    setSelected(new Set());
    await reload();
  };

  const newAlbum = async () => {
    const n = await dialog.prompt('Create album', { placeholder: 'Album name' });
    if (!n?.trim()) return;
    await createFolder(`/Images/${n.trim().replace(/\//g, '-')}`);
    await reload();
  };

  const openMenu = async () => {
    const a = await popupMenu(moreRef.current, album ? ['Add items', 'Select', 'Rename album'] : ['Add items', 'Create album', 'Select', 'Recycle bin']);
    if (a === 'Add items') await doImport();
    if (a === 'Create album') await newAlbum();
    if (a === 'Recycle bin') setShowTrash(true);
    if (a === 'Select' && visible[0]) setSelected(new Set([visible[0].id]));
    if (a === 'Rename album' && album && album !== FAV) {
      const n = await dialog.prompt('Rename album', { value: albumName(album) });
      if (n?.trim()) {
        const dest = `/Images/${n.trim().replace(/\//g, '-')}`;
        await createFolder(dest);
        for (const f of files.filter((x) => x.folder === album)) await updateFile(f.id, { folder: dest });
        setAlbum(dest);
        await reload();
      }
    }
  };

  /* ---------------- Recycle bin ---------------- */
  if (showTrash) {
    return (
      <div className="relative flex h-full flex-col bg-oui-bg">
        <div className="flex h-14 items-center px-1"><ToolBtn icon="back" onClick={() => setShowTrash(false)} /><div className="flex-1 text-[20px] font-semibold">Recycle bin</div></div>
        <div className="no-scrollbar flex-1 overflow-y-auto pb-24">
          <div className="mx-3 mb-3 rounded-[22px] bg-oui-card px-5 py-4 text-[14px] leading-relaxed text-oui-sub">Items in the Recycle bin are deleted permanently after 30 days.</div>
          {trash.length === 0 ? <Empty icon="delete_outline" title="No items" /> : (
            <div className="grid grid-cols-4 gap-[2px]">
              {trash.map((f) => (
                <button key={f.id} className="relative aspect-square" onClick={async () => {
                  const a = await dialog.choose(f.name, ['Restore', 'Delete permanently']);
                  if (a === 'Restore') await restoreFiles([f.id]);
                  if (a === 'Delete permanently') await purgeFiles([f.id]);
                  await reload();
                }}>
                  <Thumb file={f} className="h-full w-full" />
                  <span className="absolute bottom-1 left-1.5 text-[11px] font-semibold [text-shadow:0_1px_3px_#000]">{Math.max(0, 30 - Math.floor((Date.now() - f.deleted!) / 86400000))} days</span>
                </button>
              ))}
            </div>
          )}
        </div>
        {trash.length > 0 && (
          <ActionBar items={[
            { icon: 'revert', label: 'Restore all', onClick: async () => { await restoreFiles(trash.map((f) => f.id)); await reload(); toast('Items restored'); } },
            { icon: 'delete', label: 'Empty', danger: true, onClick: async () => { if (await dialog.confirm('Empty Recycle bin?', `${trash.length} items will be deleted permanently.`, { confirmText: 'Empty', danger: true })) { await purgeFiles(trash.map((f) => f.id)); await reload(); } } },
          ]} />
        )}
      </div>
    );
  }

  const showGrid = !!album || tab === 'pictures';
  const title = album ? albumName(album) : tab === 'pictures' ? 'Pictures' : 'Albums';
  const sub = album || tab === 'pictures' ? counts(visible) : `${albums.length} albums`;

  return (
    <div className="relative flex h-full flex-col bg-oui-bg">
      {/* toolbar */}
      <div className="relative z-10 flex h-14 shrink-0 items-center px-1 bg-oui-bg">
        {selecting ? (
          <>
            <button className="flex items-center gap-3 pl-4 pr-2" onClick={() => setSelected(selected.size === visible.length ? new Set() : new Set(visible.map((f) => f.id)))}>
              <Check on={selected.size === visible.length} />
              <span className="text-[12px] text-oui-sub">All</span>
            </button>
            <div className="flex-1 pl-2 text-[20px] font-semibold">{selected.size} selected</div>
          </>
        ) : (
          <>
            {album ? <ToolBtn icon="back" onClick={() => setAlbum(null)} /> : <div className="w-3" />}
            <div className="flex-1 truncate text-[20px] font-semibold transition-opacity" style={{ opacity: scrolled ? 1 : 0 }}>{title}</div>
            <ToolBtn icon="search" label="Search" onClick={() => toast('Search: open My Files to search by name')} />
            <div ref={moreRef}><ToolBtn icon="more" label="More options" onClick={openMenu} /></div>
          </>
        )}
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto pb-28" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 70)}>
        {!selecting && (
          <div className="px-6 pb-4 pt-6">
            <div className="text-[34px] font-bold leading-tight tracking-[-0.02em]">{title}</div>
            <div className="mt-1 text-[14px] text-oui-sub">{sub}</div>
          </div>
        )}
        {showGrid ? (
          visible.length === 0 ? (
            <Empty icon="image_outline" title={album === FAV ? 'No favourites' : 'No pictures or videos'} text="Add pictures and videos from your phone. They're stored privately inside Second Space."
              action={album !== FAV && <PillButton onClick={doImport}>Add items</PillButton>} />
          ) : (
            <DayGrid list={visible} selected={selected} selecting={selecting}
              onOpen={(i) => setViewer({ list: visible, index: i })} onToggle={toggleSel} />
          )
        ) : (
          <div className="grid grid-cols-3 gap-x-2.5 gap-y-5 px-4">
            {albums.map(([path, list]) => (
              <button key={path} className="oui-tap text-left transition-transform" onClick={() => setAlbum(path)}>
                <div className="relative">
                  {list[0] ? <Thumb file={list[0]} className="aspect-square w-full" rounded={20} /> : <div className="flex aspect-square w-full items-center justify-center rounded-[20px] bg-oui-card text-oui-dim"><Icon name="image_outline" size={30} /></div>}
                  {path === FAV && <span className="absolute bottom-2 left-2 text-[#ff5b7f]"><Icon name="favorite_on" size={20} /></span>}
                </div>
                <div className="mt-2 truncate text-[14px] font-medium">{albumName(path)}</div>
                <div className="text-[13px] text-oui-sub">{list.length}</div>
              </button>
            ))}
            <button className="oui-tap text-left transition-transform" onClick={newAlbum}>
              <div className="flex aspect-square w-full items-center justify-center rounded-[20px] border-[1.5px] border-dashed border-white/20 text-oui-sub"><Icon name="add" size={30} /></div>
              <div className="mt-2 text-[14px] font-medium">Create album</div>
            </button>
          </div>
        )}
      </div>

      {/* One UI 9: selected items collect in a softly blurred tray */}
      <AnimatePresence>
        {selecting && (
          <motion.div key="tray" className="glass-strong absolute inset-x-3 bottom-[76px] z-20 flex gap-1.5 overflow-x-auto rounded-[22px] p-2 no-scrollbar"
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            {[...selected].slice(0, 15).map((id) => {
              const f = files.find((x) => x.id === id);
              return f ? <Thumb key={id} file={f} className="h-11 w-11 shrink-0" rounded={10} /> : null;
            })}
            {selected.size > 15 && <span className="flex h-11 shrink-0 items-center px-2 text-[13px] text-oui-sub">+{selected.size - 15}</span>}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selecting ? (
          <ActionBar key="actions" items={[
            { icon: 'favorite_off', label: 'Favourite', onClick: () => favSel([...selected]) },
            { icon: 'move', label: 'Move', onClick: () => moveSel([...selected]) },
            { icon: 'delete_outline', label: 'Delete', onClick: () => deleteSel([...selected]) },
          ]} />
        ) : !album ? (
          <TabBar key="tabs" tabs={[{ id: 'pictures', label: 'Pictures' }, { id: 'albums', label: 'Albums' }]} value={tab} onChange={(t) => setTab(t as Tab)}
            trailing={<button onClick={openMenu} className="flex flex-1 justify-center py-3 text-[#8a8a8e]"><Icon name="list" size={22} /></button>} />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {viewer && (
          <Viewer
            list={viewer.list} index={viewer.index}
            onClose={() => setViewer(null)}
            onDelete={async (f) => { if (await deleteSel([f.id])) setViewer(null); }}
            onMove={async (f) => { await moveSel([f.id]); setViewer(null); }}
            onFav={async (f) => { await updateFile(f.id, { fav: !f.fav }); await reload(); setViewer((v) => v && { ...v, list: v.list.map((x) => (x.id === f.id ? { ...x, fav: !f.fav } : x)) }); }}
          />
        )}
      </AnimatePresence>
      <Busy text={busy} />
    </div>
  );
}

function DayGrid({ list, selected, selecting, onOpen, onToggle }: { list: VaultFile[]; selected: Set<string>; selecting: boolean; onOpen: (i: number) => void; onToggle: (id: string) => void }) {
  const groups: { label: string; items: { f: VaultFile; i: number }[] }[] = [];
  list.forEach((f, i) => {
    const label = dayLabel(f.created);
    if (!groups.length || groups[groups.length - 1].label !== label) groups.push({ label, items: [] });
    groups[groups.length - 1].items.push({ f, i });
  });
  return (
    <>
      {groups.map((g) => (
        <div key={g.label} className="mb-1">
          <div className="flex items-center gap-3 px-4 pb-2.5 pt-3">
            {selecting && <button onClick={() => g.items.forEach(({ f }) => !selected.has(f.id) && onToggle(f.id))}><Check on={g.items.every(({ f }) => selected.has(f.id))} size={20} /></button>}
            <span className="text-[15px] font-semibold">{g.label}</span>
          </div>
          <div className="grid grid-cols-4 gap-[2px]">
            {g.items.map(({ f, i }) => (
              <Cell key={f.id} file={f} selected={selected.has(f.id)} selecting={selecting}
                onClick={() => (selecting ? onToggle(f.id) : onOpen(i))} onLong={() => onToggle(f.id)} />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function Cell({ file, selected, selecting, onClick, onLong }: { file: VaultFile; selected: boolean; selecting: boolean; onClick: () => void; onLong: () => void }) {
  const t = useRef<ReturnType<typeof setTimeout>>();
  const long = useRef(false);
  return (
    <button
      className="relative aspect-square overflow-hidden"
      onPointerDown={() => { long.current = false; t.current = setTimeout(() => { long.current = true; navigator.vibrate?.(14); onLong(); }, 450); }}
      onPointerUp={() => clearTimeout(t.current)} onPointerLeave={() => clearTimeout(t.current)} onPointerCancel={() => clearTimeout(t.current)}
      onClick={() => { if (!long.current) onClick(); }}
    >
      <motion.div className="h-full w-full" animate={{ scale: selected ? 0.88 : 1, borderRadius: selected ? 14 : 0 }} style={{ overflow: 'hidden' }} transition={{ type: 'spring', stiffness: 500, damping: 32 }}>
        <Thumb file={file} className="h-full w-full" />
      </motion.div>
      {file.fav && !selecting && <span className="absolute left-1.5 top-1.5 text-white [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.6))]"><Icon name="favorite_on" size={14} /></span>}
      {selecting && <span className="absolute left-2 top-2"><Check on={selected} size={20} /></span>}
    </button>
  );
}

function Viewer({ list, index, onClose, onDelete, onMove, onFav }: {
  list: VaultFile[]; index: number; onClose: () => void; onDelete: (f: VaultFile) => void; onMove: (f: VaultFile) => void; onFav: (f: VaultFile) => void;
}) {
  const [i, setI] = useState(index);
  const [zoomed, setZoomed] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [info, setInfo] = useState(false);
  const f = list[i];
  if (!f) return null;

  return (
    <motion.div className="absolute inset-0 z-40 bg-black" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: 'spring', stiffness: 380, damping: 34 }}>
      <motion.div key={f.id} className="absolute inset-0" drag={zoomed ? false : 'x'} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6}
        onDragEnd={(_, inf) => { if (inf.offset.x < -80 && i < list.length - 1) setI(i + 1); else if (inf.offset.x > 80 && i > 0) setI(i - 1); }}
        initial={{ opacity: 0.5 }} animate={{ opacity: 1 }}>
        <FilePreview file={f} onZoomChange={setZoomed} onTap={() => setChrome((c) => !c)} />
      </motion.div>

      <AnimatePresence>
        {chrome && (
          <>
            <motion.div className="absolute inset-x-0 top-0 flex h-14 items-center bg-gradient-to-b from-black/70 to-transparent px-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ToolBtn icon="back" onClick={onClose} />
              <div className="min-w-0 flex-1 leading-tight">
                <div className="truncate text-[15px] font-semibold">{new Date(f.created).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                <div className="text-[12px] text-white/70">{new Date(f.created).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</div>
              </div>
              <ToolBtn icon={info ? 'info' : 'info_outline'} onClick={() => setInfo((v) => !v)} />
            </motion.div>
            <motion.div className="absolute inset-x-0 bottom-0 flex h-[68px] items-center justify-around bg-gradient-to-t from-black/80 to-transparent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ToolBtn icon={f.fav ? 'favorite_on' : 'favorite_off'} color={f.fav ? '#ff5b7f' : undefined} onClick={() => onFav(f)} />
              <ToolBtn icon="move" onClick={() => onMove(f)} />
              <ToolBtn icon="delete_outline" onClick={() => onDelete(f)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {info && (
          <motion.div className="glass-strong absolute inset-x-3 bottom-20 rounded-[26px] p-5" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
            <div className="mb-3 truncate text-[16px] font-semibold">{f.name}</div>
            <div className="space-y-1.5 text-[14px] text-white/80">
              <div className="flex justify-between"><span className="text-oui-sub">Album</span>{albumName(f.folder)}</div>
              <div className="flex justify-between"><span className="text-oui-sub">Size</span>{formatBytes(f.size)}</div>
              {f.width ? <div className="flex justify-between"><span className="text-oui-sub">Resolution</span>{f.width} × {f.height}</div> : null}
              <div className="flex justify-between"><span className="text-oui-sub">Type</span>{f.mime}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
