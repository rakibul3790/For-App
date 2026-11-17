import { create } from 'zustand';
import { kvGet, kvSet } from '../lib/db';
import { PrivateBrowser, Stealth, isNative } from '../lib/native';

export type AppId = 'gallery' | 'files' | 'browser' | 'notes' | 'settings';
export type Overlay = 'none' | 'drawer' | 'quick' | 'notifications' | 'recents';
export interface OSNotification { id: string; appId: AppId; title: string; text: string; time: number }
export type Rect = { x: number; y: number; w: number; h: number };

export interface OSWindow {
  id: string;
  appId: AppId;
  origin: Rect | null; // icon rect the window grows from / shrinks back into
  minimized: boolean;
  lastActive: number;
  launchArgs?: Record<string, unknown>;
}

export interface Settings {
  homeWallpaper: string; // preset id or data: URL
  lockWallpaper: string;
  navMode: 'gestures' | 'buttons';
  biometric: boolean;
  weather: { name: string; lat: number; lon: number };
  clock24h: boolean;
  homeLayout: AppId[]; // apps on the home grid (above the dock)
}

const DEFAULT_SETTINGS: Settings = {
  homeWallpaper: 'flow',
  lockWallpaper: 'flow',
  navMode: 'gestures',
  biometric: true,
  weather: { name: 'Bhurungamari', lat: 26.12, lon: 89.68 },
  clock24h: false,
  homeLayout: ['notes'],
};

interface OSState {
  ready: boolean;
  locked: boolean;
  pinHash: string | null;
  settings: Settings;
  windows: OSWindow[];
  activeId: string | null;
  overlay: Overlay;
  brightness: number; // 0..1 (also drives the in-app dim overlay)
  internalWifi: boolean;
  internalBluetooth: boolean;
  dnd: boolean;
  eyeComfort: boolean;
  extraDim: boolean;
  soundMode: 'sound' | 'vibrate' | 'mute';
  toast: string | null;
  notifications: OSNotification[];

  boot(): Promise<void>;
  unlock(): void;
  lock(): void;
  setPinHash(h: string): Promise<void>;
  updateSettings(p: Partial<Settings>): Promise<void>;

  openApp(appId: AppId, origin?: Rect | null, launchArgs?: Record<string, unknown>): void;
  focusWindow(id: string): void;
  minimizeActive(): void;
  goHome(): void;
  closeWindow(id: string): void;
  closeAll(): void;
  switchAdjacent(dir: 1 | -1): void;
  back(): void;

  setOverlay(o: Overlay): void;
  setBrightness(v: number): void;
  toggle(k: 'internalWifi' | 'internalBluetooth' | 'dnd' | 'eyeComfort' | 'extraDim'): void;
  setSoundMode(m: 'sound' | 'vibrate' | 'mute'): void;
  showToast(msg: string): void;
  notify(appId: AppId, title: string, text: string): void;
  dismissNotification(id?: string): void;
  panic(): Promise<void>;
}

// ---- Back handling: each app window can register a handler; returns true if it consumed Back.
const backHandlers = new Map<string, Array<() => boolean>>();
export function registerBack(windowId: string, fn: () => boolean) {
  const arr = backHandlers.get(windowId) ?? [];
  arr.push(fn);
  backHandlers.set(windowId, arr);
  return () => {
    const a = backHandlers.get(windowId) ?? [];
    backHandlers.set(windowId, a.filter((f) => f !== fn));
  };
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useOS = create<OSState>((set, get) => ({
  ready: false,
  locked: true,
  pinHash: null,
  settings: DEFAULT_SETTINGS,
  windows: [],
  activeId: null,
  overlay: 'none',
  brightness: 1,
  internalWifi: true,
  internalBluetooth: false,
  dnd: false,
  eyeComfort: false,
  extraDim: false,
  soundMode: 'sound',
  toast: null,
  notifications: [],

  async boot() {
    const settings = { ...DEFAULT_SETTINGS, ...(await kvGet<Partial<Settings>>('settings', {})) };
    const pinHash = await kvGet<string | null>('pinHash', null);
    set({ settings, pinHash, ready: true, locked: true });
  },
  unlock() { set({ locked: false }); },
  lock() {
    if (isNative) void PrivateBrowser.hideAll();
    set({ locked: true, windows: [], activeId: null, overlay: 'none' });
  },
  async setPinHash(h) { await kvSet('pinHash', h); set({ pinHash: h }); },
  async updateSettings(p) {
    const settings = { ...get().settings, ...p };
    set({ settings });
    await kvSet('settings', settings);
  },

  openApp(appId, origin = null, launchArgs) {
    const existing = get().windows.find((w) => w.appId === appId);
    if (existing) {
      set((s) => ({
        windows: s.windows.map((w) => (w.id === existing.id ? { ...w, minimized: false, lastActive: Date.now(), origin: origin ?? w.origin, launchArgs: launchArgs ?? w.launchArgs } : w)),
        activeId: existing.id,
        overlay: 'none',
      }));
      return;
    }
    const win: OSWindow = { id: `${appId}-${Date.now()}`, appId, origin, minimized: false, lastActive: Date.now(), launchArgs };
    set((s) => ({ windows: [...s.windows, win], activeId: win.id, overlay: 'none' }));
  },
  focusWindow(id) {
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, minimized: false, lastActive: Date.now() } : w)),
      activeId: id,
      overlay: 'none',
    }));
  },
  minimizeActive() {
    const { activeId } = get();
    if (!activeId) return;
    set((s) => ({ windows: s.windows.map((w) => (w.id === activeId ? { ...w, minimized: true } : w)), activeId: null }));
  },
  goHome() {
    get().minimizeActive();
    set({ overlay: 'none' });
  },
  closeWindow(id) {
    backHandlers.delete(id);
    set((s) => ({ windows: s.windows.filter((w) => w.id !== id), activeId: s.activeId === id ? null : s.activeId }));
  },
  closeAll() {
    backHandlers.clear();
    set({ windows: [], activeId: null, overlay: 'none' });
  },
  switchAdjacent(dir) {
    const list = [...get().windows].sort((a, b) => a.lastActive - b.lastActive);
    if (list.length < 2) return;
    const idx = list.findIndex((w) => w.id === get().activeId);
    const next = list[(idx + dir + list.length) % list.length];
    get().focusWindow(next.id);
  },
  back() {
    const { overlay, activeId } = get();
    if (overlay !== 'none') { set({ overlay: 'none' }); return; }
    if (!activeId) return;
    const handlers = backHandlers.get(activeId) ?? [];
    for (let i = handlers.length - 1; i >= 0; i--) if (handlers[i]()) return;
    get().minimizeActive();
  },

  setOverlay(o) { set({ overlay: o }); },
  setBrightness(v) {
    set({ brightness: v });
    void Stealth.setBrightness({ value: Math.max(0.02, v) });
  },
  toggle(k) { set((s) => ({ [k]: !s[k] }) as Partial<OSState>); },
  setSoundMode(m) { set({ soundMode: m }); },
  notify(appId, title, text) {
    if (get().dnd) return;
    set((s) => ({ notifications: [{ id: `${Date.now()}-${Math.random()}`, appId, title, text, time: Date.now() }, ...s.notifications].slice(0, 30) }));
  },
  dismissNotification(id) {
    set((s) => ({ notifications: id ? s.notifications.filter((n) => n.id !== id) : [] }));
  },
  showToast(msg) {
    clearTimeout(toastTimer);
    set({ toast: msg });
    toastTimer = setTimeout(() => set({ toast: null }), 2400);
  },
  async panic() {
    set({ windows: [], activeId: null, overlay: 'none', locked: true });
    if (isNative) await PrivateBrowser.clearSession().catch(() => {});
    await Stealth.panicExit();
  },
}));
