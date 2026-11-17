import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rakib.secondspace',
  appName: 'Second Space',
  webDir: 'dist',
  android: {
    // No WebView debugging in release: nobody can attach Chrome DevTools to read the vault.
    webContentsDebuggingEnabled: false,
    allowMixedContent: false,
  },
};

export default config;
