import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import { Compass, FolderOpen, Image as ImageIcon, NotebookPen, Settings as Gear, type LucideIcon } from 'lucide-react';
import type { AppId } from './store';

export interface AppProps { windowId: string; launchArgs?: Record<string, unknown> }

export interface AppDef {
  id: AppId;
  name: string;
  icon: LucideIcon;
  gradient: [string, string];
  component: LazyExoticComponent<ComponentType<AppProps>>;
}

export const APPS: Record<AppId, AppDef> = {
  gallery: { id: 'gallery', name: 'Gallery', icon: ImageIcon, gradient: ['#ff6a88', '#e0245e'], component: lazy(() => import('../apps/Gallery')) },
  browser: { id: 'browser', name: 'Internet', icon: Compass, gradient: ['#8d6bff', '#5130e8'], component: lazy(() => import('../apps/Browser')) },
  files: { id: 'files', name: 'My Files', icon: FolderOpen, gradient: ['#ffc24a', '#f59300'], component: lazy(() => import('../apps/Files')) },
  notes: { id: 'notes', name: 'Notes', icon: NotebookPen, gradient: ['#ffa24c', '#f2581c'], component: lazy(() => import('../apps/Notes')) },
  settings: { id: 'settings', name: 'Settings', icon: Gear, gradient: ['#8e9aaf', '#5b6475'], component: lazy(() => import('../apps/Settings')) },
};

export const DOCK: AppId[] = ['gallery', 'browser', 'files', 'settings'];
export const ALL_APPS: AppId[] = ['browser', 'files', 'gallery', 'notes', 'settings'];
