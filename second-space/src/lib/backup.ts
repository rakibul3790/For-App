import { Directory, Filesystem } from '@capacitor/filesystem';
import { db } from './db';
import { bytesToBase64, deriveAesKey } from './crypto';
import { isNative } from './native';

/**
 * Encrypted backup format (.ssb):
 *   "SSB1" | salt(16) | frame*
 *   frame = iv(12) | len(4, big-endian) | AES-256-GCM ciphertext(len)
 * Plaintext of a frame = kind(1) | id(64, ascii, space padded) | payload
 *   kind 0 = manifest JSON, kind 1 = file blob part, kind 2 = thumbnail blob part
 * Blobs are split into 4 MB parts so even big videos never need to sit in memory at once.
 */
const MAGIC = new TextEncoder().encode('SSB1');
const PART = 4 * 1024 * 1024;
const ID_LEN = 64;

function padId(id: string) {
  const b = new Uint8Array(ID_LEN).fill(32);
  b.set(new TextEncoder().encode(id).subarray(0, ID_LEN));
  return b;
}

export async function exportBackup(password: string, onProgress?: (p: number) => void) {
  const d = await db();
  const manifest = {
    version: 1,
    created: Date.now(),
    files: await d.getAll('files'),
    folders: await d.getAll('folders'),
    notes: await d.getAll('notes'),
    categories: await d.getAll('categories'),
    bookmarks: await d.getAll('bookmarks'),
    history: await d.getAll('history'),
    kv: await Promise.all((await d.getAllKeys('kv')).map(async (k) => [k, await d.get('kv', k)])),
  };
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveAesKey(password, salt);
  const name = `SecondSpace-${new Date().toISOString().slice(0, 10)}-${Date.now() % 100000}.ssb`;

  const chunks: Uint8Array[] = []; // web fallback collects; native streams to disk
  let first = true;
  const target = { directory: Directory.Documents, path: `SecondSpace/${name}` };

  const write = async (bytes: Uint8Array) => {
    if (!isNative) { chunks.push(bytes); return; }
    const data = bytesToBase64(bytes);
    if (first) {
      try {
        await Filesystem.writeFile({ ...target, data, recursive: true });
      } catch {
        // Some Android versions refuse public Documents; fall back to the app's external folder.
        target.directory = Directory.External;
        await Filesystem.writeFile({ ...target, data, recursive: true });
      }
      first = false;
    } else {
      await Filesystem.appendFile({ ...target, data });
    }
  };

  const frame = async (kind: number, id: string, payload: Uint8Array) => {
    const plain = new Uint8Array(1 + ID_LEN + payload.length);
    plain[0] = kind;
    plain.set(padId(id), 1);
    plain.set(payload, 1 + ID_LEN);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
    const head = new Uint8Array(16);
    head.set(iv);
    new DataView(head.buffer).setUint32(12, ct.length);
    const out = new Uint8Array(16 + ct.length);
    out.set(head);
    out.set(ct, 16);
    await write(out);
  };

  const header = new Uint8Array(20);
  header.set(MAGIC);
  header.set(salt, 4);
  await write(header);
  await frame(0, 'manifest', new TextEncoder().encode(JSON.stringify(manifest)));

  const ids = manifest.files.map((f) => f.id);
  for (let i = 0; i < ids.length; i++) {
    for (const [kind, store] of [[1, 'blobs'], [2, 'thumbs']] as const) {
      const blob = await d.get(store, ids[i]);
      if (!blob) continue;
      for (let off = 0; off < blob.size; off += PART) {
        await frame(kind, ids[i], new Uint8Array(await blob.slice(off, off + PART).arrayBuffer()));
      }
    }
    onProgress?.((i + 1) / Math.max(1, ids.length));
  }

  if (!isNative) {
    const url = URL.createObjectURL(new Blob(chunks, { type: 'application/octet-stream' }));
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return `Downloads/${name}`;
  }
  return target.directory === Directory.Documents ? `Documents/SecondSpace/${name}` : `Android/data/com.rakib.secondspace/files/SecondSpace/${name}`;
}

export async function importBackup(file: Blob, password: string, onProgress?: (p: number) => void) {
  const head = new Uint8Array(await file.slice(0, 20).arrayBuffer());
  if (new TextDecoder().decode(head.subarray(0, 4)) !== 'SSB1') throw new Error('Not a Second Space backup file');
  const key = await deriveAesKey(password, head.subarray(4, 20));

  let pos = 20;
  let manifest: any = null;
  const parts = new Map<string, BlobPart[]>();
  const thumbParts = new Map<string, BlobPart[]>();
  while (pos < file.size) {
    const fh = new Uint8Array(await file.slice(pos, pos + 16).arrayBuffer());
    const iv = fh.subarray(0, 12);
    const len = new DataView(fh.buffer, fh.byteOffset).getUint32(12);
    const ct = await file.slice(pos + 16, pos + 16 + len).arrayBuffer();
    let plain: Uint8Array;
    try {
      plain = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct));
    } catch {
      throw new Error(manifest ? 'Backup file is damaged' : 'Wrong password');
    }
    const kind = plain[0];
    const id = new TextDecoder().decode(plain.subarray(1, 1 + ID_LEN)).trim();
    const payload = plain.subarray(1 + ID_LEN);
    if (kind === 0) manifest = JSON.parse(new TextDecoder().decode(payload));
    else {
      const map = kind === 1 ? parts : thumbParts;
      if (!map.has(id)) map.set(id, []);
      map.get(id)!.push(payload.slice());
    }
    pos += 16 + len;
    onProgress?.(pos / file.size);
  }
  if (!manifest) throw new Error('Backup has no manifest');

  const d = await db();
  const tx = d.transaction(['files', 'blobs', 'thumbs', 'folders', 'notes', 'categories', 'bookmarks', 'history', 'kv'], 'readwrite');
  for (const f of manifest.files) {
    const p = parts.get(f.id);
    if (!p) continue;
    await tx.objectStore('files').put(f);
    await tx.objectStore('blobs').put(new Blob(p, { type: f.mime }), f.id);
    const t = thumbParts.get(f.id);
    if (t) await tx.objectStore('thumbs').put(new Blob(t, { type: 'image/jpeg' }), f.id);
  }
  for (const x of manifest.folders) await tx.objectStore('folders').put(x);
  for (const x of manifest.notes) await tx.objectStore('notes').put(x);
  for (const x of manifest.categories) await tx.objectStore('categories').put(x);
  for (const x of manifest.bookmarks) await tx.objectStore('bookmarks').put(x);
  for (const x of manifest.history) await tx.objectStore('history').put(x);
  // Restore everything except the lock PIN of THIS install (so a backup can't lock you out).
  for (const [k, v] of manifest.kv as [string, unknown][]) if (k !== 'pinHash') await tx.objectStore('kv').put(v, k);
  await tx.done;
  return manifest.files.length as number;
}
