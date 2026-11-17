import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '../ui/oui/Icon';
import { ToolBtn } from '../ui/oui/kit';
import { db, uid, type Bookmark as BM, type HistoryItem } from '../lib/db';
import { isNative, PrivateBrowser } from '../lib/native';
import { dialog } from '../ui/Dialogs';
import { useBack, useIsForeground } from '../ui/hooks';

type GlyphProps = { size?: number; className?: string; fill?: string };
const mk = (name: string, filled?: string) => ({ size = 22, className, fill }: GlyphProps) => (
  <span className={className}><Icon name={fill && fill !== 'none' && filled ? filled : name} size={size} /></span>
);
const Bookmark = mk('bookmark_outline'); const BookmarkPlus = mk('bookmark'); const ChevronLeft = mk('keyboard_arrow_left');
const ChevronRight = mk('keyboard_arrow_right'); const Eraser = mk('clear'); const History = mk('recent_outline'); const Home = mk('home_outline');
const Lock = mk('lock'); const Plus = mk('add'); const RotateCw = mk('refresh'); const Search = mk('search'); const Star = mk('star_outline', 'star');
const Trash2 = mk('delete_outline'); const X = mk('close');
function IconBtn({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return <button onClick={onClick} className="oui-press flex h-12 w-12 items-center justify-center rounded-full">{children}</button>;
}
void ToolBtn;
import { useOS } from '../os/store';
import type { AppProps } from '../os/apps';

interface Tab { id: string; url: string; title: string; progress: number; canGoBack: boolean }
type Sheet = null | 'tabs' | 'bookmarks' | 'history';

const SEARCH = 'https://duckduckgo.com/?q=';
const newTab = (): Tab => ({ id: uid(), url: '', title: 'New tab', progress: 100, canGoBack: false });

function toUrl(input: string) {
  const s = input.trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[\w-]+(\.[\w-]+)+(:\d+)?(\/.*)?$/.test(s)) return `https://${s}`;
  return SEARCH + encodeURIComponent(s);
}
const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };

/**
 * Samsung Internet-style private browser.
 * On the phone each tab is a real native Android WebView (PrivateBrowserPlugin) laid exactly over the
 * content area — so sites that refuse iframes (Google, Facebook, …) still work. Cookies/storage stay in this
 * app's private data dir; "Clear session" wipes them. In a desktop browser it falls back to an iframe.
 */
export default function Browser({ windowId }: AppProps) {
  const toast = useOS((s) => s.showToast);
  const online = useOS((s) => s.internalWifi);
  const fg = useIsForeground(windowId);
  const [tabs, setTabs] = useState<Tab[]>([newTab()]);
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState('');
  const [bookmarks, setBookmarks] = useState<BM[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const opened = useRef(new Set<string>());
  const tab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const loadLists = useCallback(async () => {
    const d = await db();
    setBookmarks((await d.getAll('bookmarks')).sort((a, b) => a.created - b.created));
    setHistory((await d.getAll('history')).sort((a, b) => b.time - a.time).slice(0, 300));
  }, []);
  useEffect(() => { void loadLists(); }, [loadLists]);

  // Native page events → tab state + private history
  useEffect(() => {
    if (!isNative) return;
    const h = PrivateBrowser.addListener('pageChange', async (e) => {
      setTabs((ts) => ts.map((t) => (t.id === e.tabId ? { ...t, url: e.url, title: e.title || host(e.url), progress: e.progress, canGoBack: e.canGoBack } : t)));
      if (e.progress >= 100 && e.url.startsWith('http')) {
        const d = await db();
        const last = (await d.getAllFromIndex('history', 'time')).pop();
        if (last?.url !== e.url) await d.put('history', { id: uid(), url: e.url, title: e.title || host(e.url), time: Date.now() });
      }
    });
    return () => { void h.then((x) => x.remove()); };
  }, []);

  // Place / hide the native WebView over our content box
  const showNative = !!tab.url && fg && !sheet && !editing && isNative;
  useEffect(() => {
    if (!isNative) return;
    if (!showNative) { void PrivateBrowser.hideAll(); return; }
    const place = () => {
      const r = contentRef.current?.getBoundingClientRect();
      if (r) void PrivateBrowser.show({ tabId: tab.id, x: r.left, y: r.top, width: r.width, height: r.height });
    };
    const t = setTimeout(place, 380); // after the window's open animation settles at scale 1
    const ro = new ResizeObserver(place);
    if (contentRef.current) ro.observe(contentRef.current);
    return () => { clearTimeout(t); ro.disconnect(); };
  }, [showNative, tab.id]);

  useEffect(() => () => { if (isNative) void PrivateBrowser.hideAll(); }, []);

  const go = async (raw: string) => {
    const url = toUrl(raw);
    setEditing(false);
    if (!url) return;
    if (!online) { toast('Offline — turn on Wi-Fi in the Quick panel'); return; }
    setTabs((ts) => ts.map((t) => (t.id === tab.id ? { ...t, url, title: host(url), progress: 10 } : t)));
    if (isNative) {
      if (opened.current.has(tab.id)) await PrivateBrowser.navigate({ tabId: tab.id, url });
      else { opened.current.add(tab.id); await PrivateBrowser.open({ tabId: tab.id, url }); }
    } else {
      const d = await db();
      await d.put('history', { id: uid(), url, title: host(url), time: Date.now() });
    }
  };

  const goHomePage = () => setTabs((ts) => ts.map((t) => (t.id === tab.id ? { ...t, url: '', title: 'New tab' } : t)));

  const back = async () => {
    if (isNative && tab.url) {
      const { handled } = await PrivateBrowser.goBack({ tabId: tab.id });
      if (handled) return true;
    }
    if (tab.url) { goHomePage(); return true; }
    return false;
  };

  useBack(windowId, () => {
    if (sheet) { setSheet(null); return true; }
    if (editing) { setEditing(false); return true; }
    if (tab.url) { void back(); return true; }
    return false;
  });

  const closeTab = async (id: string) => {
    if (isNative) await PrivateBrowser.closeTab({ tabId: id });
    opened.current.delete(id);
    setTabs((ts) => {
      const rest = ts.filter((t) => t.id !== id);
      if (!rest.length) { const n = newTab(); setActiveId(n.id); return [n]; }
      if (id === activeId) setActiveId(rest[rest.length - 1].id);
      return rest;
    });
  };

  const addTab = () => { const n = newTab(); setTabs((ts) => [...ts, n]); setActiveId(n.id); setSheet(null); };

  const toggleBookmark = async () => {
    if (!tab.url) return;
    const d = await db();
    const ex = bookmarks.find((b) => b.url === tab.url);
    if (ex) { await d.delete('bookmarks', ex.id); toast('Bookmark removed'); }
    else { await d.put('bookmarks', { id: uid(), url: tab.url, title: tab.title, created: Date.now() }); toast('Bookmarked'); }
    await loadLists();
  };

  const clearSession = async () => {
    if (!(await dialog.confirm('Clear session?', 'Closes all tabs and deletes cookies, logins, cache and history of this browser.', { confirmText: 'Clear', danger: true }))) return;
    if (isNative) {
      for (const t of tabs) await PrivateBrowser.closeTab({ tabId: t.id });
      await PrivateBrowser.clearSession();
    }
    opened.current.clear();
    await (await db()).clear('history');
    const n = newTab();
    setTabs([n]); setActiveId(n.id); setSheet(null);
    await loadLists();
    toast('Browsing data cleared');
  };

  const isBookmarked = bookmarks.some((b) => b.url === tab.url);
  const secure = tab.url.startsWith('https://');

  return (
    <div className="relative flex h-full flex-col bg-oui-bg">
      {/* address bar */}
      <div className="flex h-[58px] shrink-0 items-center gap-1.5 px-2.5">
        <div className="flex h-11 flex-1 items-center gap-2 rounded-full bg-oui-card px-4" onClick={() => { setInput(tab.url); setEditing(true); }}>
          {tab.url ? (secure ? <Lock size={15} className="text-white/60" /> : <span className="text-[11px] text-oui-red">Not secure</span>) : <Search size={16} className="text-white/50" />}
          {editing ? (
            <input
              autoFocus value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && go(input)} onFocus={(e) => e.currentTarget.select()}
              placeholder="Search or type URL" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none" inputMode="url"
            />
          ) : (
            <span className="min-w-0 flex-1 truncate text-[15px] text-white/85">{tab.url ? host(tab.url) : 'Search or type URL'}</span>
          )}
          {editing && input && <button onClick={(e) => { e.stopPropagation(); setInput(''); }}><X size={17} /></button>}
          {!editing && tab.url && <button onClick={(e) => { e.stopPropagation(); void toggleBookmark(); }}><Star size={18} className={isBookmarked ? 'text-[#ffc83d]' : 'text-white/60'} fill={isBookmarked ? '#ffc83d' : 'none'} /></button>}
        </div>
        {!editing && tab.url && <IconBtn onClick={() => (isNative ? PrivateBrowser.reload({ tabId: tab.id }) : go(tab.url))}><RotateCw size={19} /></IconBtn>}
      </div>
      {tab.progress < 100 && tab.url && <div className="h-[2px] bg-oui-blue transition-all" style={{ width: `${tab.progress}%` }} />}

      {/* content */}
      <div ref={contentRef} className="relative flex-1 overflow-hidden bg-white">
        {!tab.url ? (
          <StartPage bookmarks={bookmarks} onGo={go} onRemove={async (b) => { await (await db()).delete('bookmarks', b.id); await loadLists(); }} />
        ) : !isNative ? (
          <iframe key={tab.id + tab.url} src={tab.url} className="h-full w-full border-0" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerPolicy="no-referrer" title="page" />
        ) : (
          <div className="flex h-full items-center justify-center bg-oui-bg text-[13px] text-white/30">{tab.title}</div>
        )}
      </div>

      {/* bottom toolbar */}
      <div className="flex h-14 shrink-0 items-center justify-around bg-oui-bg">
        <IconBtn onClick={() => void back()}><ChevronLeft size={24} className={tab.url ? '' : 'opacity-30'} /></IconBtn>
        <IconBtn onClick={() => isNative && PrivateBrowser.goForward({ tabId: tab.id })}><ChevronRight size={24} className={isNative && tab.url ? '' : 'opacity-30'} /></IconBtn>
        <IconBtn onClick={goHomePage}><Home size={21} /></IconBtn>
        <IconBtn onClick={() => setSheet('bookmarks')}><Bookmark size={21} /></IconBtn>
        <button onClick={() => setSheet('tabs')} className="oui-tap flex h-11 w-11 items-center justify-center">
          <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] border-2 border-white text-[11px] font-bold">{tabs.length}</span>
        </button>
        <IconBtn onClick={() => setSheet('history')}><History size={21} /></IconBtn>
      </div>

      <AnimatePresence>
        {sheet && (
          <motion.div className="absolute inset-0 z-30 flex flex-col bg-oui-bg" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ type: 'spring', stiffness: 400, damping: 36 }}>
            <div className="flex h-14 items-center px-2">
              <IconBtn onClick={() => setSheet(null)}><X /></IconBtn>
              <div className="flex-1 text-[18px] font-semibold capitalize">{sheet === 'tabs' ? `${tabs.length} tabs` : sheet}</div>
              {sheet === 'tabs' && <IconBtn onClick={addTab}><Plus /></IconBtn>}
              {sheet === 'bookmarks' && tab.url && <IconBtn onClick={toggleBookmark}><BookmarkPlus size={21} /></IconBtn>}
              {sheet === 'history' && history.length > 0 && <IconBtn onClick={async () => { await (await db()).clear('history'); await loadLists(); }}><Trash2 size={20} /></IconBtn>}
            </div>
            <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-6">
              {sheet === 'tabs' && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {tabs.map((t) => (
                    <button key={t.id} onClick={() => { setActiveId(t.id); setSheet(null); }} className="oui-tap relative h-44 overflow-hidden rounded-[22px] bg-oui-card p-3 text-left" style={{ outline: t.id === activeId ? '2px solid #3e91ff' : 'none' }}>
                      <div className="pr-6 text-[13px] font-medium leading-snug line-clamp-3">{t.title}</div>
                      <div className="mt-1 truncate text-[11px] text-white/45">{t.url ? host(t.url) : 'Start page'}</div>
                      <span role="button" className="absolute right-2 top-2 rounded-full bg-black/40 p-1" onClick={(e) => { e.stopPropagation(); void closeTab(t.id); }}><X size={14} /></span>
                    </button>
                  ))}
                </div>
              )}
              {sheet === 'bookmarks' && (
                <div className="rounded-[26px] bg-oui-card overflow-hidden">
                  {bookmarks.map((b) => (
                    <button key={b.id} className="oui-press flex items-center gap-4 px-5 py-3.5 w-full text-left" onClick={() => { setSheet(null); void go(b.url); }}>
                      <Favicon url={b.url} />
                      <div className="min-w-0 flex-1"><div className="truncate">{b.title}</div><div className="truncate text-[12px] text-oui-sub">{host(b.url)}</div></div>
                      <span role="button" className="p-1" onClick={async (e) => { e.stopPropagation(); await (await db()).delete('bookmarks', b.id); await loadLists(); }}><X size={16} className="text-white/50" /></span>
                    </button>
                  ))}
                  {bookmarks.length === 0 && <div className="p-8 text-center text-oui-sub">No bookmarks yet — tap ★ in the address bar</div>}
                </div>
              )}
              {sheet === 'history' && (
                <div className="rounded-[26px] bg-oui-card overflow-hidden">
                  {history.map((h) => (
                    <button key={h.id} className="oui-press flex items-center gap-4 px-5 py-3.5 w-full text-left" onClick={() => { setSheet(null); void go(h.url); }}>
                      <Favicon url={h.url} />
                      <div className="min-w-0 flex-1"><div className="truncate">{h.title}</div><div className="truncate text-[12px] text-oui-sub">{new Date(h.time).toLocaleString()} · {host(h.url)}</div></div>
                    </button>
                  ))}
                  {history.length === 0 && <div className="p-8 text-center text-oui-sub">History is empty</div>}
                </div>
              )}
              <button onClick={clearSession} className="oui-tap mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-oui-card py-3.5 font-semibold text-oui-red">
                <Eraser size={18} /> Clear session
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Favicon({ url }: { url: string }) {
  const h = host(url);
  const hue = [...h].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[16px] font-bold uppercase" style={{ background: `hsl(${hue} 55% 35%)` }}>{h[0]}</div>;
}

function StartPage({ bookmarks, onGo, onRemove }: { bookmarks: BM[]; onGo: (u: string) => void; onRemove: (b: BM) => void }) {
  const [q, setQ] = useState('');
  return (
    <div className="no-scrollbar h-full overflow-y-auto bg-oui-bg px-5 pt-14 text-white">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#2a2550] text-[#a693ff]"><Icon name="privacy" size={30} /></div>
      <div className="text-center text-[26px] font-bold tracking-tight">Secret mode</div>
      <div className="mt-1 text-center text-[13px] text-white/50">History, cookies and logins stay inside Second Space</div>
      <div className="mt-8 flex items-center gap-2 rounded-full bg-oui-card px-5 py-3.5">
        <Search size={18} className="text-white/50" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && onGo(q)} placeholder="Search DuckDuckGo or type URL" className="flex-1 bg-transparent outline-none" />
      </div>
      <div className="mt-10 grid grid-cols-4 gap-y-6">
        {bookmarks.slice(0, 16).map((b) => (
          <button key={b.id} onClick={() => onGo(b.url)} onContextMenu={(e) => { e.preventDefault(); onRemove(b); }} className="oui-tap flex flex-col items-center gap-2">
            <Favicon url={b.url} />
            <span className="w-[70px] truncate text-center text-[12px] text-white/80">{b.title}</span>
          </button>
        ))}
      </div>
      {bookmarks.length === 0 && <div className="mt-6 text-center text-[13px] text-white/40">Bookmarks you save appear here as shortcuts</div>}
    </div>
  );
}
