import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { db, uid, type Note, type NoteCategory } from '../lib/db';
import { hashSecret, verifySecret } from '../lib/crypto';
import { dialog } from '../ui/Dialogs';
import { useBack } from '../ui/hooks';
import { Icon } from '../ui/oui/Icon';
import { Empty, Fab, SearchField, ToolBtn, popupMenu } from '../ui/oui/kit';
import { useOS } from '../os/store';
import type { AppProps } from '../os/apps';

const COLORS = ['#f5b83d', '#3e91ff', '#2fc28a', '#ff5d7a', '#a46bff', '#9a9aa0'];
const strip = (html: string) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent ?? ''; };

export default function Notes({ windowId }: AppProps) {
  const toast = useOS((s) => s.showToast);
  const [notes, setNotes] = useState<Note[]>([]);
  const [cats, setCats] = useState<NoteCategory[]>([]);
  const [filter, setFilter] = useState<string>('All');
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [editing, setEditing] = useState<Note | null>(null);
  const [q, setQ] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const moreRef = useRef<HTMLDivElement>(null);

  const reload = useCallback(async () => {
    const d = await db();
    setNotes((await d.getAll('notes')).sort((a, b) => b.updated - a.updated));
    setCats(await d.getAll('categories'));
  }, []);
  useEffect(() => { void reload(); }, [reload]);

  useBack(windowId, () => {
    if (editing) { setEditing(null); void reload(); return true; }
    if (searchOpen) { setSearchOpen(false); setQ(''); return true; }
    if (filter !== 'All') { setFilter('All'); return true; }
    return false;
  });

  const catOf = (name: string) => cats.find((c) => c.name === name);
  const isHidden = (n: Note) => { const c = catOf(n.category); return !!c?.pinHash && !unlocked.has(c.name); };

  const openCategory = async (name: string) => {
    const c = catOf(name);
    if (c?.pinHash && !unlocked.has(name)) {
      const pin = await dialog.prompt(`Unlock "${name}"`, { type: 'password', placeholder: 'Folder PIN' });
      if (!pin) return;
      if (!(await verifySecret(pin, c.pinHash))) { toast('Incorrect PIN'); return; }
      setUnlocked((s) => new Set(s).add(name));
    }
    setFilter(name);
  };

  const visible = notes.filter((n) =>
    (filter === 'All' ? !isHidden(n) : n.category === filter) &&
    (!q || (n.title + ' ' + strip(n.html)).toLowerCase().includes(q.toLowerCase())),
  );

  const create = async () => {
    const category = filter !== 'All' ? filter : 'Personal';
    const n: Note = { id: uid(), title: '', html: '', category, created: Date.now(), updated: Date.now() };
    await (await db()).put('notes', n);
    setEditing(n);
  };

  const manageFolders = async () => {
    const a = await dialog.choose('Folders', ['Create folder', ...cats.map((c) => `${c.name}${c.pinHash ? '  (locked)' : ''}`)]);
    if (!a) return;
    const d = await db();
    if (a === 'Create folder') {
      const name = (await dialog.prompt('Create folder', { placeholder: 'Folder name' }))?.trim();
      if (!name || catOf(name)) return;
      await d.put('categories', { name, color: COLORS[cats.length % COLORS.length] });
      return reload();
    }
    const c = catOf(a.replace('  (locked)', ''))!;
    const act = await dialog.choose(c.name, [c.pinHash ? 'Unlock folder' : 'Lock folder', 'Rename', 'Delete']);
    if (act === 'Lock folder') {
      const p1 = await dialog.prompt('Set folder PIN', { type: 'password', placeholder: 'At least 4 characters' });
      if (!p1 || p1.length < 4) return p1 && toast('Use at least 4 characters');
      const p2 = await dialog.prompt('Confirm PIN', { type: 'password' });
      if (p1 !== p2) return toast("PINs don't match");
      await d.put('categories', { ...c, pinHash: await hashSecret(p1) });
      setUnlocked((s) => { const n = new Set(s); n.delete(c.name); return n; });
      toast(`"${c.name}" is locked`);
    }
    if (act === 'Unlock folder') {
      const p = await dialog.prompt('Enter folder PIN', { type: 'password' });
      if (!p || !(await verifySecret(p, c.pinHash))) return toast('Incorrect PIN');
      await d.put('categories', { name: c.name, color: c.color });
    }
    if (act === 'Rename') {
      const name = (await dialog.prompt('Rename folder', { value: c.name }))?.trim();
      if (!name || name === c.name || catOf(name)) return;
      await d.delete('categories', c.name);
      await d.put('categories', { ...c, name });
      for (const n of notes.filter((x) => x.category === c.name)) await d.put('notes', { ...n, category: name });
    }
    if (act === 'Delete') {
      if (c.pinHash) {
        const p = await dialog.prompt('Enter folder PIN', { type: 'password' });
        if (!p || !(await verifySecret(p, c.pinHash))) return toast('Incorrect PIN');
      }
      if (!(await dialog.confirm(`Delete "${c.name}"?`, 'Notes in this folder move to Personal.', { danger: true, confirmText: 'Delete' }))) return;
      await d.delete('categories', c.name);
      if (!catOf('Personal')) await d.put('categories', { name: 'Personal', color: COLORS[0] });
      for (const n of notes.filter((x) => x.category === c.name)) await d.put('notes', { ...n, category: 'Personal' });
      if (filter === c.name) setFilter('All');
    }
    await reload();
  };

  const more = async () => {
    const a = await popupMenu(moreRef.current, [layout === 'grid' ? 'View as list' : 'View as grid', 'Manage folders']);
    if (a === 'View as list') setLayout('list');
    if (a === 'View as grid') setLayout('grid');
    if (a === 'Manage folders') await manageFolders();
  };

  const title = filter === 'All' ? 'All notes' : filter;
  const fmt = (t: number) => {
    const d = new Date(t);
    return d.toDateString() === new Date().toDateString() ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  };

  return (
    <div className="relative flex h-full flex-col bg-oui-bg">
      <div className="relative z-10 flex h-14 shrink-0 items-center bg-oui-bg px-1">
        {filter !== 'All' ? <ToolBtn icon="back" onClick={() => setFilter('All')} /> : <ToolBtn icon="list" onClick={manageFolders} label="Folders" />}
        <div className="min-w-0 flex-1 truncate text-[20px] font-semibold transition-opacity" style={{ opacity: scrolled ? 1 : 0 }}>{title}</div>
        <ToolBtn icon="search" onClick={() => setSearchOpen((v) => !v)} label="Search" />
        <div ref={moreRef}><ToolBtn icon="more" onClick={more} label="More options" /></div>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto pb-28" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 70)}>
        <div className="px-6 pb-3 pt-6">
          <div className="text-[34px] font-bold leading-tight tracking-[-0.02em]">{title}</div>
          <div className="mt-1 text-[14px] text-oui-sub">{visible.length} note{visible.length === 1 ? '' : 's'}</div>
        </div>
        {searchOpen && <div className="mx-3 mb-3"><SearchField value={q} onChange={setQ} autoFocus placeholder="Search notes" /></div>}
        <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto px-3">
          {['All', ...cats.map((c) => c.name)].map((name) => {
            const c = catOf(name);
            const active = filter === name;
            return (
              <button key={name} onClick={() => (name === 'All' ? setFilter('All') : openCategory(name))}
                className="flex shrink-0 items-center gap-1.5 rounded-full px-4 py-[9px] text-[14px] font-medium transition-colors"
                style={{ background: active ? '#fafaff' : '#17171a', color: active ? '#010102' : '#d8d8dc' }}>
                {c && <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />}
                {name}
                {c?.pinHash && <Icon name={unlocked.has(name) ? 'unlock' : 'lock'} size={13} />}
              </button>
            );
          })}
        </div>
        {visible.length === 0 ? (
          <Empty icon="notes" title="No notes" text="Tap the + button to write a note." />
        ) : layout === 'grid' ? (
          <div className="grid grid-cols-2 gap-2.5 px-3">
            {visible.map((n) => (
              <motion.button layout key={n.id} onClick={() => setEditing(n)} whileTap={{ scale: 0.97 }} className="flex h-[188px] flex-col overflow-hidden rounded-[22px] bg-oui-card p-4 text-left">
                <div className="mb-1.5 truncate text-[16px] font-semibold">{n.title || strip(n.html).slice(0, 30) || 'Untitled'}</div>
                <div className="flex-1 overflow-hidden text-[13.5px] leading-[1.45] text-[#bdbdc2] line-clamp-6">{strip(n.html) || ' '}</div>
                <div className="mt-2 flex items-center gap-1.5 text-[12px] text-oui-dim">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: catOf(n.category)?.color ?? '#999' }} />{fmt(n.updated)}
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="mx-3 overflow-hidden rounded-[26px] bg-oui-card">
            {visible.map((n) => (
              <button key={n.id} onClick={() => setEditing(n)} className="oui-press relative block w-full px-5 py-3.5 text-left">
                <div className="flex items-baseline gap-2"><span className="flex-1 truncate text-[16px] font-medium">{n.title || 'Untitled'}</span><span className="text-[12px] text-oui-dim">{fmt(n.updated)}</span></div>
                <div className="mt-0.5 truncate text-[14px] text-oui-sub">{strip(n.html) || 'No text'}</div>
              </button>
            ))}
          </div>
        )}
      </div>
      <Fab onClick={create} icon="compose" />

      <AnimatePresence>
        {editing && (
          <Editor
            note={editing} cats={cats}
            onClose={() => { setEditing(null); void reload(); }}
            onDelete={async () => {
              if (!(await dialog.confirm('Delete this note?', undefined, { danger: true, confirmText: 'Delete' }))) return;
              await (await db()).delete('notes', editing.id);
              setEditing(null);
              await reload();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Editor({ note, cats, onClose, onDelete }: { note: Note; cats: NoteCategory[]; onClose: () => void; onDelete: () => void }) {
  const [title, setTitle] = useState(note.title);
  const [category, setCategory] = useState(note.category);
  const body = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (body.current) body.current.innerHTML = note.html; }, [note.id, note.html]);

  const save = useCallback(async () => {
    const html = body.current?.innerHTML ?? note.html;
    await (await db()).put('notes', { ...note, title, category, html, updated: Date.now() });
  }, [note, title, category]);

  const schedule = () => { clearTimeout(timer.current); timer.current = setTimeout(() => void save(), 500); };
  useEffect(() => { schedule(); return () => clearTimeout(timer.current); }, [title, category]); // eslint-disable-line react-hooks/exhaustive-deps

  const exec = (cmd: string, arg?: string) => { document.execCommand(cmd, false, arg); body.current?.focus(); schedule(); };
  const close = async () => {
    clearTimeout(timer.current);
    const html = body.current?.innerHTML ?? '';
    if (!title.trim() && !html.replace(/<[^>]*>|&nbsp;/g, '').trim()) await (await db()).delete('notes', note.id);
    else await save();
    onClose();
  };
  const cat = cats.find((c) => c.name === category);

  return (
    <motion.div className="absolute inset-0 z-30 flex flex-col bg-oui-bg" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} transition={{ type: 'spring', stiffness: 420, damping: 38 }}>
      <div className="flex h-14 shrink-0 items-center px-1">
        <ToolBtn icon="back" onClick={close} />
        <div className="flex-1" />
        <ToolBtn icon="undo" onClick={() => exec('undo')} />
        <ToolBtn icon="redo" onClick={() => exec('redo')} />
        <div ref={moreRef}><ToolBtn icon="more" onClick={async () => {
          const a = await popupMenu(moreRef.current, ['Move to folder', { label: 'Delete', danger: true }]);
          if (a === 'Move to folder') { const c = await dialog.choose('Move to folder', cats.map((x) => x.name)); if (c) setCategory(c); }
          if (a === 'Delete') onDelete();
        }} /></div>
      </div>
      <input autoFocus={!note.title && !note.html} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title"
        className="mx-6 bg-transparent py-1.5 text-[24px] font-bold outline-none placeholder:text-[#4a4a4e]" />
      <button className="mx-6 mb-3 mt-1 flex w-fit items-center gap-1.5 text-[13px] text-oui-sub"
        onClick={async () => { const c = await dialog.choose('Move to folder', cats.map((x) => x.name)); if (c) setCategory(c); }}>
        <span className="h-2 w-2 rounded-full" style={{ background: cat?.color }} />{category} · {new Date(note.updated).toLocaleString([], { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}
      </button>
      <div ref={body} contentEditable suppressContentEditableWarning onInput={schedule} data-placeholder="Start writing"
        className="note-editor no-scrollbar flex-1 overflow-y-auto px-6 pb-6 text-[16.5px] leading-[1.6] outline-none" />
      <div className="mx-3 mb-3 flex h-[56px] shrink-0 items-center justify-around rounded-[28px] bg-oui-card" onPointerDown={(e) => e.preventDefault()}>
        <ToolBtn icon="text_bold" onClick={() => exec('bold')} />
        <ToolBtn icon="text_italic" onClick={() => exec('italic')} />
        <ToolBtn icon="text_underline" onClick={() => exec('underline')} />
        <ToolBtn icon="text_style_default" onClick={() => exec('formatBlock', 'H2')} />
        <ToolBtn icon="text_dot" onClick={() => exec('insertUnorderedList')} />
        <ToolBtn icon="text_numbering" onClick={() => exec('insertOrderedList')} />
      </div>
    </motion.div>
  );
}
