import { connect, parsePairing, formatCode, normalizeCode, deriveKeys, DEFAULT_RENDEZVOUS } from './conn.js';

/* ───────────────────────────── basics ───────────────────────────── */

const $ = (id) => document.getElementById(id);
const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const plugin = (name) => (native() ? window.Capacitor.Plugins[name] : null);

const ICONS = {
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20v.01M17 20h4v-3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  cursor: '<path d="M5 3l14 8-6 1.5 3.5 6.5-2.6 1.4L10.5 14 6 18z"/>',
  pcoff: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 8l6 4M15 8l-6 4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  sleep: '<path d="M4 6h6l-6 7h6M13 11h7l-7 8h7"/>',
  restart: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  power: '<path d="M12 3v9M6.3 7.3a8 8 0 1 0 11.4 0"/>',
  volminus: '<path d="M4 9v6h4l5 4V5L8 9zM17 12h4"/>',
  volplus: '<path d="M4 9v6h4l5 4V5L8 9zM16 12h5M18.5 9.5v5"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9zM16 9.5l5 5M21 9.5l-5 5"/>',
  prev: '<path d="M19 5v14l-10-7zM5 5v14"/>',
  next: '<path d="M5 5v14l10-7zM19 5v14"/>',
  play: '<path d="M6 4v16l8-8zM17 5v14M21 5v14"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/>',
  drive: '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M5.5 13L8 5h8l2.5 8M7 16.5h.01M11 16.5h6"/>',
  clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9 11h6M9 15h4"/>',
  apps: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  term: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  upload: '<path d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14"/>',
  send: '<path d="M4 12l16-8-6 16-3-7z"/>',
  kb: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  keys: '<path d="M4 8h5v5H4zM15 8h5v5h-5zM9.5 16h5M12 4v3"/>',
  touch: '<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L5 14.5a1.5 1.5 0 0 1 2.5-1.6L9 14.5"/>',
  pad: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18M12 14v6"/>',
  rclick: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 3v7M12 10h6" /><path d="M12 3a6 6 0 0 1 6 6v1h-6z" fill="currentColor" stroke="none"/>',
  dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
};
const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
for (const el of document.querySelectorAll('[data-i]')) el.innerHTML = icon(el.dataset.i);

const store = {
  get(k, d) { try { const v = localStorage.getItem('pcr.' + k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem('pcr.' + k, JSON.stringify(v)); } catch (_) {} },
  del(k) { try { localStorage.removeItem('pcr.' + k); } catch (_) {} },
};

let toastTimer;
function toast(msg, ms = 2600) {
  const t = $('toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}
const buzz = (ms = 12) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };

// Bottom-sheet dialog. Resolves true/false, or the chosen option's value.
function dialog({ title, text = '', ok = 'ঠিক আছে', cancel = 'বাতিল', danger = false, options = null }) {
  return new Promise((resolve) => {
    $('mTitle').textContent = title; $('mText').textContent = text;
    const body = $('mBody'); body.textContent = ''; body.className = '';
    const done = (v) => { $('modal').hidden = true; $('modal').onclick = null; resolve(v); };
    const btns = $('modal').querySelector('.modal-btns');
    if (options) {
      body.className = 'sheet-opts';
      for (const o of options) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'btn' + (o.primary ? ' primary' : '') + (o.danger ? ' danger' : '');
        b.textContent = o.label; b.onclick = () => done(o.value);
        body.append(b);
      }
      $('mOk').hidden = true; btns.classList.add('one');
    } else {
      $('mOk').hidden = false; btns.classList.toggle('one', !cancel);
      $('mOk').textContent = ok; $('mOk').className = 'btn ' + (danger ? 'danger' : 'primary');
      $('mOk').onclick = () => done(true);
    }
    $('mCancel').hidden = !cancel; $('mCancel').textContent = cancel || '';
    $('mCancel').onclick = () => done(options ? null : false);
    $('modal').onclick = (e) => { if (e.target === $('modal')) done(options ? null : false); };
    $('modal').hidden = false;
  });
}

const fmtSize = (n) => (n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB' : n < 1073741824 ? (n / 1048576).toFixed(1) + ' MB' : (n / 1073741824).toFixed(2) + ' GB');
function fmtAgo(ms) {
  const s = Math.max(0, (Date.now() - ms) / 1000);
  if (s < 90) return 'এইমাত্র';
  if (s < 3600) return Math.round(s / 60) + ' মিনিট আগে';
  if (s < 86400) return Math.round(s / 3600) + ' ঘণ্টা আগে';
  return Math.round(s / 86400) + ' দিন আগে';
}
function fmtUptime(s) {
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + ' মি';
  if (s < 86400) return Math.floor(s / 3600) + ' ঘ ' + Math.round((s % 3600) / 60) + ' মি';
  return Math.floor(s / 86400) + ' দিন ' + Math.round((s % 86400) / 3600) + ' ঘ';
}

/* ───────────────────────────── navigation ───────────────────────────── */

const VIEWS = ['pair', 'scan', 'home', 'screen', 'files', 'clip', 'procs', 'term', 'settings'];
let currentView = '';
const leaveHooks = {};
function render(view) {
  if (currentView && leaveHooks[currentView] && currentView !== view) leaveHooks[currentView]();
  for (const v of VIEWS) $('v-' + v).hidden = v !== view;
  currentView = view;
  window.scrollTo(0, 0);
}
function go(view) { history.pushState({ view }, ''); render(view); enterHooks[view] && enterHooks[view](); }
function setRoot(view) { history.replaceState({ view, root: true }, ''); render(view); enterHooks[view] && enterHooks[view](); }
const enterHooks = {};
window.addEventListener('popstate', (e) => {
  if (!$('modal').hidden) { $('mCancel').click(); }
  const view = (e.state && e.state.view) || (pc ? 'home' : 'pair');
  render(view);
  enterHooks[view] && enterHooks[view]();
});
for (const b of document.querySelectorAll('[data-back]')) b.onclick = () => history.back();

/* ───────────────────────────── connection ───────────────────────────── */

let pc = store.get('pc', null);
let conn = null;
let status = 'idle';        // idle | connecting | lan | remote | offline | badcode
let retryTimer = 0;
let info = null;

function setStatus(s) {
  status = s;
  const el = $('status');
  const label = { connecting: 'সংযোগ হচ্ছে…', lan: 'যুক্ত · একই Wi-Fi (দ্রুত)', remote: 'যুক্ত · ইন্টারনেট দিয়ে', offline: 'অফলাইন', badcode: 'কোড মিলছে না', idle: '' }[s];
  el.className = 'status ' + (s === 'lan' || s === 'remote' ? 'on' : s === 'connecting' ? 'busy' : 'off');
  el.lastElementChild.textContent = label;
  const online = s === 'lan' || s === 'remote';
  $('online').hidden = !online;
  $('offline').hidden = online || s === 'connecting' && !$('offline').dataset.shown;
  if (s === 'offline' || s === 'badcode') {
    $('offline').hidden = false; $('offline').dataset.shown = '1';
    $('offTitle').textContent = s === 'badcode' ? 'কোড মিলছে না' : 'পিসি পাওয়া যাচ্ছে না';
    $('offText').textContent = s === 'badcode'
      ? 'পিসিতে নতুন কোড তৈরি হয়ে থাকতে পারে। সেটিংস থেকে পিসি সরিয়ে আবার যুক্ত করুন।'
      : 'পিসি বন্ধ বা স্লিপে থাকতে পারে, অথবা ইন্টারনেটে যুক্ত নেই।' + (pc && pc.lastSeen ? '\nশেষ দেখা গেছে: ' + fmtAgo(pc.lastSeen) : '');
  }
  if (online) delete $('offline').dataset.shown;
  $('retryBtn').disabled = s === 'connecting';
  $('retryBtn').textContent = s === 'connecting' ? 'খোঁজা হচ্ছে…' : 'আবার চেষ্টা করুন';
  $('setPcVia').textContent = label || '—';
}

async function connectNow() {
  if (!pc || status === 'connecting' || conn) return;
  clearTimeout(retryTimer);
  setStatus('connecting');
  try {
    const c = await connect(pc, (p) => store.set('pc', p));
    if (!pc) { c.close(); return; }
    conn = c;
    if (c.pcName && c.pcName !== pc.name) { pc.name = c.pcName; store.set('pc', pc); }
    $('pcName').textContent = $('setPcName').textContent = pc.name || 'আমার পিসি';
    c.onclose = () => {
      if (conn !== c) return;
      conn = null; info = null;
      if (currentView !== 'home' && currentView !== 'settings' && currentView !== 'pair' && currentView !== 'scan') {
        toast('পিসির সাথে সংযোগ বিচ্ছিন্ন হয়েছে');
        history.back();
      }
      setStatus('connecting'); status = 'idle';
      retryTimer = setTimeout(connectNow, 1200);
    };
    setStatus(c.via);
    onConnected();
  } catch (e) {
    setStatus(e.badCode ? 'badcode' : 'offline');
    if (!e.badCode && document.visibilityState === 'visible') retryTimer = setTimeout(connectNow, 6000);
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && pc && !conn) connectNow();
});
$('retryBtn').onclick = () => connectNow();

const rq = (meta, payload, timeout) => (conn ? conn.request(meta, payload, timeout) : Promise.reject(new Error('disconnected')));

/* ───────────────────────────── home ───────────────────────────── */

let infoTimer = 0, thumbTimer = 0;
async function refreshInfo() {
  if (!conn || currentView !== 'home') return;
  try {
    const r = await rq({ t: 'info' });
    info = r.info;
    $('stCpu').textContent = info.cpu >= 0 ? info.cpu + '%' : '—';
    $('barCpu').style.width = Math.max(0, info.cpu) + '%';
    const ram = info.memTotal ? Math.round((info.memUsed / info.memTotal) * 100) : 0;
    $('stRam').textContent = info.memTotal ? ram + '%' : '—';
    $('barRam').style.width = ram + '%';
    if (info.battery >= 0) {
      $('stThirdLabel').textContent = info.charging ? 'ব্যাটারি · চার্জ হচ্ছে' : 'ব্যাটারি';
      $('stThird').textContent = info.battery + '%';
    } else {
      $('stThirdLabel').textContent = 'চালু আছে';
      $('stThird').textContent = fmtUptime(info.uptime);
    }
    $('osLine').textContent = `${info.os} · ${info.user} · চালু আছে ${fmtUptime(info.uptime)}`;
  } catch (_) {}
}

// A single small frame for the preview picture on the home screen.
async function refreshThumb() {
  if (!conn || currentView !== 'home') return;
  const c = conn;
  c.on('frame', async (meta, payload) => {
    c.on('frame', null);
    c.send({ t: 'ack' });
    c.send({ t: 'screen', on: false });
    try {
      const bmp = await createImageBitmap(new Blob([payload], { type: 'image/jpeg' }));
      const cv = $('thumb');
      cv.width = bmp.width; cv.height = bmp.height;
      cv.getContext('2d').drawImage(bmp, 0, 0);
      bmp.close();
    } catch (_) {}
  });
  c.send({ t: 'screen', on: true, maxW: 640, q: 50, display: 0 });
}
function onConnected() {
  if (currentView === 'home') enterHooks.home();
}
enterHooks.home = () => {
  clearInterval(infoTimer); clearInterval(thumbTimer);
  if (pc) $('pcName').textContent = $('setPcName').textContent = pc.name || 'আমার পিসি';
  refreshInfo(); refreshThumb();
  infoTimer = setInterval(refreshInfo, 4000);
  thumbTimer = setInterval(refreshThumb, 12000);
};
leaveHooks.home = () => { clearInterval(infoTimer); clearInterval(thumbTimer); if (conn) conn.on('frame', null); };

const POWER = {
  lock: ['পিসি লক করবেন?', 'পিসি লক হয়ে যাবে। লক স্ক্রিন মোবাইল থেকে খোলা যায় না — পরে পিসিতে গিয়ে পাসওয়ার্ড দিতে হবে।', 'লক করুন', false],
  screenoff: ['স্ক্রিন বন্ধ করবেন?', 'পিসির মনিটর বন্ধ হবে, পিসি চালু থাকবে।', 'বন্ধ করুন', false],
  sleep: ['পিসি স্লিপে পাঠাবেন?', 'স্লিপে গেলে মোবাইল থেকে আর জাগানো যাবে না — পিসিতে গিয়ে জাগাতে হবে।', 'স্লিপে পাঠান', false],
  restart: ['পিসি রিস্টার্ট করবেন?', 'খোলা সব প্রোগ্রাম বন্ধ হবে; সেভ না করা কাজ হারিয়ে যেতে পারে। চালু হয়ে লগইন হলে আবার সংযোগ করা যাবে।', 'রিস্টার্ট করুন', true],
  shutdown: ['পিসি বন্ধ করবেন?', 'খোলা সব প্রোগ্রাম বন্ধ হবে; সেভ না করা কাজ হারিয়ে যেতে পারে। বন্ধ পিসি মোবাইল থেকে চালু করা যায় না।', 'বন্ধ করুন', true],
};
for (const b of document.querySelectorAll('[data-power]')) {
  b.onclick = async () => {
    const [title, text, ok, danger] = POWER[b.dataset.power];
    if (!(await dialog({ title, text, ok, danger }))) return;
    try { await rq({ t: 'power', a: b.dataset.power }); toast('নির্দেশ পাঠানো হয়েছে'); } catch (_) { toast('পাঠানো যায়নি'); }
  };
}
for (const b of document.querySelectorAll('[data-key]')) {
  b.onclick = () => { if (conn) { conn.send({ t: 'key', k: b.dataset.key }); buzz(8); } };
}
for (const b of document.querySelectorAll('[data-go]')) b.onclick = () => go(b.dataset.go);
$('settingsBtn').onclick = () => go('settings');
$('heroBtn').onclick = () => go('screen');

/* ───────────────────────────── remote screen ───────────────────────────── */

const stage = $('stage'), scr = $('screen'), sctx = scr.getContext('2d'), curEl = $('cursor'), kb = $('kb');
const S = {
  fw: 0, fh: 0, z: 1, tx: 0, ty: 0, fit: 1, cx: -1, cy: -1, display: 0,
  mode: store.get('mode', 'touch'), mods: new Set(), frames: 0, fpsT: 0, wake: null, hintT: 0,
};
const QUALITY = { low: [960, 40], mid: [1280, 55], high: [1920, 75] };
function qualityNow() {
  let q = store.get('quality', 'auto');
  if (q === 'auto') q = conn && conn.via === 'lan' ? 'high' : 'mid';
  return QUALITY[q] || QUALITY.mid;
}
function requestStream() {
  if (!conn) return;
  const [maxW, q] = qualityNow();
  conn.send({ t: 'screen', on: true, maxW, q, display: S.display });
}

function layout() {
  if (!S.fw) return;
  const w = stage.clientWidth, h = stage.clientHeight;
  S.fit = Math.min(w / S.fw, h / S.fh);
  S.z = Math.min(8, Math.max(1, S.z));
  const sw = S.fw * S.fit * S.z, sh = S.fh * S.fit * S.z;
  S.tx = sw <= w ? (w - sw) / 2 : Math.min(0, Math.max(w - sw, S.tx));
  S.ty = sh <= h ? (h - sh) / 2 : Math.min(0, Math.max(h - sh, S.ty));
  scr.style.transform = `translate(${S.tx}px, ${S.ty}px) scale(${S.fit * S.z})`;
  placeCursor();
}
function placeCursor() {
  if (S.cx < 0 || !S.fw) { curEl.style.display = 'none'; return; }
  curEl.style.display = '';
  const k = S.fit * S.z;
  curEl.style.transform = `translate(${S.tx + S.cx * S.fw * k - 4}px, ${S.ty + S.cy * S.fh * k - 2}px)`;
}
// In touchpad mode the finger is not on the pointer, so keep the pointer in view.
function followCursor() {
  if (S.mode !== 'pad' || S.z <= 1 || S.cx < 0) return;
  const w = stage.clientWidth, h = stage.clientHeight, k = S.fit * S.z, m = 60;
  const x = S.tx + S.cx * S.fw * k, y = S.ty + S.cy * S.fh * k;
  if (x < m) S.tx += m - x; else if (x > w - m) S.tx -= x - (w - m);
  if (y < m) S.ty += m - y; else if (y > h - m) S.ty -= y - (h - m);
  layout();
}

async function onFrame(meta, payload) {
  const c = conn;
  try {
    const bmp = await createImageBitmap(new Blob([payload], { type: 'image/jpeg' }));
    if (scr.width !== bmp.width || scr.height !== bmp.height) {
      scr.width = bmp.width; scr.height = bmp.height;
      scr.style.width = bmp.width + 'px'; scr.style.height = bmp.height + 'px';
      S.fw = bmp.width; S.fh = bmp.height;
      $('scrLoading').hidden = true;
      layout();
    }
    sctx.drawImage(bmp, 0, 0);
    bmp.close();
  } catch (_) {}
  if (c) c.send({ t: 'ack' });
  S.cx = meta.cx; S.cy = meta.cy; S.sw = meta.sw;
  placeCursor(); followCursor();
  S.frames++;
  const now = performance.now();
  if (now - S.fpsT > 1000) {
    $('fps').textContent = `${Math.round((S.frames * 1000) / (now - S.fpsT))} fps · ${conn && conn.via === 'lan' ? 'Wi-Fi' : 'ইন্টারনেট'}`;
    S.frames = 0; S.fpsT = now;
  }
}

function showHint(text, ms = 3200) {
  const h = $('hint');
  h.textContent = text; h.hidden = false;
  clearTimeout(S.hintT);
  S.hintT = setTimeout(() => { h.hidden = true; }, ms);
}
function setMode(mode, announce) {
  S.mode = mode; store.set('mode', mode);
  $('modeLbl').textContent = mode === 'touch' ? 'টাচ' : 'টাচপ্যাড';
  $('modeBtn').firstElementChild.innerHTML = icon(mode === 'touch' ? 'touch' : 'pad');
  if (announce) {
    showHint(mode === 'touch'
      ? 'টাচ মোড: যেখানে ট্যাপ করবেন সেখানে ক্লিক হবে। চেপে ধরলে রাইট ক্লিক, চেপে ধরে টানলে ড্র্যাগ।'
      : 'টাচপ্যাড মোড: আঙুল টেনে পয়েন্টার সরান, ট্যাপ করলে ক্লিক। দুই আঙুলে টানলে স্ক্রল।', 4500);
  }
}

enterHooks.screen = () => {
  if (!conn) { history.back(); return; }
  S.z = 1; S.fw = 0; S.frames = 0; S.fpsT = performance.now(); S.mods.clear(); syncMods();
  scr.width = scr.height = 0;
  $('scrLoading').hidden = false; $('fps').textContent = ''; $('keysPanel').hidden = true; $('keysBtn').classList.remove('on');
  setMode(S.mode, false);
  conn.on('frame', onFrame);
  conn.on('cur', (m) => { S.cx = m.cx; S.cy = m.cy; placeCursor(); followCursor(); });
  requestStream();
  if (!store.get('hinted', false)) { store.set('hinted', true); setTimeout(() => setMode(S.mode, true), 600); }
  if (navigator.wakeLock) navigator.wakeLock.request('screen').then((w) => { S.wake = w; }).catch(() => {});
  fitViewport();
};
leaveHooks.screen = () => {
  if (conn) { conn.send({ t: 'screen', on: false }); conn.on('frame', null); conn.on('cur', null); }
  kb.blur();
  if (S.wake) { S.wake.release().catch(() => {}); S.wake = null; }
  $('v-screen').style.height = '';
};
$('scrBack').onclick = () => history.back();

// Keep the picture above the on-screen keyboard.
function fitViewport() {
  if (currentView !== 'screen') return;
  const vv = window.visualViewport;
  $('v-screen').style.height = vv ? vv.height + 'px' : '';
  layout();
}
if (window.visualViewport) window.visualViewport.addEventListener('resize', fitViewport);
window.addEventListener('resize', fitViewport);

/* ── touch gestures ── */

const ptrs = new Map();
let G = null;                 // current gesture
let lastTap = { t: 0, x: 0, y: 0 };
let moveQueued = null, moveRaf = 0, relAcc = { x: 0, y: 0 }, wheelAcc = 0;

const toNorm = (px, py) => {
  const k = S.fit * S.z;
  return [Math.min(1, Math.max(0, (px - S.tx) / k / S.fw)), Math.min(1, Math.max(0, (py - S.ty) / k / S.fh))];
};
const stagePt = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function sendMove(px, py, immediate) {
  const [x, y] = toNorm(px, py);
  S.cx = x; S.cy = y; placeCursor();
  if (immediate) { moveQueued = null; conn && conn.send({ t: 'm', a: 'move', x, y, display: S.display }); return; }
  moveQueued = { t: 'm', a: 'move', x, y, display: S.display };
  if (!moveRaf) moveRaf = requestAnimationFrame(flushMove);
}
function sendRel(dx, dy) {
  relAcc.x += dx; relAcc.y += dy;
  if (!moveRaf) moveRaf = requestAnimationFrame(flushMove);
}
function flushMove() {
  moveRaf = 0;
  if (!conn) return;
  if (moveQueued) { conn.send(moveQueued); moveQueued = null; }
  const dx = Math.trunc(relAcc.x), dy = Math.trunc(relAcc.y);
  if (dx || dy) { relAcc.x -= dx; relAcc.y -= dy; conn.send({ t: 'm', a: 'rel', dx, dy }); }
}
const click = (b = 'l', n = 1) => conn && conn.send({ t: 'm', a: 'click', b, n });
const button = (down, b = 'l') => conn && conn.send({ t: 'm', a: down ? 'down' : 'up', b });

stage.addEventListener('pointerdown', (e) => {
  if (!S.fw || !conn) return;
  e.preventDefault();
  stage.setPointerCapture(e.pointerId);
  const [x, y] = stagePt(e);
  ptrs.set(e.pointerId, { x, y });
  if (ptrs.size === 1) {
    const now = performance.now();
    const quick = now - lastTap.t < 320 && Math.hypot(x - lastTap.x, y - lastTap.y) < 40;
    G = { type: 'one', sx: x, sy: y, lx: x, ly: y, t: now, moved: false, held: false, drag: false, second: quick };
    G.timer = setTimeout(() => { if (G && G.type === 'one' && !G.moved) { G.held = true; buzz(25); } }, 480);
    // Touchpad: tap, then touch again and move = drag.
    if (S.mode === 'pad' && quick) { G.drag = true; button(true); }
  } else if (ptrs.size === 2) {
    if (G) { clearTimeout(G.timer); if (G.drag) button(false); }
    const [a, b] = [...ptrs.values()];
    G = { type: 'two', kind: '', d0: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, sx: (a.x + b.x) / 2, sy: (a.y + b.y) / 2, t: performance.now(), dist: Math.hypot(a.x - b.x, a.y - b.y) };
  }
});

stage.addEventListener('pointermove', (e) => {
  const p = ptrs.get(e.pointerId);
  if (!p || !G) return;
  const [x, y] = stagePt(e);
  p.x = x; p.y = y;
  if (G.type === 'one' && ptrs.size === 1) {
    const dx = x - G.lx, dy = y - G.ly;
    G.lx = x; G.ly = y;
    if (!G.moved && Math.hypot(x - G.sx, y - G.sy) > 9) {
      G.moved = true; clearTimeout(G.timer);
      if (S.mode === 'touch' && G.held) { G.drag = true; sendMove(G.sx, G.sy, true); button(true); }
    }
    if (!G.moved) return;
    if (S.mode === 'pad') {
      const speed = Math.hypot(dx, dy);
      const gain = (1.3 + Math.min(2.2, speed / 14)) * (S.fw ? (S.sw || 1920) / 1300 : 1);
      sendRel(dx * gain, dy * gain);
    } else if (G.drag) {
      sendMove(x, y);
    } else if (S.z > 1.02) {
      S.tx += dx; S.ty += dy; layout();
    } else {
      sendMove(x, y);              // not zoomed: finger moves the pointer (hover)
    }
  } else if (G.type === 'two' && ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    if (!G.kind) {
      if (Math.abs(d - G.d0) > 26) G.kind = 'pinch';
      else if (Math.hypot(mx - G.sx, my - G.sy) > 14) G.kind = 'scroll';
    }
    if (G.kind === 'pinch') {
      const z = Math.min(8, Math.max(1, S.z * (d / G.dist)));
      const k = z / S.z;
      S.tx = mx - (G.mx - S.tx) * k; S.ty = my - (G.my - S.ty) * k; S.z = z;
      layout();
    } else if (G.kind === 'scroll') {
      wheelAcc += (my - G.my) * 4;
      const step = Math.trunc(wheelAcc / 30) * 30;
      if (step) { wheelAcc -= step; conn && conn.send({ t: 'm', a: 'wheel', dy: step }); }
    }
    G.dist = d; G.mx = mx; G.my = my;
  }
});

function pointerEnd(e) {
  if (!ptrs.delete(e.pointerId) || !G) return;
  const g = G;
  if (g.type === 'two') {
    if (ptrs.size > 0) return;
    G = null; wheelAcc = 0;
    if (!g.kind && performance.now() - g.t < 350 && e.type === 'pointerup') {       // two-finger tap
      if (S.mode === 'touch') sendMove(g.sx, g.sy, true);
      click('r'); buzz(18);
    }
    return;
  }
  clearTimeout(g.timer);
  G = null;
  if (e.type === 'pointercancel') { if (g.drag) button(false); return; }
  if (g.drag) { flushMove(); button(false); return; }
  if (g.moved) return;
  if (g.held) {                                   // long press
    if (S.mode === 'touch') sendMove(g.sx, g.sy, true);
    click('r');
    return;
  }
  if (S.mode === 'touch') sendMove(g.sx, g.sy, true);
  click('l'); buzz(6);
  lastTap = { t: performance.now(), x: g.sx, y: g.sy };
}
stage.addEventListener('pointerup', pointerEnd);
stage.addEventListener('pointercancel', pointerEnd);
stage.addEventListener('contextmenu', (e) => e.preventDefault());
stage.addEventListener('wheel', (e) => { e.preventDefault(); conn && conn.send({ t: 'm', a: 'wheel', dy: -Math.sign(e.deltaY) * 120 }); }, { passive: false });

/* ── keyboard ── */

const SENT = '    ';     // filler so Backspace always has something to delete
let kbPrev = SENT, composing = false;
function kbReset() { kb.value = SENT; kbPrev = SENT; try { kb.setSelectionRange(SENT.length, SENT.length); } catch (_) {} }
function syncMods() { for (const b of document.querySelectorAll('.k.mod')) b.classList.toggle('on', S.mods.has(b.dataset.mod)); }
function sendKey(k, extraMods) {
  if (!conn) return;
  const mods = [...new Set([...(extraMods || []), ...S.mods])];
  conn.send({ t: 'key', k, mods });
  if (S.mods.size) { S.mods.clear(); syncMods(); }
}
function sendText(s) {
  if (!conn || !s) return;
  if (S.mods.size && [...s].length === 1) { sendKey(s === '\n' ? 'enter' : s); return; }
  conn.send({ t: 'text', s });
}
kb.addEventListener('compositionstart', () => { composing = true; });
kb.addEventListener('compositionend', () => { composing = false; setTimeout(() => { if (!composing) kbReset(); }, 0); });
kb.addEventListener('input', () => {
  const cur = kb.value, prev = kbPrev;
  let p = 0;
  const a = [...prev], b = [...cur];
  while (p < a.length && p < b.length && a[p] === b[p]) p++;
  for (let i = a.length - p; i > 0; i--) sendKey('backspace');
  sendText(b.slice(p).join(''));
  kbPrev = cur;
  if (!composing || cur.length > 200 || cur.length < 2) kbReset();
});
const HW_KEYS = { Enter: 'enter', Backspace: 'backspace', Tab: 'tab', Escape: 'escape', Delete: 'delete', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Home: 'home', End: 'end', PageUp: 'pageup', PageDown: 'pagedown' };
kb.addEventListener('keydown', (e) => {
  if (e.isComposing || e.keyCode === 229) return;
  const mods = [];
  if (e.ctrlKey) mods.push('ctrl'); if (e.altKey) mods.push('alt'); if (e.metaKey) mods.push('win');
  if (/^F\d{1,2}$/.test(e.key)) { e.preventDefault(); sendKey(e.key.toLowerCase(), mods); return; }
  if (HW_KEYS[e.key] && (e.key !== 'Backspace' && e.key !== 'Enter' || mods.length)) {
    e.preventDefault(); if (e.shiftKey) mods.push('shift'); sendKey(HW_KEYS[e.key], mods); return;
  }
  if (mods.length && e.key.length === 1) { e.preventDefault(); if (e.shiftKey) mods.push('shift'); sendKey(e.key.toLowerCase(), mods); }
});
kb.addEventListener('blur', () => $('kbBtn').classList.remove('on'));
kb.addEventListener('focus', () => { $('kbBtn').classList.add('on'); kbReset(); });
$('kbBtn').onclick = () => { if (document.activeElement === kb) kb.blur(); else kb.focus(); };
$('keysBtn').onclick = () => { const p = $('keysPanel'); p.hidden = !p.hidden; $('keysBtn').classList.toggle('on', !p.hidden); layout(); };
$('keysPanel').addEventListener('pointerdown', (e) => e.preventDefault());   // keep the keyboard open
$('scrBar').addEventListener('pointerdown', (e) => { if (e.target.closest('#kbBtn')) return; if (document.activeElement === kb) e.preventDefault(); });
$('keysPanel').addEventListener('click', (e) => {
  const b = e.target.closest('.k');
  if (!b) return;
  buzz(6);
  if (b.dataset.mod) { S.mods.has(b.dataset.mod) ? S.mods.delete(b.dataset.mod) : S.mods.add(b.dataset.mod); syncMods(); }
  else if (b.dataset.k) sendKey(b.dataset.k);
  else if (b.dataset.combo) { const parts = b.dataset.combo.split('+'); sendKey(parts.pop(), parts); }
});
$('modeBtn').onclick = () => setMode(S.mode === 'touch' ? 'pad' : 'touch', true);
$('rclickBtn').onclick = () => { click('r'); buzz(18); };
$('moreBtn').onclick = async () => {
  const opts = [
    { label: 'পুরো স্ক্রিন ফিট করুন', value: 'fit' },
    { label: 'ডাবল ক্লিক', value: 'dbl' },
    { label: 'স্ক্রিনের মান: সাশ্রয়ী (দ্রুত)', value: 'low' },
    { label: 'স্ক্রিনের মান: স্বাভাবিক', value: 'mid' },
    { label: 'স্ক্রিনের মান: ধারালো', value: 'high' },
  ];
  const n = info && info.displays ? info.displays.length : 1;
  if (n > 1) opts.unshift({ label: `পরের মনিটর দেখান (${((S.display + 1) % n) + 1}/${n})`, value: 'display' });
  const v = await dialog({ title: 'আরও', options: opts, cancel: 'বন্ধ করুন' });
  if (v === 'fit') { S.z = 1; layout(); }
  else if (v === 'dbl') click('l', 2);
  else if (v === 'display') { S.display = (S.display + 1) % n; S.z = 1; requestStream(); }
  else if (v) { store.set('quality', v); $('setQuality').value = v; requestStream(); }
};

/* ───────────────────────────── files ───────────────────────────── */

let cwd = '';
const FS_ERR = { 'access denied': 'এই ফোল্ডার খোলার অনুমতি নেই', 'not found': 'পাওয়া যায়নি' };
async function loadDir(path) {
  const list = $('fileList');
  list.innerHTML = '<div class="empty">আনা হচ্ছে…</div>';
  let r;
  try { r = await rq({ t: 'ls', path }); } catch (e) {
    list.innerHTML = `<div class="empty">${FS_ERR[e.message] || 'ফোল্ডার খোলা যায়নি'}</div>`;
    return;
  }
  cwd = r.path;
  $('upBtn').disabled = !cwd;
  const crumbs = $('crumbs');
  crumbs.textContent = '';
  const addCrumb = (label, p) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => loadDir(p); crumbs.append(b); };
  addCrumb('এই পিসি', '');
  if (cwd) {
    const sep = cwd.includes('\\') ? '\\' : '/';
    const parts = cwd.split(sep).filter(Boolean);
    let acc = sep === '/' ? '' : '';
    parts.forEach((part, i) => {
      acc = sep === '\\' ? (i === 0 ? part + '\\' : acc + (acc.endsWith('\\') ? '' : '\\') + part) : acc + '/' + part;
      addCrumb(part, acc);
    });
  }
  crumbs.scrollLeft = 1e6;
  list.textContent = '';
  if (!r.entries.length) { list.innerHTML = '<div class="empty">এই ফোল্ডার খালি</div>'; return; }
  for (const f of r.entries) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'frow' + (f.kind === 'drive' ? ' drive' : f.dir ? ' dir' : '');
    const ic = document.createElement('span'); ic.className = 'fi'; ic.innerHTML = icon(f.kind === 'drive' ? 'drive' : f.dir ? 'folder' : 'file');
    const mid = document.createElement('span');
    const name = document.createElement('b'); name.textContent = f.name;
    const sub = document.createElement('small');
    sub.textContent = f.kind === 'drive' ? 'ড্রাইভ' : f.kind === 'folder' ? 'ফোল্ডার' : f.dir ? 'ফোল্ডার' : new Date(f.mtime).toLocaleDateString('bn-BD');
    mid.append(name, sub);
    row.append(ic, mid);
    if (!f.dir) { const em = document.createElement('em'); em.textContent = fmtSize(f.size); row.append(em); }
    row.onclick = () => (f.dir ? loadDir(f.path) : askDownload(f));
    list.append(row);
  }
  list.scrollTop = 0;
}
enterHooks.files = () => loadDir(cwd);

/* transfers: one at a time, with a progress strip */
let xferBusy = false, xferCancelled = false;
function xferShow(name, done, total) {
  $('xfer').hidden = false;
  $('xferName').textContent = name;
  const pct = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
  $('xferPct').textContent = `${pct}% · ${fmtSize(done)} / ${fmtSize(total)}`;
  $('xferBar').style.width = pct + '%';
}
$('xferCancel').onclick = () => { xferCancelled = true; };

const b64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };

async function askDownload(f) {
  if (xferBusy) { toast('আরেকটি ফাইল আদান-প্রদান চলছে'); return; }
  if (!(await dialog({ title: f.name, text: `আকার: ${fmtSize(f.size)}\nফাইলটি মোবাইলে নামাবেন?`, ok: 'মোবাইলে নামান' }))) return;
  if (!native() && f.size > 300 * 1048576) { toast('ব্রাউজারে ৩০০ MB-র বড় ফাইল নামানো যায় না'); return; }
  xferBusy = true; xferCancelled = false;
  const c = conn;
  const FS = plugin('Filesystem');
  let target = null, parts = [], got = 0, first = true;
  try {
    const head = await rq({ t: 'dl', path: f.path });
    xferShow(f.name, 0, head.size);
    if (FS) {
      // Public Documents folder first; app-private storage if that is not allowed.
      for (const directory of ['DOCUMENTS', 'DATA']) {
        try {
          await FS.writeFile({ path: `PCRemote/${f.name}`, data: '', directory, recursive: true });
          target = { path: `PCRemote/${f.name}`, directory };
          break;
        } catch (_) {}
      }
      if (!target) throw new Error('storage');
    }
    await new Promise((resolve, reject) => {
      c.on('dl.chunk', async (m, payload) => {
        if (m.dl !== head.dl) return;
        try {
          if (m.err) throw new Error(m.err);
          if (xferCancelled) { c.send({ t: 'dl.ack', dl: head.dl, cancel: true }); throw new Error('cancelled'); }
          if (FS) {
            if (first) await FS.writeFile({ ...target, data: b64(payload) }); else await FS.appendFile({ ...target, data: b64(payload) });
            first = false;
          } else parts.push(payload.slice());
          got += payload.byteLength;
          xferShow(f.name, got, head.size);
          if (m.last) resolve(); else c.send({ t: 'dl.ack', dl: head.dl });
        } catch (e) { reject(e); }
      });
      const prevClose = c.onclose;
      c.onclose = () => { reject(new Error('disconnected')); prevClose && prevClose(); };
    });
    if (FS) {
      const where = target.directory === 'DOCUMENTS' ? 'Documents/PCRemote ফোল্ডারে সেভ হয়েছে' : 'অ্যাপের ভেতরে সেভ হয়েছে';
      const act = await dialog({ title: 'নামানো শেষ', text: `${f.name}\n${where}`, ok: 'খুলুন / শেয়ার করুন', cancel: 'ঠিক আছে' });
      if (act) {
        try { const { uri } = await FS.getUri(target); await plugin('Share').share({ title: f.name, files: [uri] }); } catch (_) {}
      }
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(parts));
      a.download = f.name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 15000);
      toast('নামানো শেষ: ' + f.name);
    }
  } catch (e) {
    if (target && FS) FS.deleteFile(target).catch(() => {});
    toast(e.message === 'cancelled' ? 'বাতিল করা হয়েছে' : e.message === 'storage' ? 'মোবাইলে সেভ করার অনুমতি পাওয়া যায়নি' : 'ফাইল নামানো যায়নি');
  } finally {
    c.on('dl.chunk', null);
    xferBusy = false; $('xfer').hidden = true;
  }
}

$('upBtn').onclick = () => $('upInput').click();
$('upInput').onchange = async (e) => {
  const files = [...e.target.files];
  e.target.value = '';
  if (!files.length || !cwd) return;
  if (xferBusy) { toast('আরেকটি ফাইল আদান-প্রদান চলছে'); return; }
  xferBusy = true; xferCancelled = false;
  let ok = 0;
  const dir = cwd;
  for (const file of files) {
    const ul = Math.random().toString(36).slice(2);
    try {
      xferShow(file.name, 0, file.size);
      await rq({ t: 'ul.start', ul, dir, name: file.name, size: file.size });
      const CH = 256 * 1024;
      let off = 0;
      do {
        if (xferCancelled) { conn && conn.send({ t: 'ul.cancel', ul }); throw new Error('cancelled'); }
        const buf = new Uint8Array(await file.slice(off, off + CH).arrayBuffer());
        off += buf.byteLength;
        await rq({ t: 'ul.chunk', ul, last: off >= file.size }, buf, 60000);
        xferShow(file.name, off, file.size);
      } while (off < file.size);
      ok++;
    } catch (e) {
      toast(e.message === 'cancelled' ? 'বাতিল করা হয়েছে' : `${file.name} পাঠানো যায়নি`);
      if (e.message === 'cancelled' || !conn) break;
    }
  }
  xferBusy = false; $('xfer').hidden = true;
  if (ok) { toast(`${ok}টি ফাইল পিসিতে পাঠানো হয়েছে`); if (currentView === 'files' && cwd === dir) loadDir(dir); }
};

/* ───────────────────────────── clipboard ───────────────────────────── */

let clipValue = '';
async function clipLoad() {
  const box = $('clipPc');
  try {
    const r = await rq({ t: 'clip.get' });
    clipValue = r.text || '';
    box.textContent = clipValue || 'পিসির ক্লিপবোর্ডে কোনো লেখা নেই';
    box.classList.toggle('muted', !clipValue);
  } catch (_) { box.textContent = 'আনা যায়নি'; box.classList.add('muted'); }
}
enterHooks.clip = clipLoad;
$('clipRefresh').onclick = clipLoad;
$('clipCopy').onclick = async () => {
  if (!clipValue) { toast('কপি করার মতো কিছু নেই'); return; }
  try { await navigator.clipboard.writeText(clipValue); toast('মোবাইলে কপি হয়েছে'); } catch (_) {
    const r = document.createRange(); r.selectNodeContents($('clipPc'));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    toast(document.execCommand('copy') ? 'মোবাইলে কপি হয়েছে' : 'লেখাটি সিলেক্ট করা হয়েছে — কপি চাপুন');
  }
};
$('clipSend').onclick = async () => {
  const text = $('clipText').value;
  if (!text) { toast('আগে কিছু লিখুন'); return; }
  try { await rq({ t: 'clip.set', text }); toast('পিসির ক্লিপবোর্ডে পাঠানো হয়েছে — পিসিতে Ctrl+V চাপুন'); clipLoad(); } catch (_) { toast('পাঠানো যায়নি'); }
};

/* ───────────────────────────── processes ───────────────────────────── */

let procs = [];
function renderProcs() {
  const q = $('procSearch').value.trim().toLowerCase();
  const list = $('procList');
  list.textContent = '';
  const shown = procs.filter((p) => !q || p.name.toLowerCase().includes(q));
  if (!shown.length) { list.innerHTML = '<div class="empty">কিছু পাওয়া যায়নি</div>'; return; }
  for (const p of shown.slice(0, 200)) {
    const row = document.createElement('button');
    row.type = 'button'; row.className = 'frow';
    const ic = document.createElement('span'); ic.className = 'fi'; ic.innerHTML = icon('apps');
    const mid = document.createElement('span');
    const name = document.createElement('b'); name.textContent = p.name.replace(/\.exe$/i, '');
    const sub = document.createElement('small'); sub.textContent = p.count > 1 ? `${p.count}টি প্রসেস` : `PID ${p.pid}`;
    mid.append(name, sub);
    const em = document.createElement('em'); em.textContent = fmtSize(p.mem * 1024);
    row.append(ic, mid, em);
    row.onclick = async () => {
      if (!(await dialog({ title: `${name.textContent} বন্ধ করবেন?`, text: 'প্রোগ্রামটি জোর করে বন্ধ হবে; সেভ না করা কাজ হারিয়ে যাবে।' + (p.count > 1 ? `\nএই নামের ${p.count}টি প্রসেসই বন্ধ হবে।` : ''), ok: 'বন্ধ করুন', danger: true }))) return;
      try { await rq({ t: 'kill', pid: p.pid, name: p.name }); toast('বন্ধ করা হয়েছে'); setTimeout(loadProcs, 600); } catch (_) { toast('বন্ধ করা যায়নি (অনুমতি নেই হতে পারে)'); }
    };
    list.append(row);
  }
}
async function loadProcs() {
  if (!procs.length) $('procList').innerHTML = '<div class="empty">আনা হচ্ছে…</div>';
  try { procs = (await rq({ t: 'ps' })).procs || []; renderProcs(); } catch (_) { $('procList').innerHTML = '<div class="empty">তালিকা আনা যায়নি</div>'; }
}
enterHooks.procs = loadProcs;
$('procRefresh').onclick = loadProcs;
$('procSearch').oninput = renderProcs;

/* ───────────────────────────── terminal ───────────────────────────── */

$('termForm').onsubmit = async (e) => {
  e.preventDefault();
  const cmd = $('termCmd').value.trim();
  if (!cmd) return;
  $('termCmd').value = '';
  const out = $('termOut');
  const add = (text, cls) => { const s = document.createElement('span'); if (cls) s.className = cls; s.textContent = text; out.append(s); out.scrollTop = out.scrollHeight; };
  add(`\n> ${cmd}\n`, 'cmd');
  try {
    const r = await rq({ t: 'run', cmd }, null, 40000);
    add(r.out || '');
    if (r.code) add(`(শেষ হয়েছে, কোড ${r.code})\n`, 'bad');
  } catch (err) { add(err.message === 'timeout' ? 'সময় শেষ — উত্তর আসেনি\n' : 'চালানো যায়নি\n', 'bad'); }
};

/* ───────────────────────────── settings & notifications ───────────────────────────── */

async function syncWatch() {
  const W = plugin('Watch');
  if (!W) return;
  try {
    if (pc && store.get('notify', true)) {
      const keys = await deriveKeys(pc.code);
      await W.start({ topic: keys.topic, base: pc.rendezvous || DEFAULT_RENDEZVOUS, name: pc.name || 'পিসি' });
    } else await W.stop();
  } catch (e) {
    if (pc && store.get('notify', true)) { store.set('notify', false); $('setNotify').checked = false; toast('নোটিফিকেশনের অনুমতি পাওয়া যায়নি'); }
  }
}
enterHooks.settings = () => {
  $('setNotify').checked = store.get('notify', true);
  $('setNotify').closest('.card').hidden = !native();
  $('setBattery').hidden = !native();
  $('setQuality').value = store.get('quality', 'auto');
  $('setPcName').textContent = (pc && pc.name) || '—';
};
$('setNotify').onchange = (e) => { store.set('notify', e.target.checked); syncWatch(); };
$('setBattery').onclick = () => { const W = plugin('Watch'); W && W.batteryExemption().catch(() => {}); };
$('setQuality').onchange = (e) => store.set('quality', e.target.value);
$('unpairBtn').onclick = async () => {
  if (!(await dialog({ title: 'এই পিসি সরিয়ে দেবেন?', text: 'আবার যুক্ত করতে পিসির QR বা কোড লাগবে।', ok: 'সরিয়ে দিন', danger: true }))) return;
  clearTimeout(retryTimer);
  pc = null; store.del('pc');
  if (conn) { const c = conn; conn = null; c.onclose = null; c.close(); }
  status = 'idle';
  syncWatch();
  setRoot('pair');
};

/* ───────────────────────────── pairing ───────────────────────────── */

const codeInput = $('codeInput');
codeInput.addEventListener('input', () => {
  const raw = codeInput.value;
  if (/^pcremote:/i.test(raw.trim())) { $('pairBtn').disabled = !parsePairing(raw); return; }
  codeInput.value = formatCode(raw);
  $('pairBtn').disabled = normalizeCode(raw).length !== 16;
  $('pairErr').hidden = true;
});
async function pairWith(text) {
  const p = parsePairing(text);
  if (!p) { $('pairErr').textContent = 'কোডটি ঠিক নয় — ১৬ অক্ষরের কোড দিন'; $('pairErr').hidden = false; return false; }
  $('pairBtn').disabled = true; $('pairBtn').textContent = 'পিসি খোঁজা হচ্ছে…'; $('pairErr').hidden = true;
  const cand = { code: p.code, name: p.name, lan: p.lan, tunnel: '', rendezvous: p.rendezvous, lastSeen: 0 };
  try {
    const c = await connect(cand);
    c.close();
    if (c.pcName) cand.name = c.pcName;
  } catch (e) {
    $('pairBtn').disabled = false; $('pairBtn').textContent = 'যুক্ত করুন';
    $('pairErr').textContent = e.badCode ? 'কোড মিলছে না — পিসির পাতায় দেখানো কোডটি আবার মিলিয়ে দিন' : 'পিসি পাওয়া যায়নি। পিসিতে PC Remote চালু আছে কি না এবং দুটোতেই ইন্টারনেট আছে কি না দেখুন।';
    $('pairErr').hidden = false;
    return false;
  }
  $('pairBtn').textContent = 'যুক্ত করুন';
  pc = cand; store.set('pc', pc);
  codeInput.value = '';
  syncWatch();
  setRoot('home');
  connectNow();
  toast('পিসি যুক্ত হয়েছে');
  return true;
}
$('pairBtn').onclick = () => pairWith(codeInput.value);
codeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !$('pairBtn').disabled) pairWith(codeInput.value); });

/* QR scanning with the camera */
let scanStream = null, scanRaf = 0;
function stopScan() {
  cancelAnimationFrame(scanRaf);
  if (scanStream) { scanStream.getTracks().forEach((t) => t.stop()); scanStream = null; }
  $('scanVideo').srcObject = null;
}
leaveHooks.scan = stopScan;
$('scanClose').onclick = () => history.back();
$('scanBtn').onclick = async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('এই ডিভাইসে ক্যামেরা স্ক্যান চলে না — কোডটি লিখুন'); return; }
  try {
    if (!window.jsQR) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'vendor/jsQR.js'; s.onload = res; s.onerror = rej; document.head.append(s); });
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } }, audio: false });
  } catch (_) { toast('ক্যামেরা খোলা যায়নি — অনুমতি দিন অথবা কোডটি লিখুন', 4000); return; }
  go('scan');
  const video = $('scanVideo');
  video.srcObject = scanStream;
  await video.play().catch(() => {});
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  let last = 0;
  const tick = (t) => {
    if (currentView !== 'scan') return;
    scanRaf = requestAnimationFrame(tick);
    if (t - last < 140 || video.readyState < 2) return;
    last = t;
    const k = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight));
    cv.width = Math.round(video.videoWidth * k); cv.height = Math.round(video.videoHeight * k);
    cx.drawImage(video, 0, 0, cv.width, cv.height);
    const res = window.jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: 'dontInvert' });
    if (res && parsePairing(res.data)) {
      buzz(40);
      const data = res.data;
      history.back();
      setTimeout(() => pairWith(data), 60);
    }
  };
  scanRaf = requestAnimationFrame(tick);
};

/* ───────────────────────────── start ───────────────────────────── */

if (pc) { setRoot('home'); connectNow(); syncWatch(); } else setRoot('pair');
// Test hook: lets automated checks pair without a camera.
window.__pcr = { pairWith, state: () => ({ status, view: currentView, pc, S }) };
