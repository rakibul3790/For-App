import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

/**
 * Bridge to the custom native plugins in native/android (StealthPlugin.java, PrivateBrowserPlugin.java).
 * Every call has a web fallback so the whole OS also runs in a desktop browser with `npm run dev`.
 */
export interface StealthPlugin {
  enterImmersive(): Promise<void>;
  /** Allow ONE trip outside the app (system file picker) without the auto-kill firing. */
  suspendKill(): Promise<void>;
  resumeKill(): Promise<void>;
  /** Kill the activity + process and remove it from Recents. */
  panicExit(): Promise<void>;
  biometricAvailable(): Promise<{ available: boolean }>;
  authenticate(opts: { title: string; subtitle?: string }): Promise<{ success: boolean }>;
  setBrightness(opts: { value: number }): Promise<void>; // 0..1, -1 = system default
  getVolume(): Promise<{ value: number }>; // 0..1
  setVolume(opts: { value: number }): Promise<void>;
  getStatus(): Promise<{ battery: number; charging: boolean; online: boolean; wifi: boolean }>;
}

export interface PrivateBrowserPlugin {
  open(opts: { tabId: string; url: string }): Promise<void>;
  navigate(opts: { tabId: string; url: string }): Promise<void>;
  show(opts: { tabId: string; x: number; y: number; width: number; height: number }): Promise<void>;
  hideAll(): Promise<void>;
  goBack(opts: { tabId: string }): Promise<{ handled: boolean }>;
  goForward(opts: { tabId: string }): Promise<void>;
  reload(opts: { tabId: string }): Promise<void>;
  closeTab(opts: { tabId: string }): Promise<void>;
  clearSession(): Promise<void>;
  addListener(
    event: 'pageChange',
    fn: (e: { tabId: string; url: string; title: string; progress: number; canGoBack: boolean }) => void,
  ): Promise<PluginListenerHandle>;
}

export const isNative = Capacitor.isNativePlatform();

const webStealth: StealthPlugin = {
  async enterImmersive() {
    try { await document.documentElement.requestFullscreen?.(); } catch { /* user gesture needed on web */ }
  },
  async suspendKill() {},
  async resumeKill() {},
  async panicExit() { location.replace('about:blank'); },
  async biometricAvailable() { return { available: false }; },
  async authenticate() { return { success: false }; },
  async setBrightness() {},
  async getVolume() { return { value: 0.5 }; },
  async setVolume() {},
  async getStatus() {
    return { battery: 0.82, charging: false, online: navigator.onLine, wifi: navigator.onLine };
  },
};

export const Stealth = isNative ? registerPlugin<StealthPlugin>('Stealth') : webStealth;
export const PrivateBrowser = registerPlugin<PrivateBrowserPlugin>('PrivateBrowser');

/**
 * Opens the system file picker. While the picker is in front, our activity is stopped,
 * so we tell the native side to skip the auto-kill exactly once.
 */
export function pickFiles(accept: string, multiple = true): Promise<File[]> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.multiple = multiple;
    input.style.display = 'none';
    document.body.appendChild(input);
    let done = false;
    const finish = (files: File[]) => {
      if (done) return;
      done = true;
      input.remove();
      void Stealth.resumeKill();
      resolve(files);
    };
    input.addEventListener('change', () => finish(Array.from(input.files ?? [])));
    input.addEventListener('cancel', () => finish([]));
    void Stealth.suspendKill().then(() => input.click());
  });
}
