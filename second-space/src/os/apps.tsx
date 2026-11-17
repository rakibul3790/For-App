import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { AppId } from './store';

export interface AppProps { windowId: string; launchArgs?: Record<string, unknown> }

export interface AppDef {
  id: AppId;
  name: string;
  /** Background colour of the app's window / splash. */
  bg: string;
  component: LazyExoticComponent<ComponentType<AppProps>>;
}

export const APPS: Record<AppId, AppDef> = {
  gallery: { id: 'gallery', name: 'Gallery', bg: '#010102', component: lazy(() => import('../apps/Gallery')) },
  browser: { id: 'browser', name: 'Internet', bg: '#010102', component: lazy(() => import('../apps/Browser')) },
  files: { id: 'files', name: 'My Files', bg: '#010102', component: lazy(() => import('../apps/Files')) },
  notes: { id: 'notes', name: 'Samsung Notes', bg: '#010102', component: lazy(() => import('../apps/Notes')) },
  settings: { id: 'settings', name: 'Settings', bg: '#010102', component: lazy(() => import('../apps/Settings')) },
};

/** Short labels used under icons on Home / Apps screen. */
export const LABEL: Record<AppId, string> = { gallery: 'Gallery', browser: 'Internet', files: 'My Files', notes: 'Samsung Notes', settings: 'Settings' };

export const DOCK: AppId[] = ['gallery', 'browser', 'files', 'settings'];
export const ALL_APPS: AppId[] = ['gallery', 'browser', 'files', 'notes', 'settings'];
