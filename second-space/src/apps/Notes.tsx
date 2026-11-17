import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Bold, ChevronLeft, Heading, Italic, List, ListOrdered, Lock, MoreVertical, Plus, Search, Tag, Underline, Unlock, Eraser } from 'lucide-react';
import { db, uid, type Note, type NoteCategory } from '../lib/db';
import { hashSecret, verifySecret } from '../lib/crypto';
import { dialog } from '../ui/Dialogs';
import { useBack } from '../ui/hooks';
import { IconBtn } from '../ui/Scaffold';
import { useOS } from '../os/store';
import type { AppProps } from '../os/apps';

const COLORS = ['#f5b83d', '#3e91ff', '#2fc28a', '#ff5d7a', '#a46bff', '#9a9a9a'];
const strip = (html: string) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent ?? ''; };

export default function Notes({ windowId }: AppProps) {
  const toast = useOS((s) => s.showToast);
  const [notes, setNotes] = useState<Note[]>([]);
  const [cats, setCats] = useState<NoteCategory[]>([]);
  const [filter, setFilter] = useState<string>('All');
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set()); // locked categories opened this session
  const [editing, setEditing] = useState<Note | null>(null);
  const [q, setQ] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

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
      const pin = await dialog.prompt(`Unlock “${name}”`, { type: 'password', placeholder: 'Category PIN' });
      if (!pin) return;
      if (!(await verifySecret(pin, c.pinHash))) { toast('Wrong PIN'); return; }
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

  const manageCategories = async () => {
    const a = await dialog.choose('Categories', ['Add category', ...cats.map((c) => `${c.pinHash ? '🔒 ' : ''}${c.name}`)]);
    if (!a) return;
    const d = await db();
    if (a === 'Add category') {
      const name = (await dialog.prompt('New category', { placeholder: 'Name' }))?.trim();
      if (!name || catOf(name)) return;
      await d.put('categories', { name, color: COLORS[cats.length % COLORS.length] });
      return reload();
    }
    const c = catOf(a.replace('🔒 ', ''))!;
    const act = await dialog.choose(c.name, [c.pinHash ? 'Remove lock' : 'Lock with PIN', 'Rename', 'Delete category']);
    if (act === 'Lock with PIN') {
      const p1 = await dialog.prompt('Set category PIN', { type: 'password', placeholder: '4+ digits or letters' });
      if (!p1 || p1.length < 4) return p1 && toast('At least 4 characters');
      const p2 = await dialog.prompt('Confirm PIN', { type: 'password' });
      if (p1 !== p2) return toast('PINs didn’t match');
      await d.put('categories', { ...c, pinHash: await hashSecret(p1) });
      setUnlocked((s) => { const n = new Set(s); n.delete(c.name); return n; });
      toast(`“${c.name}” is now locked`);
    }
    if (act === 'Remove lock') {
      const p = await dialog.prompt('Current PIN', { type: 'password' });
      if (!p || !(await verifySecret(p, c.pinHash))) return toast('Wrong PIN');
      await d.put('categories', { name: c.name, color: c.color });
    }
    if (act === 'Rename') {
      const name = (await dialog.prompt('Rename category', { value: c.name }))?.trim();
      if (!name || name === c.name || catOf(name)) return;
      await d.delete('categories', c.name);
      await d.put('categories', { ...c, name });
      for (const n of notes.filter((x) => x.category === c.name)) await d.put('notes', { ...n, category: name });
    }
    if (act === 'Delete category') {
      if (c.pinHash) {
        const p = await dialog.prompt('Enter category PIN', { type: 'password' });
        if (!p || !(await verifySecret(p, c.pinHash))) return toast('Wrong PIN');
      }
      if (!(await dialog.confirm(`Delete “${c.name}”?`, 'Its notes move to Personal.', { danger: true, confirmText: 'Delete' }))) return;
      await d.delete('categories', c.name);
      if (!catOf('Personal')) await d.put('categories', { name: 'Personal', color: COLORS[0] });
      for (const n of notes.filter((x) => x.category === c.name)) await d.put('notes', { ...n, category: 'Personal' });
      if (filter === c.name) setFilter('All');
    }
    await reload();
  };

  return (
    <div className="relative flex h-full flex-col bg-black">
      <div className="flex h-14 shrink-0 items-center px-2">
        {filter !== 'All' && <IconBtn onClick={() => setFilter('All')}><ChevronLeft /></IconBtn>}
        <div className="flex-1" />
        <IconBtn onClick={() => setSearchOpen((v) => !v)}><Search size={21} /></IconBtn>
        <IconBtn onClick={manageCategories}><Tag size={20} /></IconBtn>
      </div>
      <div className="px-5 pb-3">
        <div className="text-[30px] font-light">{filter === 'All' ? 'All notes' : filter}</div>
        <div className="text-[13px] text-oneui-sub">{visible.length} notes</div>
      </div>
      {searchOpen && (
        <div className="mx-4 mb-3 flex items-center gap-2 rounded-full bg-[#1d1d1d] px-4 py-2.5">
          <Search size={17} className="text-white/50" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes" className="flex-1 bg-transparent outline-none" />
        </div>
      )}
      <div className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto px-4 pb-3">
        {['All', ...cats.map((c) => c.name)].map((name) => {
          const c = catOf(name);
          const active = filter === name;
          return (
            <button key={name} onClick={() => (name === 'All' ? setFilter('All') : openCategory(name))}
              className="press flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[14px]"
              style={{ background: active ? '#fafafa' : '#1d1d1d', color: active ? '#000' : '#ddd' }}>
              {c && <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />}
              {name}
              {c?.pinHash && (unlocked.has(name) ? <Unlock size={12} /> : <Lock size={12} />)}
            </button>
          );
        })}
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-28">
        <div className="grid grid-cols-2 gap-3">
          {visible.map((n) => (
            <button key={n.id} onClick={() => setEditing(n)} className="press flex h-44 flex-col overflow-hidden rounded-[22px] bg-[#1a1a1a] p-4 text-left">
              <div className="truncate text-[15.5px] font-semibold">{n.title || 'Untitled'}</div>
              <div className="mt-1.5 flex-1 overflow-hidden text-[13px] leading-snug text-white/65 line-clamp-5">{strip(n.html) || 'No text'}</div>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-white/40">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: catOf(n.category)?.color ?? '#999' }} />
                {new Date(n.updated).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
              </div>
            </button>
          ))}
        </div>
        {visible.length === 0 && <div className="py-24 text-center text-oneui-sub">No notes</div>}
      </div>
      <button onClick={create} className="press absolute bottom-6 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#ff8a3c] shadow-xl shadow-black/50">
        <Plus size={28} />
      </button>

      <AnimatePresence>
        {editing && (
          <Editor
            note={editing}
            cats={cats}
            onClose={() => { setEditing(null); void reload(); }}
            onDelete={async () => {
              if (!(await dialog.confirm('Delete note?', undefined, { danger: true, confirmText: 'Delete' }))) return;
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

  useEffect(() => { if (body.current) body.current.innerHTML = note.html; }, [note.id, note.html]);

  const save = useCallback(async (patch: Partial<Note> = {}) => {
    const html = body.current?.innerHTML ?? note.html;
    await (await db()).put('notes', { ...note, title, category, html, updated: Date.now(), ...patch });
  }, [note, title, category]);

  const schedule = () => { clearTimeout(timer.current); timer.current = setTimeout(() => void save(), 500); };
  useEffect(() => { schedule(); return () => clearTimeout(timer.current); }, [title, category]); // eslint-disable-line react-hooks/exhaustive-deps

  const exec = (cmd: string, arg?: string) => { document.execCommand(cmd, false, arg); body.current?.focus(); schedule(); };
  const close = async () => {
    clearTimeout(timer.current);
    const html = body.current?.innerHTML ?? '';
    if (!title.trim() && !html.replace(/<[^>]*>|&nbsp;/g, '').trim()) await (await db()).delete('notes', note.id); // drop empty notes
    else await save();
    onClose();
  };

  return (
    <motion.div className="absolute inset-0 z-30 flex flex-col bg-black" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ type: 'spring', stiffness: 400, damping: 36 }}>
      <div className="flex h-14 shrink-0 items-center px-2">
        <IconBtn onClick={close}><ChevronLeft /></IconBtn>
        <div className="flex-1" />
        <button
          className="press flex items-center gap-1.5 rounded-full bg-[#1d1d1d] px-3 py-1.5 text-[13px]"
          onClick={async () => { const c = await dialog.choose('Category', cats.map((x) => x.name)); if (c) setCategory(c); }}
        >
          <span className="h-2 w-2 rounded-full" style={{ background: cats.find((c) => c.name === category)?.color }} />{category}
        </button>
        <IconBtn onClick={async () => { const a = await dialog.choose('Note', ['Delete note']); if (a) onDelete(); }}><MoreVertical size={20} /></IconBtn>
      </div>
      <input autoFocus={!note.title && !note.html} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="mx-5 bg-transparent py-2 text-[24px] font-semibold outline-none placeholder:text-white/30" />
      <div className="mx-5 mb-2 text-[12px] text-white/40">{new Date(note.updated).toLocaleString()}</div>
      <div
        ref={body}
        contentEditable
        suppressContentEditableWarning
        onInput={schedule}
        data-placeholder="Start writing…"
        className="note-editor no-scrollbar flex-1 overflow-y-auto px-5 pb-6 text-[16px] leading-relaxed outline-none"
      />
      <div className="flex h-14 shrink-0 items-center justify-around border-t border-white/10 bg-[#0d0d0d]" onPointerDown={(e) => e.preventDefault() /* keep the caret */}>
        <IconBtn onClick={() => exec('bold')}><Bold size={20} /></IconBtn>
        <IconBtn onClick={() => exec('italic')}><Italic size={20} /></IconBtn>
        <IconBtn onClick={() => exec('underline')}><Underline size={20} /></IconBtn>
        <IconBtn onClick={() => exec('formatBlock', 'H2')}><Heading size={20} /></IconBtn>
        <IconBtn onClick={() => exec('insertUnorderedList')}><List size={20} /></IconBtn>
        <IconBtn onClick={() => exec('insertOrderedList')}><ListOrdered size={20} /></IconBtn>
        <IconBtn onClick={() => exec('removeFormat')}><Eraser size={19} /></IconBtn>
      </div>
    </motion.div>
  );
}
