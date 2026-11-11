import * as pdfjsLib from './vendor/pdfjs/pdf.min.js';

const VENDOR = new URL('./vendor/', import.meta.url).href;
pdfjsLib.GlobalWorkerOptions.workerSrc = VENDOR + 'pdfjs/pdf.worker.min.js';

const $ = (id) => document.getElementById(id);
const isNative = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

/* ------------------------------------------------------------------ helpers */

let toastTimer;
function toast(msg, ms = 3200) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}
function loading(text) {
  $('loading').hidden = !text;
  $('loadingText').textContent = text || '';
}
function fmtSize(n) {
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB';
  return (n / 1048576).toFixed(1) + ' MB';
}
const extOf = (name) => (/\.([a-z0-9]+)$/i.exec(name || '') || [, ''])[1].toLowerCase();
const round = (n, d = 1) => String(Math.round(n * 10 ** d) / 10 ** d);

/* ------------------------------------------------------- file type detection */

const IMAGE_EXT = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'avif', 'ico'];

// Looks at the first bytes instead of trusting the extension: modern .ai files
// are PDFs inside, old ones (and .eps) are PostScript.
async function detectKind(file) {
  const head = new Uint8Array(await file.slice(0, 2048).arrayBuffer());
  let text = '';
  for (const b of head) text += String.fromCharCode(b);
  const ext = extOf(file.name);
  if (text.includes('%PDF-')) return 'pdf';
  if (head[0] === 0xc5 && head[1] === 0xd0 && head[2] === 0xd3 && head[3] === 0xc6) return 'ps';
  if (text.startsWith('%!')) return 'ps';
  if (head[0] === 0x1f && head[1] === 0x8b && (ext === 'svgz' || ext === 'svg')) return 'svgz';
  if (/<svg[\s>]/i.test(text) || ext === 'svg') return 'svg';
  if (IMAGE_EXT.includes(ext) || (file.type || '').startsWith('image/')) return 'image';
  if (ext === 'pdf') return 'pdf';
  if (ext === 'eps' || ext === 'ps' || ext === 'epsf' || ext === 'ai') return 'ps';
  return null;
}
function labelOf(name, kind) {
  const ext = extOf(name);
  if (ext === 'ai') return ['AI', 'k-ai'];
  if (ext === 'eps' || ext === 'epsf' || ext === 'ps') return [ext === 'ps' ? 'PS' : 'EPS', 'k-eps'];
  if (kind === 'pdf') return ['PDF', 'k-pdf'];
  if (kind === 'ps') return ['EPS', 'k-eps'];
  if (kind === 'svg' || kind === 'svgz') return ['SVG', 'k-svg'];
  return [(ext || 'IMG').toUpperCase().slice(0, 4), 'k-img'];
}

/* ----------------------------------------------------------- document loaders */
// Every loader returns { pageCount, getPage(n), destroy(), note? }.
// A page is { width, height, render(canvas, scale, ox, oy) -> { promise, cancel } }
// where page point (x, y) is drawn at canvas pixel (x * scale + ox, y * scale + oy).

async function loadPdf(data, password) {
  const task = pdfjsLib.getDocument({
    data,
    password,
    cMapUrl: VENDOR + 'pdfjs/cmaps/',
    cMapPacked: true,
    standardFontDataUrl: VENDOR + 'pdfjs/standard_fonts/',
    wasmUrl: VENDOR + 'pdfjs/wasm/',
    iccUrl: VENDOR + 'pdfjs/iccs/',
  });
  task.onPassword = (update, reason) => {
    const pw = prompt(reason === 2 ? 'পাসওয়ার্ড ভুল হয়েছে। আবার দিন:' : 'এই ফাইলটি পাসওয়ার্ড দিয়ে সুরক্ষিত। পাসওয়ার্ড দিন:');
    if (pw === null) task.destroy(); else update(pw);
  };
  const pdf = await task.promise;
  return {
    pageCount: pdf.numPages,
    async getPage(n) {
      const page = await pdf.getPage(n);
      const vp = page.getViewport({ scale: 1 });
      return {
        width: vp.width,
        height: vp.height,
        unit: 'pt',
        render(canvas, scale, ox, oy) {
          const viewport = page.getViewport({ scale, offsetX: ox, offsetY: oy });
          const rt = page.render({ canvas, viewport, background: 'rgba(0,0,0,0)' });
          return {
            promise: rt.promise.catch((e) => { if (!e || e.name !== 'RenderingCancelledException') throw e; return 'cancelled'; }),
            cancel: () => rt.cancel(),
          };
        },
      };
    },
    destroy: () => task.destroy(),
  };
}

function convertPostScript(bytes) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./gs-worker.js', import.meta.url));
    const done = (fn, v) => { worker.terminate(); fn(v); };
    worker.onmessage = (e) => (e.data.ok ? done(resolve, new Uint8Array(e.data.pdf)) : done(reject, new Error(e.data.error)));
    worker.onerror = (e) => done(reject, new Error(e.message || 'Ghostscript worker failed'));
    worker.postMessage({ bytes }, [bytes]);
  });
}

function loadImageEl(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('ছবিটি পড়া যায়নি'));
    img.src = url;
  });
}

// SVGs without an absolute width/height get one from their viewBox, so the
// browser reports a real size and can redraw them sharply at any zoom.
function normalizeSvg(text) {
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
  const root = doc.documentElement;
  if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) return null;
  const abs = (v) => { const m = /^\s*([\d.]+)\s*(px|pt|mm|cm|in|pc)?\s*$/.exec(v || ''); return m ? parseFloat(m[1]) * ({ pt: 4 / 3, mm: 96 / 25.4, cm: 96 / 2.54, in: 96, pc: 16 }[m[2]] || 1) : 0; };
  let w = abs(root.getAttribute('width'));
  let h = abs(root.getAttribute('height'));
  const vb = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  const hasVb = vb.length === 4 && vb.every(Number.isFinite) && vb[2] > 0 && vb[3] > 0;
  if (!(w > 0 && h > 0)) {
    if (hasVb) {
      if (w > 0) h = (w * vb[3]) / vb[2];
      else if (h > 0) w = (h * vb[2]) / vb[3];
      else { w = vb[2]; h = vb[3]; }
    } else { w = w || 300; h = h || 150; }
  }
  root.setAttribute('width', String(w));
  root.setAttribute('height', String(h));
  return { text: new XMLSerializer().serializeToString(doc), width: w, height: h, viewBox: hasVb ? vb : null, elements: doc.getElementsByTagName('*').length };
}

async function loadRaster(blob, svgInfo) {
  const url = URL.createObjectURL(blob);
  let img;
  try { img = await loadImageEl(url); } catch (e) { URL.revokeObjectURL(url); throw e; }
  const width = (svgInfo && svgInfo.width) || img.naturalWidth || 300;
  const height = (svgInfo && svgInfo.height) || img.naturalHeight || 150;
  const page = {
    width, height, unit: 'px',
    render(canvas, scale, ox, oy) {
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, ox, oy, width * scale, height * scale);
      return { promise: Promise.resolve(), cancel() {} };
    },
  };
  return { pageCount: 1, getPage: async () => page, destroy: () => URL.revokeObjectURL(url), svgInfo };
}

async function loadSvg(file, gz) {
  let text;
  if (gz) {
    if (!('DecompressionStream' in window)) throw new Error('এই ডিভাইসে SVGZ সমর্থিত নয়');
    text = await new Response(file.stream().pipeThrough(new DecompressionStream('gzip'))).text();
  } else {
    text = await file.text();
  }
  const info = normalizeSvg(text);
  const blob = new Blob([info ? info.text : text], { type: 'image/svg+xml' });
  return loadRaster(blob, info);
}

async function openDocument(file, kind, converted) {
  if (kind === 'pdf') return loadPdf(new Uint8Array(await file.arrayBuffer()));
  if (kind === 'ps') {
    let pdfBytes = converted ? new Uint8Array(await converted.arrayBuffer()) : null;
    let fresh = null;
    if (!pdfBytes) {
      loading('EPS/AI ফাইল রূপান্তর হচ্ছে…\nবড় ফাইলে একটু সময় লাগতে পারে');
      pdfBytes = await convertPostScript(await file.arrayBuffer());
      fresh = new Blob([pdfBytes.slice()], { type: 'application/pdf' });
    }
    const doc = await loadPdf(pdfBytes);
    doc.converted = fresh;
    doc.viaGhostscript = true;
    return doc;
  }
  if (kind === 'svg' || kind === 'svgz') return loadSvg(file, kind === 'svgz');
  if (kind === 'image') return loadRaster(file, null);
  throw new Error('এই ধরনের ফাইল সমর্থিত নয়');
}

/* --------------------------------------------------------- recent files (IDB) */

const MAX_RECENT = 16;
const MAX_STORE_BYTES = 40 * 1048576;
let dbp;
function db() {
  if (!dbp) {
    dbp = new Promise((resolve, reject) => {
      const rq = indexedDB.open('vector-preview', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('files', { keyPath: 'id', autoIncrement: true });
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error);
    });
  }
  return dbp;
}
async function idb(mode, fn) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction('files', mode);
    const rq = fn(tx.objectStore('files'));
    tx.oncomplete = () => resolve(rq && rq.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}
async function recentList() {
  try { return ((await idb('readonly', (s) => s.getAll())) || []).sort((a, b) => b.date - a.date); } catch (_) { return []; }
}
async function recentSave(rec) {
  try {
    const all = await recentList();
    const dupes = all.filter((r) => r.name === rec.name && r.size === rec.size);
    const extra = all.filter((r) => !dupes.includes(r)).slice(MAX_RECENT - 1);
    for (const r of [...dupes, ...extra]) await idb('readwrite', (s) => s.delete(r.id));
    await idb('readwrite', (s) => s.add(rec));
  } catch (e) { console.warn('recent save failed', e); }
}

async function renderRecent() {
  const list = await recentList();
  $('recentSec').hidden = !list.length;
  const grid = $('recent');
  grid.textContent = '';
  for (const rec of list) {
    const [label, cls] = labelOf(rec.name, rec.kind);
    const card = document.createElement('div');
    card.className = 'card';
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    if (rec.thumb) { const im = new Image(); im.src = rec.thumb; im.alt = ''; thumb.append(im); }
    const meta = document.createElement('div');
    meta.className = 'meta';
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = rec.name;
    const sub = document.createElement('div');
    sub.className = 'sub';
    const badge = document.createElement('span');
    badge.className = 'badge ' + cls;
    badge.textContent = label;
    sub.append(badge, fmtSize(rec.size));
    meta.append(name, sub);
    const del = document.createElement('button');
    del.className = 'del';
    del.type = 'button';
    del.setAttribute('aria-label', 'তালিকা থেকে মুছুন');
    del.textContent = '×';
    del.onclick = async (e) => { e.stopPropagation(); await idb('readwrite', (s) => s.delete(rec.id)); renderRecent(); };
    card.onclick = () => openFile(new File([rec.blob], rec.name, { type: rec.blob.type }), rec);
    card.append(thumb, meta, del);
    grid.append(card);
  }
}

/* ------------------------------------------------------------------- viewer */

const stage = $('stage');
const paper = $('paper');
const base = $('base');
let detail = $('detail');

const V = {
  doc: null, file: null, kind: null, page: null, pageNo: 1,
  z: 1, tx: 0, ty: 0, fit: 1,
  d: null,            // view the detail canvas was rendered for: { z, tx, ty }
  job: null, timer: 0, seq: 0, bg: 'white',
};
const BGS = ['white', 'checker', 'dark', 'gray'];
const dpr = () => Math.min(window.devicePixelRatio || 1, 3);

function stageSize() { return [stage.clientWidth, stage.clientHeight]; }
function fitScale() {
  const [vw, vh] = stageSize();
  const top = $('topbar').offsetHeight, bottom = $('bottombar').offsetHeight;
  const pad = 16;
  return Math.max(0.001, Math.min((vw - pad * 2) / V.page.width, (vh - top - bottom - pad * 2) / V.page.height));
}
const zMin = () => V.fit * 0.5;
const zMax = () => Math.max(V.fit * 16, 64);

function clampView() {
  const [vw, vh] = stageSize();
  V.z = Math.min(zMax(), Math.max(zMin(), V.z));
  const w = V.page.width * V.z, h = V.page.height * V.z;
  const top = $('topbar').offsetHeight, bottom = $('bottombar').offsetHeight;
  const immersive = $('viewer').classList.contains('immersive');
  const y0 = immersive ? 0 : top, y1 = vh - (immersive ? 0 : bottom);
  V.tx = w <= vw ? (vw - w) / 2 : Math.min(24, Math.max(vw - w - 24, V.tx));
  V.ty = h <= y1 - y0 ? y0 + (y1 - y0 - h) / 2 : Math.min(y0 + 24, Math.max(y1 - h - 24, V.ty));
}

function applyTransforms() {
  const t = `translate(${V.tx}px, ${V.ty}px) scale(${V.z})`;
  paper.style.transform = t;
  base.style.transform = t;
  if (V.d) {
    const k = V.z / V.d.z;
    detail.style.transform = `translate(${V.tx - V.d.tx * k}px, ${V.ty - V.d.ty * k}px) scale(${k})`;
  }
  $('fitBtn').textContent = Math.round(V.z * 100) + '%';
}

function scheduleDetail(delay = 140) {
  clearTimeout(V.timer);
  V.timer = setTimeout(renderDetail, delay);
}

// Draws only what is on screen, at full device resolution — so zooming far into
// a vector file stays sharp without ever allocating a giant canvas.
async function renderDetail() {
  if (!V.page) return;
  if (V.job) V.job.cancel();
  const seq = ++V.seq;
  const [vw, vh] = stageSize();
  const r = dpr();
  const view = { z: V.z, tx: V.tx, ty: V.ty };
  const c = document.createElement('canvas');
  c.id = 'detail';
  c.width = Math.max(1, Math.round(vw * r));
  c.height = Math.max(1, Math.round(vh * r));
  c.style.width = vw + 'px';
  c.style.height = vh + 'px';
  const job = V.page.render(c, view.z * r, view.tx * r, view.ty * r);
  V.job = job;
  let res;
  try { res = await job.promise; } catch (e) { console.warn(e); return; }
  if (res === 'cancelled' || seq !== V.seq) return;
  V.job = null;
  V.d = view;
  detail.replaceWith(c);
  detail = c;
  applyTransforms();
}

function setView(z, tx, ty, delay) {
  V.z = z; V.tx = tx; V.ty = ty;
  clampView();
  applyTransforms();
  scheduleDetail(delay);
}
function zoomAt(factor, cx, cy, delay) {
  const z = Math.min(zMax(), Math.max(zMin(), V.z * factor));
  const k = z / V.z;
  setView(z, cx - (cx - V.tx) * k, cy - (cy - V.ty) * k, delay);
}
function fitView() {
  V.fit = fitScale();
  setView(V.fit, 0, 0, 0);
}

async function showPage(n) {
  if (V.job) { V.job.cancel(); V.job = null; }
  V.seq++;
  const page = await V.doc.getPage(n);
  V.page = page;
  V.pageNo = n;
  V.d = null;
  detail.width = detail.height = 1;

  paper.style.width = base.style.width = page.width + 'px';
  paper.style.height = base.style.height = page.height + 'px';
  // Low-resolution copy of the whole page: shown instantly while panning/zooming.
  const s = Math.min(Math.sqrt(1.5e6 / (page.width * page.height)), 4);
  base.width = Math.max(1, Math.round(page.width * s));
  base.height = Math.max(1, Math.round(page.height * s));
  const res = await page.render(base, base.width / page.width, 0, 0).promise;
  if (res === 'cancelled' || V.page !== page) return;

  const many = V.doc.pageCount > 1;
  $('pager').hidden = !many;
  $('pageBtn').textContent = `${n} / ${V.doc.pageCount}`;
  $('prevBtn').disabled = n <= 1;
  $('nextBtn').disabled = n >= V.doc.pageCount;
  fitView();
}

function makeThumb() {
  try {
    const max = 320;
    const k = Math.min(1, max / Math.max(base.width, base.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(base.width * k));
    c.height = Math.max(1, Math.round(base.height * k));
    const ctx = c.getContext('2d');
    if (V.kind === 'pdf' || V.kind === 'ps') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.drawImage(base, 0, 0, c.width, c.height);
    return c.toDataURL('image/webp', 0.8);
  } catch (_) { return ''; }
}

async function openFile(file, rec) {
  loading('ফাইল খোলা হচ্ছে…');
  let doc;
  try {
    const kind = (rec && rec.kind) || (await detectKind(file));
    if (!kind) throw new Error('এই ধরনের ফাইল সমর্থিত নয় (SVG, EPS, AI, PDF বা ছবি দিন)');
    doc = await openDocument(file, kind, rec && rec.converted);
    closeViewer(true);
    Object.assign(V, { doc, file, kind });
    const [label, cls] = labelOf(file.name, kind);
    $('badge').textContent = label;
    $('badge').className = 'badge ' + cls;
    $('fname').textContent = file.name;
    V.bg = kind === 'svg' || kind === 'svgz' || kind === 'image' ? 'checker' : 'white';
    paper.className = V.bg;
    $('home').hidden = true;
    $('viewer').hidden = false;
    $('viewer').classList.remove('immersive');
    if (!history.state || !history.state.viewer) history.pushState({ viewer: true }, '');
    await showPage(1);
    loading('');
    const converted = doc.converted || (rec && rec.converted) || null;
    if (file.size + (converted ? converted.size : 0) <= MAX_STORE_BYTES) {
      await recentSave({ name: file.name, size: file.size, kind, date: Date.now(), thumb: makeThumb(), blob: file, converted });
    }
  } catch (e) {
    console.error(e);
    loading('');
    if (doc && V.doc !== doc) doc.destroy();
    if (V.doc === doc && doc) { closeViewer(); }
    const msg = String((e && e.message) || e);
    toast(/password|Password/.test(msg) ? 'পাসওয়ার্ড ছাড়া ফাইলটি খোলা যাবে না' : 'ফাইলটি খোলা যায়নি: ' + msg.split('\n')[0], 5000);
  }
}

function closeViewer(keepScreen) {
  clearTimeout(V.timer);
  if (V.job) { V.job.cancel(); V.job = null; }
  V.seq++;
  if (V.doc) { try { V.doc.destroy(); } catch (_) {} }
  Object.assign(V, { doc: null, file: null, page: null, d: null });
  $('sheet').hidden = true;
  if (!keepScreen) {
    $('viewer').hidden = true;
    $('home').hidden = false;
    renderRecent();
  }
}

/* ----------------------------------------------------------------- gestures */

const pointers = new Map();
let gesture = null;   // { moved, startX, startY, t }
let lastTap = 0, tapTimer = 0;

stage.addEventListener('pointerdown', (e) => {
  if (!V.page) return;
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) gesture = { moved: false, startX: e.clientX, startY: e.clientY, t: performance.now() };
  else if (gesture) gesture.moved = true;
});
stage.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId);
  if (!p || !V.page) return;
  const pts = [...pointers.values()];
  if (pts.length === 1) {
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (gesture && !gesture.moved && Math.hypot(e.clientX - gesture.startX, e.clientY - gesture.startY) > 8) gesture.moved = true;
    if (gesture && gesture.moved) setView(V.z, V.tx + dx, V.ty + dy);
    p.x = e.clientX; p.y = e.clientY;
  } else if (pts.length === 2) {
    const [a, b] = pts;
    const d0 = Math.hypot(a.x - b.x, a.y - b.y), m0x = (a.x + b.x) / 2, m0y = (a.y + b.y) / 2;
    p.x = e.clientX; p.y = e.clientY;
    const d1 = Math.hypot(a.x - b.x, a.y - b.y), m1x = (a.x + b.x) / 2, m1y = (a.y + b.y) / 2;
    const z = Math.min(zMax(), Math.max(zMin(), V.z * (d0 > 0 ? d1 / d0 : 1)));
    const k = z / V.z;
    setView(z, m1x - (m0x - V.tx) * k, m1y - (m0y - V.ty) * k);
  }
});
function pointerEnd(e) {
  if (!pointers.delete(e.pointerId)) return;
  if (pointers.size > 0 || !gesture) return;
  const g = gesture;
  gesture = null;
  if (g.moved || e.type === 'pointercancel' || performance.now() - g.t > 400) return;
  const now = performance.now();
  if (now - lastTap < 300) {           // double tap: zoom in, or back to fit
    clearTimeout(tapTimer);
    lastTap = 0;
    if (V.z > V.fit * 1.05) fitView(); else zoomAt(3, e.clientX, e.clientY, 0);
  } else {                             // single tap: hide/show the toolbars
    lastTap = now;
    tapTimer = setTimeout(() => $('viewer').classList.toggle('immersive'), 300);
  }
}
stage.addEventListener('pointerup', pointerEnd);
stage.addEventListener('pointercancel', pointerEnd);
stage.addEventListener('wheel', (e) => {
  if (!V.page) return;
  e.preventDefault();
  zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX, e.clientY);
}, { passive: false });

/* ----------------------------------------------------------------- controls */

const center = () => { const [w, h] = stageSize(); return [w / 2, h / 2]; };
$('zoomInBtn').onclick = () => zoomAt(1.5, ...center(), 0);
$('zoomOutBtn').onclick = () => zoomAt(1 / 1.5, ...center(), 0);
$('fitBtn').onclick = () => fitView();
$('prevBtn').onclick = () => V.pageNo > 1 && showPage(V.pageNo - 1);
$('nextBtn').onclick = () => V.doc && V.pageNo < V.doc.pageCount && showPage(V.pageNo + 1);
$('pageBtn').onclick = () => {
  const v = parseInt(prompt(`কোন পৃষ্ঠায় যাবেন? (1–${V.doc.pageCount})`, String(V.pageNo)), 10);
  if (v >= 1 && v <= V.doc.pageCount) showPage(v);
};
$('bgBtn').onclick = () => {
  V.bg = BGS[(BGS.indexOf(V.bg) + 1) % BGS.length];
  paper.className = V.bg;
  toast({ white: 'সাদা ব্যাকগ্রাউন্ড', checker: 'স্বচ্ছ (চেকার) ব্যাকগ্রাউন্ড', dark: 'কালো ব্যাকগ্রাউন্ড', gray: 'ধূসর ব্যাকগ্রাউন্ড' }[V.bg], 1200);
};
$('backBtn').onclick = () => history.back();
window.addEventListener('popstate', () => { if (!$('viewer').hidden) closeViewer(); });
window.addEventListener('resize', () => { if (V.page) { V.fit = fitScale(); setView(V.z, V.tx, V.ty); } });

$('infoBtn').onclick = () => {
  const p = V.page, rows = [];
  const [label] = labelOf(V.file.name, V.kind);
  rows.push(['নাম', V.file.name]);
  rows.push(['ধরন', label + (V.doc.viaGhostscript ? ' (PostScript)' : V.kind === 'pdf' && label === 'AI' ? ' (PDF-সামঞ্জস্যপূর্ণ)' : '')]);
  rows.push(['ফাইলের আকার', fmtSize(V.file.size)]);
  if (p.unit === 'pt') {
    rows.push(['পৃষ্ঠার মাপ', `${round(p.width)} × ${round(p.height)} pt`]);
    rows.push(['মিলিমিটারে', `${round(p.width * 25.4 / 72)} × ${round(p.height * 25.4 / 72)} mm`]);
    rows.push(['ইঞ্চিতে', `${round(p.width / 72, 2)} × ${round(p.height / 72, 2)} in`]);
    rows.push(['পৃষ্ঠা / আর্টবোর্ড', String(V.doc.pageCount)]);
  } else {
    rows.push(['মাপ', `${round(p.width)} × ${round(p.height)} px`]);
    const si = V.doc.svgInfo;
    if (si && si.viewBox) rows.push(['viewBox', si.viewBox.map((n) => round(n, 2)).join(' ')]);
    if (si) rows.push(['এলিমেন্ট সংখ্যা', String(si.elements)]);
  }
  const dl = $('infoList');
  dl.textContent = '';
  for (const [k, v] of rows) {
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    dl.append(dt, dd);
  }
  $('sheet').hidden = false;
};
$('sheetClose').onclick = () => { $('sheet').hidden = true; };
$('sheet').onclick = (e) => { if (e.target === $('sheet')) $('sheet').hidden = true; };

/* --------------------------------------------------------------- PNG export */

const blobToBase64 = (blob) => new Promise((resolve, reject) => {
  const fr = new FileReader();
  fr.onload = () => resolve(String(fr.result).split(',')[1]);
  fr.onerror = () => reject(fr.error);
  fr.readAsDataURL(blob);
});

$('saveBtn').onclick = async () => {
  if (!V.page) return;
  loading('PNG তৈরি হচ্ছে…');
  try {
    const p = V.page;
    const long = Math.max(p.width, p.height);
    const s = Math.min(4096, Math.max(2048, long * 2)) / long;
    const c = document.createElement('canvas');
    c.width = Math.round(p.width * s);
    c.height = Math.round(p.height * s);
    if (V.bg === 'white') { const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
    await p.render(c, s, 0, 0).promise;
    const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
    const name = V.file.name.replace(/\.[^.]+$/, '') + (V.doc.pageCount > 1 ? `-p${V.pageNo}` : '') + '.png';
    loading('');
    if (isNative()) {
      const { Filesystem, Share } = window.Capacitor.Plugins;
      const res = await Filesystem.writeFile({ path: name, data: await blobToBase64(blob), directory: 'CACHE' });
      await Share.share({ title: name, files: [res.uri] });
      return;
    }
    const f = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ files: [f], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    toast(`${name} সেভ হয়েছে (${c.width}×${c.height})`);
  } catch (e) {
    console.error(e);
    loading('');
    if (!/cancel/i.test(String(e && e.message))) toast('PNG সেভ করা যায়নি');
  }
};

/* ------------------------------------------------------------- opening files */

async function openFiles(files) {
  const list = [...files];
  if (!list.length) return;
  if (list.length === 1) return openFile(list[0]);
  // Several files: add them all to the recent list, then show the list.
  let ok = 0;
  for (let i = 0; i < list.length; i++) {
    loading(`ফাইল যোগ হচ্ছে… ${i + 1} / ${list.length}`);
    const file = list[i];
    let doc;
    try {
      const kind = await detectKind(file);
      if (!kind) continue;
      doc = await openDocument(file, kind);
      loading(`ফাইল যোগ হচ্ছে… ${i + 1} / ${list.length}`);
      const page = await doc.getPage(1);
      const c = document.createElement('canvas');
      const k = 320 / Math.max(page.width, page.height);
      c.width = Math.max(1, Math.round(page.width * k));
      c.height = Math.max(1, Math.round(page.height * k));
      if (kind === 'pdf' || kind === 'ps') { const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
      await page.render(c, k, 0, 0).promise;
      const converted = doc.converted || null;
      if (file.size + (converted ? converted.size : 0) <= MAX_STORE_BYTES) {
        await recentSave({ name: file.name, size: file.size, kind, date: Date.now() + i, thumb: c.toDataURL('image/webp', 0.8), blob: file, converted });
        ok++;
      }
    } catch (e) { console.warn(file.name, e); } finally { if (doc) doc.destroy(); }
  }
  loading('');
  await renderRecent();
  toast(ok === list.length ? `${ok}টি ফাইল যোগ হয়েছে` : `${list.length}টির মধ্যে ${ok}টি ফাইল যোগ হয়েছে`);
}

$('openBtn').onclick = () => $('fileInput').click();
$('fileInput').onchange = (e) => { const f = [...e.target.files]; e.target.value = ''; openFiles(f); };
$('clearBtn').onclick = async () => {
  if (!confirm('সাম্প্রতিক ফাইলের তালিকা মুছে ফেলবেন? (আপনার আসল ফাইল মুছবে না)')) return;
  await idb('readwrite', (s) => s.clear());
  renderRecent();
};

// Drag and drop (desktop / tablets with a file manager side by side).
window.addEventListener('dragover', (e) => { e.preventDefault(); $('openBtn').classList.add('drag'); });
window.addEventListener('dragleave', () => $('openBtn').classList.remove('drag'));
window.addEventListener('drop', (e) => {
  e.preventDefault();
  $('openBtn').classList.remove('drag');
  if (e.dataTransfer && e.dataTransfer.files.length) openFiles(e.dataTransfer.files);
});

// "Open with" for the installed web app.
if ('launchQueue' in window) {
  window.launchQueue.setConsumer(async (params) => {
    if (params.files && params.files.length) openFiles(await Promise.all(params.files.map((h) => h.getFile())));
  });
}

if ('serviceWorker' in navigator && !isNative() && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

if (history.state && history.state.viewer) history.replaceState(null, '');
renderRecent();
