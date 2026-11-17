import { openDB, type DBSchema, type IDBPDatabase } from 'idb';

/**
 * Everything lives in IndexedDB inside the app's private data dir
 * (/data/data/com.rakib.secondspace/app_webview/...). Android's MediaStore never scans it,
 * so nothing shows up in the phone's real Gallery or My Files.
 */
export interface VaultFile {
  id: string;
  name: string;
  folder: string; // e.g. "/Images/Trips"
  mime: string;
  size: number;
  created: number;
  modified: number;
  deleted?: number; // in Recycle bin since (ms)
  width?: number;
  height?: number;
  duration?: number;
  fav?: boolean;
}

export interface Note {
  id: string;
  title: string;
  html: string;
  category: string;
  created: number;
  updated: number;
}

export interface NoteCategory {
  name: string;
  color: string;
  pinHash?: string; // locked category
}

export interface Bookmark { id: string; title: string; url: string; created: number }
export interface HistoryItem { id: string; title: string; url: string; time: number }

interface VaultDB extends DBSchema {
  files: { key: string; value: VaultFile; indexes: { folder: string } };
  blobs: { key: string; value: Blob }; // file data, keyed by file id
  thumbs: { key: string; value: Blob }; // small previews, keyed by file id
  folders: { key: string; value: { path: string; created: number } };
  notes: { key: string; value: Note };
  categories: { key: string; value: NoteCategory };
  bookmarks: { key: string; value: Bookmark };
  history: { key: string; value: HistoryItem; indexes: { time: number } };
  kv: { key: string; value: unknown };
}

export const ROOT_FOLDERS = ['/Images', '/Videos', '/Documents', '/Audio'] as const;

let dbp: Promise<IDBPDatabase<VaultDB>> | null = null;

export function db() {
  if (!dbp) {
    dbp = openDB<VaultDB>('second-space-vault', 1, {
      upgrade(d) {
        const files = d.createObjectStore('files', { keyPath: 'id' });
        files.createIndex('folder', 'folder');
        d.createObjectStore('blobs');
        d.createObjectStore('thumbs');
        const folders = d.createObjectStore('folders', { keyPath: 'path' });
        const now = Date.now();
        for (const p of ROOT_FOLDERS) folders.put({ path: p, created: now });
        folders.put({ path: '/Images/Camera', created: now });
        d.createObjectStore('notes', { keyPath: 'id' });
        const cats = d.createObjectStore('categories', { keyPath: 'name' });
        cats.put({ name: 'Personal', color: '#f5b83d' });
        cats.put({ name: 'Ideas', color: '#3e91ff' });
        d.createObjectStore('bookmarks', { keyPath: 'id' });
        const hist = d.createObjectStore('history', { keyPath: 'id' });
        hist.createIndex('time', 'time');
        d.createObjectStore('kv');
      },
    });
  }
  return dbp;
}

export const uid = () =>
  (crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`);

export async function kvGet<T>(key: string, fallback: T): Promise<T> {
  const v = await (await db()).get('kv', key);
  return (v === undefined ? fallback : (v as T));
}
export async function kvSet(key: string, value: unknown) {
  await (await db()).put('kv', value, key);
}

// ---------- files ----------
export function kindOf(mime: string): 'image' | 'video' | 'audio' | 'document' {
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('video/')) return 'video';
  if (mime.startsWith('audio/')) return 'audio';
  return 'document';
}

export function defaultFolderFor(mime: string) {
  return { image: '/Images', video: '/Videos', audio: '/Audio', document: '/Documents' }[kindOf(mime)];
}

export async function allFiles(includeDeleted = false) {
  const list = await (await db()).getAll('files');
  return list.filter((f) => includeDeleted || !f.deleted);
}

export async function addFile(file: Blob, meta: Omit<VaultFile, 'id' | 'created' | 'modified' | 'size'> & { size?: number }, thumb?: Blob | null) {
  const d = await db();
  const id = uid();
  const now = Date.now();
  const rec: VaultFile = { ...meta, id, size: meta.size ?? file.size, created: now, modified: now };
  const tx = d.transaction(['files', 'blobs', 'thumbs', 'folders'], 'readwrite');
  await tx.objectStore('files').put(rec);
  await tx.objectStore('blobs').put(file, id);
  if (thumb) await tx.objectStore('thumbs').put(thumb, id);
  // make sure the folder chain exists
  const parts = rec.folder.split('/').filter(Boolean);
  for (let i = 1; i <= parts.length; i++) {
    const path = '/' + parts.slice(0, i).join('/');
    if (!(await tx.objectStore('folders').get(path))) await tx.objectStore('folders').put({ path, created: now });
  }
  await tx.done;
  return rec;
}

export async function getBlob(id: string) { return (await db()).get('blobs', id); }
export async function getThumb(id: string) { return (await db()).get('thumbs', id); }

export async function updateFile(id: string, patch: Partial<VaultFile>) {
  const d = await db();
  const f = await d.get('files', id);
  if (!f) return;
  await d.put('files', { ...f, ...patch, modified: Date.now() });
}

export async function trashFiles(ids: string[]) {
  const now = Date.now();
  for (const id of ids) await updateFile(id, { deleted: now });
}
export async function restoreFiles(ids: string[]) {
  const d = await db();
  for (const id of ids) {
    const f = await d.get('files', id);
    if (f) { delete f.deleted; await d.put('files', f); }
  }
}
export async function purgeFiles(ids: string[]) {
  const d = await db();
  const tx = d.transaction(['files', 'blobs', 'thumbs'], 'readwrite');
  for (const id of ids) {
    await tx.objectStore('files').delete(id);
    await tx.objectStore('blobs').delete(id);
    await tx.objectStore('thumbs').delete(id);
  }
  await tx.done;
}
/** Recycle bin keeps items for 30 days, like Samsung's. */
export async function autoPurgeTrash() {
  const limit = Date.now() - 30 * 24 * 3600 * 1000;
  const old = (await allFiles(true)).filter((f) => f.deleted && f.deleted < limit).map((f) => f.id);
  if (old.length) await purgeFiles(old);
}

// ---------- folders ----------
export async function allFolders() { return (await db()).getAll('folders'); }
export async function createFolder(path: string) {
  await (await db()).put('folders', { path, created: Date.now() });
}
export async function renameFolder(oldPath: string, newPath: string) {
  const d = await db();
  const folders = await d.getAll('folders');
  const files = await d.getAll('files');
  const tx = d.transaction(['folders', 'files'], 'readwrite');
  for (const f of folders) {
    if (f.path === oldPath || f.path.startsWith(oldPath + '/')) {
      await tx.objectStore('folders').delete(f.path);
      await tx.objectStore('folders').put({ ...f, path: newPath + f.path.slice(oldPath.length) });
    }
  }
  for (const f of files) {
    if (f.folder === oldPath || f.folder.startsWith(oldPath + '/')) {
      await tx.objectStore('files').put({ ...f, folder: newPath + f.folder.slice(oldPath.length) });
    }
  }
  await tx.done;
}
export async function deleteFolder(path: string) {
  const d = await db();
  const files = (await d.getAll('files')).filter((f) => f.folder === path || f.folder.startsWith(path + '/'));
  await trashFiles(files.map((f) => f.id));
  const folders = (await d.getAll('folders')).filter((f) => f.path === path || f.path.startsWith(path + '/'));
  for (const f of folders) await d.delete('folders', f.path);
}
