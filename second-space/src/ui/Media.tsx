import { useEffect, useRef, useState } from 'react';
import { Icon } from './oui/Icon';
import { getBlob, getThumb, kindOf, type VaultFile } from '../lib/db';
import { formatDuration } from '../lib/format';
import { useObjectUrl } from './hooks';

const thumbCache = new Map<string, string>();

/** Samsung My Files file-type icon for a vault file. */
export function fileTypeIcon(f: { name: string; mime: string }) {
  const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
  const k = kindOf(f.mime);
  if (k === 'image') return 'file_type_image';
  if (k === 'video') return 'file_type_video';
  if (k === 'audio') return 'file_type_audio';
  if (ext === 'pdf') return 'file_type_adobe';
  if (['doc', 'docx', 'rtf', 'odt'].includes(ext)) return 'file_type_word';
  if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) return 'file_type_excel';
  if (['ppt', 'pptx', 'odp'].includes(ext)) return 'file_type_ppt';
  if (['txt', 'md', 'log', 'json'].includes(ext)) return 'file_type_txt';
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return 'file_type_zip';
  if (ext === 'apk') return 'file_type_apk';
  if (['html', 'htm'].includes(ext)) return 'file_type_html';
  return 'file_type_etc';
}

export function useThumbUrl(id: string) {
  const [url, setUrl] = useState<string | null>(thumbCache.get(id) ?? null);
  useEffect(() => {
    if (thumbCache.has(id)) { setUrl(thumbCache.get(id)!); return; }
    let alive = true;
    getThumb(id).then((b) => {
      if (!b || !alive) return;
      const u = URL.createObjectURL(b);
      thumbCache.set(id, u);
      setUrl(u);
    });
    return () => { alive = false; };
  }, [id]);
  return url;
}

export function Thumb({ file, className = '', rounded = 0 }: { file: VaultFile; className?: string; rounded?: number }) {
  const url = useThumbUrl(file.id);
  const kind = kindOf(file.mime);
  return (
    <div className={`relative overflow-hidden ${url ? 'bg-[#1c1c1f]' : ''} ${className}`} style={{ borderRadius: rounded }}>
      {url ? (
        <img src={url} className="h-full w-full object-cover" draggable={false} loading="lazy" />
      ) : (
        <div className="flex h-full w-full items-center justify-center"><Icon name={fileTypeIcon(file)} size={34} /></div>
      )}
      {kind === 'video' && (
        <div className="absolute bottom-1 right-1.5 flex items-center gap-0.5 text-[11px] font-semibold [text-shadow:0_1px_3px_rgba(0,0,0,.7)]">
          <Icon name="control_play" size={11} />{file.duration ? formatDuration(file.duration) : ''}
        </div>
      )}
    </div>
  );
}

export function useFileBlob(id: string | null) {
  const [blob, setBlob] = useState<Blob | null>(null);
  useEffect(() => {
    setBlob(null);
    if (id) getBlob(id).then((b) => setBlob(b ?? null));
  }, [id]);
  return blob;
}

/** Pinch-to-zoom, pan and double-tap zoom for photos. Reports zoom so the viewer can disable paging. */
export function ZoomImage({ src, onZoomChange, onTap }: { src: string; onZoomChange?: (zoomed: boolean) => void; onTap?: () => void }) {
  const [t, setT] = useState({ s: 1, x: 0, y: 0 });
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ d: number; s: number; cx: number; cy: number; x: number; y: number } | null>(null);
  const lastTap = useRef(0);
  const moved = useRef(false);

  useEffect(() => { onZoomChange?.(t.s > 1.01); }, [t.s, onZoomChange]);
  useEffect(() => { setT({ s: 1, x: 0, y: 0 }); }, [src]);

  const snapshot = () => {
    const p = [...pts.current.values()];
    if (p.length === 2) {
      start.current = { d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), s: t.s, cx: (p[0].x + p[1].x) / 2, cy: (p[0].y + p[1].y) / 2, x: t.x, y: t.y };
    } else if (p.length === 1) {
      start.current = { d: 0, s: t.s, cx: p[0].x, cy: p[0].y, x: t.x, y: t.y };
    }
  };

  return (
    <div
      className="flex h-full w-full items-center justify-center overflow-hidden"
      style={{ touchAction: 'none' }}
      onPointerDown={(e) => {
        pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        moved.current = false;
        snapshot();
        if (t.s > 1.01 || pts.current.size === 2) e.stopPropagation(); // don't let the pager steal pinch/pan
      }}
      onPointerMove={(e) => {
        if (!pts.current.has(e.pointerId) || !start.current) return;
        pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const p = [...pts.current.values()];
        const st = start.current;
        if (p.length === 2 && st.d > 0) {
          moved.current = true;
          const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
          const s = Math.min(6, Math.max(1, (st.s * d) / st.d));
          const cx = (p[0].x + p[1].x) / 2, cy = (p[0].y + p[1].y) / 2;
          setT({ s, x: st.x + (cx - st.cx), y: st.y + (cy - st.cy) });
          e.stopPropagation();
        } else if (p.length === 1 && t.s > 1.01) {
          moved.current = true;
          setT((o) => ({ ...o, x: st.x + (p[0].x - st.cx), y: st.y + (p[0].y - st.cy) }));
          e.stopPropagation();
        } else if (Math.hypot(e.clientX - st.cx, e.clientY - st.cy) > 8) moved.current = true;
      }}
      onPointerUp={(e) => {
        pts.current.delete(e.pointerId);
        snapshot();
        if (t.s <= 1.01 && pts.current.size === 0) setT({ s: 1, x: 0, y: 0 });
        if (!moved.current && pts.current.size === 0) {
          const now = Date.now();
          if (now - lastTap.current < 280) {
            setT((o) => (o.s > 1.01 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }));
            lastTap.current = 0;
          } else {
            lastTap.current = now;
            setTimeout(() => { if (lastTap.current === now) onTap?.(); }, 290);
          }
        }
      }}
      onPointerCancel={(e) => { pts.current.delete(e.pointerId); start.current = null; }}
    >
      <img
        src={src}
        draggable={false}
        className="max-h-full max-w-full select-none object-contain"
        style={{ transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`, transition: pts.current.size ? 'none' : 'transform .2s ease' }}
      />
    </div>
  );
}

/** Full preview for any vault file (image / video / audio / text). */
export function FilePreview({ file, onZoomChange, onTap }: { file: VaultFile; onZoomChange?: (z: boolean) => void; onTap?: () => void }) {
  const blob = useFileBlob(file.id);
  const url = useObjectUrl(blob);
  const [text, setText] = useState<string | null>(null);
  const kind = kindOf(file.mime);
  const isText = file.mime.startsWith('text/') || file.mime === 'application/json';

  useEffect(() => { if (blob && isText) blob.slice(0, 200_000).text().then(setText); }, [blob, isText]);

  if (!url) return <div className="flex h-full items-center justify-center text-white/40">Loading…</div>;
  if (kind === 'image') return <ZoomImage src={url} onZoomChange={onZoomChange} onTap={onTap} />;
  if (kind === 'video') return <video src={url} controls playsInline autoPlay className="max-h-full max-w-full" controlsList="nodownload" />;
  if (kind === 'audio') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-8 px-8">
        <div className="flex h-48 w-48 items-center justify-center rounded-[44px] bg-gradient-to-br from-[#4ad295] to-[#138a5c] text-white"><Icon name="audio" size={84} /></div>
        <div className="text-center text-[17px] font-medium">{file.name}</div>
        <audio src={url} controls autoPlay className="w-full" controlsList="nodownload" />
      </div>
    );
  }
  if (isText) return <pre className="h-full w-full overflow-auto whitespace-pre-wrap p-5 text-[13px] leading-relaxed text-white/90" style={{ userSelect: 'text' }}>{text}</pre>;
  if (file.mime === 'application/pdf') return <iframe src={url} className="h-full w-full bg-white" title={file.name} />;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-white/60">
      <Icon name={fileTypeIcon(file)} size={72} />
      <div className="text-[15px]">Can't preview this file</div>
    </div>
  );
}
