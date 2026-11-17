import { addFile, defaultFolderFor, kindOf } from './db';

/** Makes a ~320px JPEG preview so grids stay fast even with thousands of 4K photos. */
async function imageThumb(file: Blob): Promise<{ thumb: Blob | null; width?: number; height?: number }> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 320 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * scale));
    c.height = Math.max(1, Math.round(bmp.height * scale));
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
    const thumb = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.8));
    const res = { thumb, width: bmp.width, height: bmp.height };
    bmp.close();
    return res;
  } catch {
    return { thumb: null };
  }
}

async function videoThumb(file: Blob): Promise<{ thumb: Blob | null; width?: number; height?: number; duration?: number }> {
  const url = URL.createObjectURL(file);
  try {
    const v = document.createElement('video');
    v.muted = true;
    v.playsInline = true;
    v.preload = 'metadata';
    v.src = url;
    await new Promise<void>((res, rej) => {
      v.onloadedmetadata = () => res();
      v.onerror = () => rej(new Error('video'));
      setTimeout(() => rej(new Error('timeout')), 8000);
    });
    v.currentTime = Math.min(1, (v.duration || 2) / 3);
    await new Promise<void>((res) => { v.onseeked = () => res(); setTimeout(res, 3000); });
    const scale = Math.min(1, 320 / Math.max(v.videoWidth || 1, v.videoHeight || 1));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round((v.videoWidth || 320) * scale));
    c.height = Math.max(1, Math.round((v.videoHeight || 180) * scale));
    c.getContext('2d')!.drawImage(v, 0, 0, c.width, c.height);
    const thumb = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.75));
    return { thumb, width: v.videoWidth, height: v.videoHeight, duration: v.duration };
  } catch {
    return { thumb: null };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function importFile(file: File, folder?: string) {
  const mime = file.type || guessMime(file.name);
  const kind = kindOf(mime);
  const meta = kind === 'image' ? await imageThumb(file) : kind === 'video' ? await videoThumb(file) : { thumb: null };
  const { thumb, ...dims } = meta;
  return addFile(file, { name: file.name, folder: folder ?? defaultFolderFor(mime), mime, ...dims }, thumb);
}

export function guessMime(name: string) {
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  const map: Record<string, string> = {
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', heic: 'image/heic',
    mp4: 'video/mp4', mkv: 'video/x-matroska', webm: 'video/webm', mov: 'video/quicktime', '3gp': 'video/3gpp',
    mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg', aac: 'audio/aac',
    pdf: 'application/pdf', txt: 'text/plain', md: 'text/markdown', json: 'application/json', csv: 'text/csv',
    zip: 'application/zip', apk: 'application/vnd.android.package-archive',
  };
  return map[ext] ?? 'application/octet-stream';
}
