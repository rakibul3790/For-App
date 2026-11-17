import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { App as CapApp } from '@capacitor/app';
import { autoPurgeTrash } from '../lib/db';
import { isNative, PrivateBrowser, Stealth } from '../lib/native';
import { DialogHost } from '../ui/Dialogs';
import { AppDrawer } from './AppDrawer';
import { HomeScreen } from './HomeScreen';
import { LockScreen } from './LockScreen';
import { NavBar, NAV_H } from './NavBar';
import { QuickPanel } from './QuickPanel';
import { NotificationPanel } from './NotificationPanel';
import { MenuHost } from '../ui/oui/kit';
import { StatusBar } from './StatusBar';
import { WindowManager } from './WindowManager';
import { useOS } from './store';
import { wallpaperStyle } from './wallpapers';

export function Shell() {
  const { ready, locked, settings, activeId, overlay, brightness, toast, boot, back, eyeComfort, extraDim } = useOS();

  useEffect(() => {
    void boot();
    void Stealth.enterImmersive();
    void autoPurgeTrash();
  }, [boot]);

  // Host phone's Back gesture/button → our internal Back (never leaves the virtual OS).
  useEffect(() => {
    if (!isNative) return;
    const h = CapApp.addListener('backButton', () => { if (!useOS.getState().locked) back(); });
    return () => { void h.then((x) => x.remove()); };
  }, [back]);

  // Native browser views sit above the web layer; hide them whenever something covers the browser.
  useEffect(() => {
    if (isNative && (overlay !== 'none' || locked)) void PrivateBrowser.hideAll();
  }, [overlay, locked]);

  if (!ready) return <div className="h-full bg-black" />;
  const navH = NAV_H[settings.navMode];

  return (
    <div className="relative h-full w-full overflow-hidden bg-oui-bg text-white">
      <div className="absolute inset-0" style={wallpaperStyle(settings.homeWallpaper)} />
      {!locked && (
        <>
          <HomeScreen />
          <WindowManager navH={navH} />
          <AppDrawer />
          <StatusBar dark={!!activeId && overlay === 'none'} />
          <QuickPanel />
          <NotificationPanel />
          <NavBar />
        </>
      )}
      <AnimatePresence>{locked && <LockScreen key="lock" />}</AnimatePresence>
      <DialogHost />
      <MenuHost />
      <AnimatePresence>
        {toast && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-20 z-[95] flex justify-center"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
          >
            <div className="max-w-[86%] rounded-[22px] bg-[#2c2c30] px-5 py-3 text-center text-[14px] leading-snug shadow-xl">{toast}</div>
          </motion.div>
        )}
      </AnimatePresence>
      {eyeComfort && <div className="pointer-events-none absolute inset-0 z-[98]" style={{ background: 'rgba(255,150,40,.16)', mixBlendMode: 'multiply' }} />}
      {extraDim && <div className="pointer-events-none absolute inset-0 z-[98] bg-black/45" />}
      {/* Web preview only: on the phone, brightness is real (window brightness). */}
      {!isNative && brightness < 1 && <div className="pointer-events-none absolute inset-0 z-[99] bg-black" style={{ opacity: (1 - brightness) * 0.8 }} />}
    </div>
  );
}
