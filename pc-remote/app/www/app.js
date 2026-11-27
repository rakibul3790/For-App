import { connect, parsePairing, formatCode, normalizeCode, deriveKeys, fetchAnnounce, relayAuth, toHex, DEFAULT_RENDEZVOUS } from './conn.js';

/* ═══════════════════════════ basics ═══════════════════════════ */

const $ = (id) => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const plugin = (name) => (native() ? window.Capacitor.Plugins[name] : null);

const ICONS = {
  logo: '<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8 20h8M12 16v4"/>',
  pc: '<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8 20h8M12 16v4"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  gear: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  auto: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>',
  qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.5"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.5"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.5"/><path d="M14 14h2.5v2.5H14zM20.5 14v.01M14 20.5v.01M17.5 20.5h3v-3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  chev: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  cursor: '<path d="M5 3l14 8-6 1.5 3.5 6.5-2.6 1.4L10.5 14 6 18z"/>',
  plug: '<path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
  displayoff: '<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8 20h8M12 16v4M9.5 8l5 4M14.5 8l-5 4"/>',
  sleep: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  restart: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4.5V11h-6.5"/>',
  power: '<path d="M12 3v9M6.3 7.3a8 8 0 1 0 11.4 0"/>',
  wake: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2"/>',
  volminus: '<path d="M4 9.5v5h3.5l5 4v-13l-5 4zM16.5 12h4.5"/>',
  volplus: '<path d="M4 9.5v5h3.5l5 4v-13l-5 4zM16 12h5M18.5 9.5v5"/>',
  mute: '<path d="M4 9.5v5h3.5l5 4v-13l-5 4zM16.5 9.5l4.5 5M21 9.5l-4.5 5"/>',
  prev: '<path d="M19 5.5v13L9.5 12zM5.5 5.5v13"/>',
  next: '<path d="M5 5.5v13L14.5 12zM18.5 5.5v13"/>',
  play: '<path d="M5.5 4.5v15L14 12zM17 5.5v13M20.5 5.5v13"/>',
  folder: '<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  file: '<path d="M14 3H7.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7.5zM14 3v4.5h4.5"/>',
  drive: '<rect x="3" y="13" width="18" height="7" rx="2.5"/><path d="M5.5 13L8 5h8l2.5 8M7 16.5h.01M11 16.5h6"/>',
  clip: '<rect x="6" y="4.5" width="12" height="16.5" rx="2.5"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0M9.5 11h5M9.5 15h3"/>',
  apps: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  term: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7.5 9.5l3 2.5-3 2.5M13 15h3.5"/>',
  upload: '<path d="M12 16V4.5m0 0L7.5 9M12 4.5L16.5 9M5 19.5h14"/>',
  send: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  kb: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M8 14h8"/>',
  keys: '<path d="M7 8l-4 4 4 4M17 8l4 4-4 4M13.5 5l-3 14"/>',
  touch: '<path d="M9 11.5V5a1.5 1.5 0 0 1 3 0v5.5m0-2a1.5 1.5 0 0 1 3 0v2.5m0-1a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L5 15a1.5 1.5 0 0 1 2.5-1.6L9 15"/>',
  pad: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 14h18M12 14v5.5"/>',
  rclick: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 3v7h6"/><path d="M12 3a6 6 0 0 1 6 6v1h-6z" fill="currentColor" stroke="none"/>',
  dots: '<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',
  'nav-back': '<path d="M15.5 5.5L7 12l8.5 6.5z"/>',
  'nav-home': '<circle cx="12" cy="12" r="7"/>',
  'nav-recents': '<rect x="5.5" y="5.5" width="13" height="13" rx="2.5"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21h4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  bolt: '<path d="M13 3L5 13.5h6L10 21l9-11h-6.5z"/>',
  collapse: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  speaker: '<path d="M4 9.5v5h3.5l5 4v-13l-5 4zM16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  record: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.8" fill="currentColor" stroke="none"/>',
  download: '<path d="M12 4v11.5m0 0l-4.5-4.5M12 15.5l4.5-4.5M5 19.5h14"/>',
  rotate: '<rect x="7" y="3.5" width="10" height="17" rx="2.5"/><path d="M2.5 10.5a9.5 9.5 0 0 1 3-5.5M2 6.5l3.5-1.5.5 3.5M21.5 13.5a9.5 9.5 0 0 1-3 5.5M22 17.5l-3.5 1.5-.5-3.5"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>',
  paste: '<rect x="6" y="4.5" width="12" height="16.5" rx="2.5"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0M12 10v6.5M9 13.5l3 3 3-3"/>',
  arrowup: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowdown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  crop: '<path d="M6 2.5V18h15.5M2.5 6H18v15.5"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
  history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5M3.5 4v4.5H8M12 7.5V12l3 2"/>',
  present: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8.5 20h7M10 8.5l4 1.5-4 1.5z"/>',
  laser: '<circle cx="12" cy="12" r="2.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  micpc: '<rect x="4" y="3" width="5" height="9" rx="2.5"/><path d="M2 9.5a4.5 4.5 0 0 0 9 0M6.5 14v3M13 7h8v9h-8zM15 20h4M17 16v4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  grip: '<path d="M5 8h14M5 12h14M5 16h14"/>',
  sort: '<path d="M7 4v16M3.5 16.5L7 20l3.5-3.5M14 6h6.5M14 11h4.5M14 16h2.5"/>',
  newfolder: '<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 11v5M9.5 13.5h5"/>',
  checkall: '<path d="M3 12.5l4 4L17 6.5M11 16.5l1 1 9-10"/>',
  diag: '<path d="M5 19L19 5M10 5h9v9"/>',
  square: '<rect x="4" y="5" width="16" height="14" rx="2"/>',
  blur: '<circle cx="7" cy="7" r="1.6"/><circle cx="12" cy="7" r="1.6"/><circle cx="17" cy="7" r="1.6"/><circle cx="7" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="17" cy="12" r="1.6"/><circle cx="7" cy="17" r="1.6"/><circle cx="12" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  home2: '<path d="M4 11l8-7 8 7v8.5a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19.5z"/>',
  monitors: '<rect x="2.5" y="6" width="12" height="9" rx="2"/><path d="M17.5 8.5h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-7M6 18.5h5"/>',
  camera: '<path d="M4 8.5a2 2 0 0 1 2-2h1.5l1.5-2h6l1.5 2H18a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.2"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>',
  rocket: '<path d="M6 14l-2.5 1 1-3.5C6 7 9.5 4 19.5 4.500 20 14.500 17 18 12.500 19.500L9 20.500l1-2.500zM6 14l4 4"/><circle cx="14.500" cy="9.500" r="1.600"/>',
  type: '<path d="M5 6.500V5h14v1.500M12 5v14M9 19h6"/>',
  brush: '<path d="M14.5 4.5l5 5L11 18H6v-5zM12.500 6.500l5 5"/><path d="M3.500 21c1.500 0 2.500-1 2.500-3"/>',
  pencil: '<path d="M4 20l1-5L16.500 3.500l4 4L9 19zM14 6l4 4"/>',
  eraser: '<path d="M8 19l-4.500-4.500a1.500 1.500 0 0 1 0-2L12 4a1.500 1.500 0 0 1 2 0l6 6a1.500 1.500 0 0 1 0 2L13 19zM8 8.500l7.500 7.500M8 19h12"/>',
  nib: '<path d="M12 3l5 8-3.500 9h-3L7 11zM12 3v9"/><circle cx="12" cy="13.500" r="1.500"/>',
  select: '<path d="M6 3l12 9-5.500 1L10 19z"/>',
  direct: '<path d="M6 3l12 9-5.500 1L10 19z" fill="none"/><path d="M14 16l3 4.500"/>',
  dropper: '<path d="M14 6l4 4M4 20l1-4 9-9 3 3-9 9zM15.500 4.500a2.100 2.100 0 0 1 3-.0 2.100 2.100 0 0 1 0 3L17 9l-3-3z"/>',
  hand: '<path d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11m0-6.500a1.500 1.500 0 0 1 3 0V11m0-5a1.500 1.500 0 0 1 3 0v6m0-3a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.500a6 6 0 0 1-5-2.500L4 14a1.500 1.500 0 0 1 2.500-1.700L8 14"/>',
  undo: '<path d="M8 5L4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>',
  redo: '<path d="M16 5l4 4-4 4M20 9H10a5.500 5.500 0 0 0 0 11h3"/>',
  zoomin: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500M8.500 11h5M11 8.500v5"/>',
  zoomout: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500M8.500 11h5"/>',
  sizeup: '<circle cx="12" cy="12" r="7.500"/>',
  sizedown: '<circle cx="12" cy="12" r="3.500"/>',
  save: '<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
};
const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
for (const el of $$('[data-i]')) el.innerHTML = icon(el.dataset.i);

const store = {
  get(k, d) { try { const v = localStorage.getItem('pcr.' + k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem('pcr.' + k, JSON.stringify(v)); } catch (_) {} },
  del(k) { try { localStorage.removeItem('pcr.' + k); } catch (_) {} },
};

let toastTimer;
function toast(msg, ms = 2600) {
  const t = $('toast');
  t.hidden = true; void t.offsetWidth;
  t.textContent = msg; t.hidden = false;
  t.classList.toggle('top', !$('modal').hidden || !$('panel').hidden || !$('snack').hidden);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}
const buzz = (ms = 10) => { if (!store.get('haptics', false)) return; try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };

// Bottom sheet. Resolves true/false, the chosen option's value, or the typed text.
function sheet({ title, text = '', ok = 'OK', cancel = 'Cancel', danger = false, options = null, input = null, preview = null }) {
  return new Promise((resolve) => {
    $('mTitle').textContent = title; $('mText').textContent = text;
    const body = $('mBody'); body.textContent = ''; body.className = '';
    const done = (v) => { $('modal').hidden = true; $('modal').onclick = null; resolve(v); };
    const btns = $('modal').querySelector('.sheet-btns');
    let field = null;
    btns.hidden = false;
    if (options) {
      body.className = 'sheet-opts';
      for (const o of options) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = (o.danger ? 'danger ' : '') + (o.selected ? 'sel' : '');
        b.innerHTML = (o.icon ? icon(o.icon) : '') + '<span></span>';
        b.lastElementChild.textContent = o.label;
        b.onclick = () => done(o.value);
        body.append(b);
      }
      btns.hidden = true;
    } else {
      if (preview) {
        const pv = document.createElement('div');
        pv.className = 'preview';
        pv.innerHTML = `<span class="pic">${preview.icon ? `<img src="${preview.icon}" alt="">` : ''}</span><div><b></b><small></small></div>`;
        pv.querySelector('b').textContent = preview.title || '';
        pv.querySelector('small').textContent = preview.sub || '';
        if (!preview.icon) pv.querySelector('.pic').textContent = (preview.title || '•').slice(0, 1).toUpperCase();
        body.append(pv);
      }
      if (input !== null) {
        field = document.createElement('input');
        field.className = 'sheet-input'; field.value = input; field.maxLength = 40;
        body.append(field);
        setTimeout(() => field.focus(), 250);
      }
      btns.classList.toggle('one', !cancel);
      $('mOk').textContent = ok; $('mOk').className = 'btn ' + (danger ? 'danger fill' : 'primary');
      $('mOk').onclick = () => done(field ? field.value.trim() : true);
      $('mCancel').hidden = !cancel; $('mCancel').textContent = cancel || '';
      $('mCancel').onclick = () => done(field ? null : false);
    }
    $('modal').onclick = (e) => { if (e.target === $('modal')) done(options || field ? null : false); };
    $('modal').hidden = false;
  });
}

const fmtSize = (n) => (n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB' : n < 1073741824 ? (n / 1048576).toFixed(1) + ' MB' : (n / 1073741824).toFixed(2) + ' GB');
function fmtAgo(ms) {
  const s = Math.max(0, (Date.now() - ms) / 1000);
  if (s < 90) return 'just now';
  if (s < 3600) return Math.round(s / 60) + ' min ago';
  if (s < 86400) return Math.round(s / 3600) + ' h ago';
  return Math.round(s / 86400) + ' d ago';
}
function fmtUptime(s) {
  if (s < 3600) return [Math.max(1, Math.round(s / 60)), 'min'];
  if (s < 86400) return [(s / 3600).toFixed(1), 'h'];
  return [(s / 86400).toFixed(1), 'd'];
}
function segSet(seg, index) {
  const btns = $$('button', seg);
  seg.style.setProperty('--count', btns.length);
  seg.style.setProperty('--at', index);
  btns.forEach((b, i) => b.classList.toggle('on', i === index));
}

/* ═══════════════════════════ theme ═══════════════════════════ */

const resolveTheme = (t) => (t === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : t);
function applyTheme(animate) {
  const pref = store.get('theme', 'system');
  const next = resolveTheme(pref);
  const run = () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name=theme-color]').content = next === 'light' ? '#f4f4f1' : '#08090b';
    $('themeBtn').innerHTML = icon(next === 'dark' ? 'sun' : 'moon');
    segSet($('themeSeg'), ['system', 'light', 'dark'].indexOf(pref));
    const H = plugin('Host');
    if (H) H.theme({ dark: next === 'dark', color: next === 'light' ? '#f4f4f1' : '#08090b' }).catch(() => {});
  };
  if (animate && document.startViewTransition) document.startViewTransition(run); else run();
}
$('themeBtn').onclick = () => { store.set('theme', resolveTheme(store.get('theme', 'system')) === 'dark' ? 'light' : 'dark'); buzz(); applyTheme(true); };
for (const b of $$('[data-theme-opt]')) b.onclick = () => { store.set('theme', b.dataset.themeOpt); applyTheme(true); };
matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => applyTheme(false));
function applyAccent() {
  const a = store.get('accent', 'iris');
  if (a === 'iris') delete document.documentElement.dataset.accent; else document.documentElement.dataset.accent = a;
  for (const b of $$('[data-accent]')) b.classList.toggle('on', b.dataset.accent === a);
}
for (const b of $$('#accentRow [data-accent]')) b.onclick = () => { store.set('accent', b.dataset.accent); applyAccent(); };
applyAccent();
applyTheme(false);

/* ═══════════════════════════ navigation ═══════════════════════════ */

const VIEWS = ['home', 'add', 'scan', 'device', 'screen', 'files', 'clip', 'procs', 'term', 'present', 'timers', 'hist', 'settings', 'host', 'dash'];
let currentView = '';
let navDepth = 0;
const enterHooks = {}, leaveHooks = {};
function render(view, dir) {
  if (currentView && leaveHooks[currentView] && currentView !== view) leaveHooks[currentView](view);
  for (const v of VIEWS) $('v-' + v).hidden = v !== view;
  const el = $('v-' + view);
  el.classList.remove('enter', 'enter-back');
  if (dir && currentView) { void el.offsetWidth; el.classList.add(dir > 0 ? 'enter' : 'enter-back'); }
  const from = currentView;
  currentView = view;
  enterHooks[view] && enterHooks[view](from);
}
function go(view) { navDepth++; history.pushState({ view, depth: navDepth }, ''); render(view, 1); }
window.addEventListener('popstate', (e) => {
  if (!$('modal').hidden) $('modal').click();
  const st = e.state || { view: 'home', depth: 0 };
  const dir = st.depth < navDepth ? -1 : 1;
  navDepth = st.depth || 0;
  render(st.view || 'home', dir);
});
for (const b of $$('[data-back]')) b.onclick = () => history.back();
// The phone's Back button: close what is open, go one page back, and only leave the app from the first page.
window.__pcrBack = () => {
  if (!$('intro').hidden || !$('lock').hidden) return false;
  if (!$('modal').hidden) { $('modal').click(); return true; }
  if (!$('panel').hidden) { $('pClose').click(); return true; }
  if (!$('voice').hidden) { voiceStop(); return true; }
  if (!$('radial').hidden) { closeRadial(); return true; }
  if (!$('viewer').hidden) { viewerClose(); return true; }
  if (!$('editor').hidden) { $('edCancel').click(); return true; }
  if (currentView === 'files' && fSel.size) { clearSel(); return true; }
  if (currentView === 'screen' && $('v-screen').classList.contains('immersive')) { setImmersive(false); return true; }
  if (navDepth > 0) { history.back(); return true; }
  return false;
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]');
  if (b) go(b.dataset.go);
});

/* ═══════════════════════════ devices ═══════════════════════════ */

let devices = store.get('devices', null);
if (!devices) {                                   // upgrade from the single-PC version
  const old = store.get('pc', null);
  devices = old ? [{ id: 'd' + Date.now(), kind: 'pc', ...old }] : [];
  store.set('devices', devices); store.del('pc');
}
const saveDevices = () => store.set('devices', devices);
const KIND = { pc: ['Windows PC', 'pc'], android: ['Android phone', 'phone'] };
const presence = new Map();                       // id -> 'on' | 'off' | 'wait'

function renderHome() {
  $('dashBtn').hidden = !(devices && devices.length);
  $('homeEmpty').hidden = devices.length > 0;
  $('homeList').hidden = devices.length === 0;
  $$('[data-go=host]').forEach((b) => { b.hidden = !native() && !MOCK_HOST; });
  const list = $('deviceList');
  list.textContent = '';
  let online = 0;
  devices.forEach((d, n) => {
    const st = presence.get(d.id) || 'wait';
    if (st === 'on') online++;
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'dev rise'; card.style.setProperty('--n', n);
    const pic = document.createElement('span'); pic.className = 'dev-pic';
    pic.innerHTML = icon(KIND[d.kind][1]);
    if (d.thumb) { const im = new Image(); im.src = d.thumb; im.alt = ''; pic.append(im); }
    const body = document.createElement('span'); body.className = 'dev-body';
    const name = document.createElement('b'); name.textContent = d.name || KIND[d.kind][0];
    const kind = document.createElement('small'); kind.textContent = KIND[d.kind][0];
    const chip = document.createElement('span');
    chip.className = 'chip ' + (st === 'on' ? 'on' : st === 'wait' ? 'wait' : '');
    chip.innerHTML = '<i></i><span></span>';
    chip.lastElementChild.textContent = st === 'on' ? 'Online' : st === 'wait' ? 'Checking…' : d.lastSeen ? 'Last seen ' + fmtAgo(d.lastSeen) : 'Offline';
    body.append(name, kind, chip);
    const chev = document.createElement('span'); chev.className = 'chev'; chev.innerHTML = icon('chev');
    card.append(pic, body, chev);
    card.onclick = () => { cur = d; go('device'); };
    list.append(card);
  });
  $('homeSub').textContent = devices.length ? `${devices.length} ${devices.length === 1 ? 'device' : 'devices'} · ${online} online` : '';
}

// A device counts as online if its last presence note is fresh (it posts one every few minutes).
async function refreshPresence() {
  await Promise.all(devices.map(async (d) => {
    try {
      const a = await fetchAnnounce(d, 6000);
      if (a) {
        d.lan = a.lan || d.lan; d.tunnel = a.tunnel || ''; d.lastSeen = (a.ts || 0) * 1000;
        if (a.name && !d.renamed) d.name = a.name;
      }
      presence.set(d.id, a && Date.now() - a.ts * 1000 < 13 * 60000 ? 'on' : 'off');
    } catch (_) { presence.set(d.id, presence.get(d.id) === 'on' ? 'on' : 'off'); }
  }));
  saveDevices();
  if (currentView === 'home') renderHome();
}
let presenceTimer = 0;
enterHooks.home = (from) => {
  if (from === 'device' || from === 'screen') dropConn();
  renderHome();
  refreshPresence();
  clearInterval(presenceTimer);
  presenceTimer = setInterval(refreshPresence, 30000);
};
leaveHooks.home = () => clearInterval(presenceTimer);
$('settingsBtn').onclick = () => go('settings');

/* ═══════════════════════════ connection ═══════════════════════════ */

let cur = null;               // device being viewed
let conn = null;
let status = 'idle';          // idle | connecting | lan | remote | offline | badcode
let retryTimer = 0;
let info = null, caps = [];

function setStatus(s) {
  status = s;
  const el = $('status');
  const online = s === 'lan' || s === 'remote' || s === 'relay';
  el.className = 'status ' + (online ? 'on' : s === 'connecting' || s === 'approval' ? 'busy' : '');
  el.lastElementChild.textContent = { approval: 'Waiting for the PC…', denied: 'Not allowed', connecting: 'Connecting…', lan: 'Connected · Wi-Fi', remote: 'Connected · Internet', relay: 'Connected · via your PC', offline: 'Offline', badcode: 'Code changed', idle: '' }[s];
  $('online').hidden = !online;
  $('connecting').hidden = s !== 'connecting' && s !== 'approval';
  $('approval').hidden = s !== 'approval';
  $('offline').hidden = !(s === 'offline' || s === 'badcode' || s === 'denied');
  $('wakeBtn').hidden = !(s === 'offline' && cur && cur.kind === 'pc' && (cur.wol || []).length && plugin('Host'));
  if (s === 'denied') {
    $('offTitle').textContent = 'This phone was not allowed';
    $('offText').textContent = 'When you connect, PC Remote asks on the PC whether this phone may control it. Choose Yes there, then try again.';
  } else if (s === 'badcode') {
    $('offTitle').textContent = 'The pairing code changed';
    $('offText').textContent = 'A new code was generated on that device. Remove it here and add it again.';
  } else if (s === 'offline' && cur) {
    $('offTitle').textContent = "Can't reach " + (cur.name || 'this device');
    $('offText').textContent = (cur.kind === 'android'
      ? 'Make sure sharing is started on that phone. Away from its Wi-Fi it is reached through your PC, which must be on.'
      : 'It may be off or asleep, or not connected to the internet.') + (cur.lastSeen ? '\nLast seen ' + fmtAgo(cur.lastSeen) + '.' : '');
  }
}

function dropConn() {
  clearTimeout(retryTimer);
  if (MIC.on) micOff();
  if (SND.mode === 'phone') soundReset();
  if (REC.on || REC.starting) recReset();
  if (conn) { const c = conn; conn = null; c.onclose = null; c.close(); }
  info = null; status = 'idle';
}

// Where to meet a phone that is not on this Wi-Fi: a room on the owner's PC.
function relayUrlFor(dev) {
  if (dev.kind !== 'android' || !dev.relayPc) return null;
  return async () => {
    const pcDev = devices.find((d) => d.id === dev.relayPc);
    if (!pcDev) return null;
    try { const a = await fetchAnnounce(pcDev, 6000); if (a) { pcDev.tunnel = a.tunnel || ''; pcDev.lan = a.lan || pcDev.lan; saveDevices(); } } catch (_) {}
    const base = pcDev.tunnel ? pcDev.tunnel.replace(/^http/, 'ws') : (pcDev.lan || []).length ? 'ws://' + pcDev.lan[0] : '';
    if (!base) return null;
    const room = (await deriveKeys(dev.code)).room;
    const auth = await relayAuth((await deriveKeys(pcDev.code)).relay, room, 'client');
    return base.replace(/[/]+$/, '') + '/relay?room=' + room + '&role=client&auth=' + auth;
  };
}
// Tell a phone (while we are connected to it) which PC it may wait on for remote access.
async function setupRelay(dev) {
  const pcDev = devices.find((d) => d.kind === 'pc');
  if (!conn || dev.kind !== 'android' || !pcDev || !caps.includes('relay')) return;
  if (dev.relayPc !== pcDev.id || dev.relayTunnel !== (pcDev.tunnel || '')) {
    try {
      const k = await deriveKeys(pcDev.code);
      const direct = (pcDev.lan || []).map((a) => 'ws://' + a);
      await rq({ t: 'relay.set', base: pcDev.rendezvous || DEFAULT_RENDEZVOUS, topic: k.topic, akey: toHex(k.announce), rkey: toHex(k.relay), url: pcDev.tunnel || '', lan: direct });
      dev.relayPc = pcDev.id; dev.relayTunnel = pcDev.tunnel || ''; saveDevices();
    } catch (_) {}
  }
  showRelayLine();
}
function showRelayLine() {
  const pcDev = cur && devices.find((d) => d.id === cur.relayPc);
  $('relayLine').hidden = !(cur && cur.kind === 'android' && pcDev);
  if (pcDev) $('relayLine').textContent = 'Reachable from anywhere through ' + (pcDev.name || 'your PC') + ' while it is on';
}

async function connectNow() {
  if (!cur || status === 'connecting' || status === 'approval' || conn) return;
  clearTimeout(retryTimer);
  const dev = cur;
  setStatus('connecting');
  try {
    const c = await connect(dev, () => saveDevices(), relayUrlFor(dev));
    if (cur !== dev || !['device'].includes(currentView)) { c.close(); status = 'idle'; return; }
    c.on('approval', () => { if (cur === dev) setStatus('approval'); });
    const hi = await sayHi(c, false);
    if (hi.denied) {
      c.close();
      if (cur !== dev) { status = 'idle'; return; }
      if (hi.why === 'not allowed') { setStatus('denied'); return; }
      throw new Error('offline');
    }
    if (cur !== dev || !['device'].includes(currentView)) { c.close(); status = 'idle'; return; }
    conn = c;
    remoteView = !!hi.view; localView = false; VID.pcFailed = false;
    applyViewOnly();
    c.on('view', (m) => { remoteView = !!m.on; applyViewOnly(); toast(m.on ? 'The PC set this phone to view only' : 'You can control the PC again', 3500); });
    c.on('codec', onCodecNote);
    c.on('denied', () => {});
    if (c.pcName && !dev.renamed && c.pcName !== dev.name) { dev.name = c.pcName; saveDevices(); $('devName').textContent = dev.name; }
    presence.set(dev.id, 'on'); dev.lastSeen = Date.now(); saveDevices();
    c.onclose = () => {
      if (conn !== c) return;
      conn = null; info = null;
      soundReset(); recReset();
      if (currentView !== 'device' && VIEWS.indexOf(currentView) > 2 && !['settings', 'host', 'dash'].includes(currentView)) {
        toast('Connection lost');
        history.back();
      }
      status = 'idle';
      setStatus('connecting'); status = 'idle';
      retryTimer = setTimeout(connectNow, 1200);
    };
    setStatus(c.via);
    onConnected();
  } catch (e) {
    if (cur !== dev) { status = 'idle'; return; }
    setStatus(e.badCode ? 'badcode' : 'offline');
    presence.set(dev.id, 'off');
    if (!e.badCode && document.visibilityState === 'visible' && currentView === 'device') retryTimer = setTimeout(connectNow, 6000);
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && cur && !conn && currentView === 'device') connectNow();
});
$('retryBtn').onclick = () => { status = 'idle'; connectNow(); };
const rq = (meta, payload, timeout) => (conn ? conn.request(meta, payload, timeout) : Promise.reject(new Error('disconnected')));
const isAndroid = () => !!cur && cur.kind === 'android';

/* ═══════════════════════════ device page ═══════════════════════════ */

let infoTimer = 0, thumbTimer = 0, thumbSaved = false;
function statCard(label, value, unit, pct, small) {
  const hot = pct !== undefined && pct >= 85 && label !== 'Battery' && label !== 'Charging';
  return `<div class="stat"><span>${label}</span><b${small ? ' class="sm"' : ''}>${value}${unit ? `<small>${unit}</small>` : ''}</b>${pct === undefined ? '' : `<i class="meter${hot ? ' hot' : ''}"><u style="width:${Math.max(2, Math.min(100, pct))}%"></u></i>`}</div>`;
}
async function refreshInfo() {
  if (!conn || currentView !== 'device') return;
  try {
    const r = await rq({ t: 'info' });
    const first = !info;
    info = r.info; caps = r.caps || [];
    if (r.wol && r.wol.length && JSON.stringify(r.wol) !== JSON.stringify(cur.wol || [])) { cur.wol = r.wol; saveDevices(); }
    const cards = [];
    if (isAndroid()) {
      cards.push(statCard(info.charging ? 'Charging' : 'Battery', info.battery >= 0 ? info.battery : '—', '%', info.battery >= 0 ? info.battery : undefined));
      cards.push(statCard('System', (info.os || 'Android').replace(/^Android\s*/, ''), 'Android'));
      const d = (info.displays || [])[0];
      cards.push(statCard('Screen', d ? `${Math.min(d.w, d.h)}×${Math.max(d.w, d.h)}` : '—', '', undefined, true));
    } else {
      cards.push(statCard('CPU', info.cpu >= 0 ? info.cpu : '—', '%', info.cpu >= 0 ? info.cpu : undefined));
      const ram = info.memTotal ? Math.round((info.memUsed / info.memTotal) * 100) : -1;
      cards.push(statCard('Memory', ram >= 0 ? ram : '—', '%', ram >= 0 ? ram : undefined));
      if (info.battery >= 0) cards.push(statCard(info.charging ? 'Charging' : 'Battery', info.battery, '%', info.battery));
      else { const [v, u] = fmtUptime(info.uptime); cards.push(statCard('Uptime', v, u)); }
    }
    $('stats').innerHTML = cards.join('');
    $('osLine').textContent = [info.os, info.user || info.host].filter(Boolean).join(' · ');
    if (first) { applyCaps(); setupRelay(cur); }
  } catch (_) {}
}
const POWER_TILES = {
  pc: [['lock', 'lock', 'Lock', ''], ['screenoff', 'displayoff', 'Display off', ''], ['sleep', 'sleep', 'Sleep', ''], ['restart', 'restart', 'Restart', 'warn'], ['shutdown', 'power', 'Shut down', 'danger']],
  android: [['lock', 'lock', 'Lock screen', ''], ['wake', 'wake', 'Wake screen', '']],
};
function applyCaps() {
  const android = isAndroid();
  $('secNav').hidden = !android;
  $$('#v-device [data-pc]').forEach((el) => { el.hidden = android; });
  const tiles = $('powerTiles');
  tiles.className = 'tiles' + (android ? ' two' : '');
  tiles.innerHTML = POWER_TILES[android ? 'android' : 'pc'].map(([a, ic, label, cls]) => `<button class="tile ${cls}" data-power="${a}" type="button">${icon(ic)}${label}</button>`).join('');
  let tools = 0;
  $$('#secTools [data-cap]').forEach((b) => { b.hidden = !(caps.includes(b.dataset.cap) || (b.dataset.cap === 'clipboard' && caps.includes('clipset'))); if (!b.hidden) tools++; });
  $('secTools').hidden = tools === 0;
  $('secActions').hidden = !caps.includes('run');
  renderActions();
  showRelayLine();
  $('heroBtn').classList.toggle('tall', android);
}

// One small frame for the preview picture.
function refreshThumb() {
  if (!conn || currentView !== 'device') return;
  const c = conn, dev = cur;
  c.on('frame', async (meta, payload) => {
    c.on('frame', null);
    c.send({ t: 'ack' });
    c.send({ t: 'screen', on: false });
    try {
      const bmp = await createImageBitmap(new Blob([payload], { type: 'image/jpeg' }));
      const cv = $('thumb');
      cv.width = bmp.width; cv.height = bmp.height;
      cv.getContext('2d').drawImage(bmp, 0, 0);
      if (!thumbSaved) {                           // keep a tiny copy for the device list
        thumbSaved = true;
        const s = 184, t = document.createElement('canvas');
        t.width = t.height = s;
        const k = Math.max(s / bmp.width, s / bmp.height);
        t.getContext('2d').drawImage(bmp, (s - bmp.width * k) / 2, (s - bmp.height * k) / 2, bmp.width * k, bmp.height * k);
        dev.thumb = t.toDataURL('image/jpeg', 0.7); saveDevices();
      }
      bmp.close();
    } catch (_) {}
  });
  c.send({ t: 'screen', on: true, maxW: 640, q: 55, display: 0 });
}
function onConnected() {
  clearInterval(infoTimer); clearInterval(thumbTimer);
  thumbSaved = false;
  refreshInfo(); refreshThumb();
  infoTimer = setInterval(refreshInfo, 4000);
  thumbTimer = setInterval(refreshThumb, 12000);
}
enterHooks.device = (from) => {
  if (!cur) { history.back(); return; }
  $('devName').textContent = cur.name || KIND[cur.kind][0];
  if (from === 'home') { $('secActions').hidden = true; $('relayLine').hidden = true; info = null; caps = []; $('stats').innerHTML = ''; $('osLine').textContent = ''; const cv = $('thumb'); cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); $('heroBtn').classList.toggle('tall', isAndroid()); }
  if (conn) { setStatus(conn.via); onConnected(); } else { status = 'idle'; connectNow(); }
};
leaveHooks.device = () => { clearInterval(infoTimer); clearInterval(thumbTimer); if (conn) conn.on('frame', null); };

const POWER = {
  lock: ['Lock this PC?', 'You will need to sign in at the PC again — the lock screen cannot be opened from here.', 'Lock', false],
  screenoff: ['Turn the display off?', 'The PC keeps running.', 'Turn off', false],
  sleep: ['Put the PC to sleep?', 'A sleeping PC cannot be woken from the phone.', 'Sleep', false],
  restart: ['Restart the PC?', 'Open apps will close and unsaved work may be lost. You can reconnect once it has signed in again.', 'Restart', true],
  shutdown: ['Shut down the PC?', 'Open apps will close and unsaved work may be lost. It cannot be turned back on from the phone.', 'Shut down', true],
};
$('powerTiles').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-power]');
  if (!b || !conn) return;
  const a = b.dataset.power;
  if (isAndroid()) { conn.send({ t: 'key', k: a }); buzz(); toast(a === 'lock' ? 'Screen locked' : 'Screen woken'); return; }
  const [title, text, ok, danger] = POWER[a];
  if (!(await sheet({ title, text, ok, danger }))) return;
  try { await rq({ t: 'power', a }); toast('Done'); } catch (_) { toast('Could not send'); }
});
$('v-device').addEventListener('click', (e) => {
  const b = e.target.closest('[data-key]');
  if (b && conn) { conn.send({ t: 'key', k: b.dataset.key }); buzz(8); }
});
$('heroBtn').onclick = () => go('screen');
$('wakeBtn').onclick = async () => {
  const H = plugin('Host');
  if (!H || !cur) return;
  try { await H.wol({ targets: JSON.stringify(cur.wol || []) }); toast('Wake signal sent — give it a minute', 3500); setTimeout(() => { status = 'idle'; connectNow(); }, 20000); }
  catch (_) { toast('Could not send the wake signal'); }
};

$('devMenu').onclick = async () => {
  const v = await sheet({ title: cur.name || 'Device', options: [{ label: 'Rename', value: 'rename', icon: 'edit' }, { label: 'Remove device', value: 'remove', icon: 'trash', danger: true }] });
  if (v === 'rename') {
    const name = await sheet({ title: 'Rename device', input: cur.name || '', ok: 'Save' });
    if (name) { cur.name = name; cur.renamed = true; saveDevices(); $('devName').textContent = name; syncWatch(); }
  } else if (v === 'remove') {
    if (!(await sheet({ title: 'Remove this device?', text: 'You will need its QR code to add it again.', ok: 'Remove', danger: true }))) return;
    devices = devices.filter((d) => d !== cur);
    saveDevices(); dropConn(); cur = null; syncWatch();
    history.back();
  }
};

/* ═══════════════════════════ remote screen ═══════════════════════════ */

const stage = $('stage'), scr = $('screen'), sctx = scr.getContext('2d'), curEl = $('cursor'), kb = $('kb');
const S = { fw: 0, fh: 0, sw: 0, z: 1, tx: 0, ty: 0, fit: 1, cx: -1, cy: -1, display: 0, mode: store.get('mode', 'touch'), mods: new Set(), frames: 0, fpsT: 0, wake: null, hintT: 0 };
const QUALITY = { low: [960, 40], mid: [1280, 55], high: [1920, 75] };
const QUALITY_PHONE = { low: [480, 40], mid: [720, 55], high: [1080, 70] };
const LEVELS = ['low', 'mid', 'high'];
let autoLevel = 1;                 // index into LEVELS while quality is "Automatic"
function autoStart() { return conn && conn.via === 'lan' ? (isAndroid() ? 1 : 2) : 1; }
$('tabletBtn').onclick = () => { T.on = true; go('screen'); };
function qualityNow() {
  let q = store.get('quality', 'auto');
  if (q === 'auto') q = LEVELS[autoLevel];
  return (isAndroid() ? QUALITY_PHONE : QUALITY)[q] || QUALITY.mid;
}
function requestStream() {
  if (!conn) return;
  const [maxW, q] = qualityNow();
  const c = conn, m = { t: 'screen', on: true, maxW, q, display: S.display };
  if (T.on && S.rect) m.rect = S.rect;
  if (wantH264()) { m.codec = 'h264'; m.fps = +store.get('fps', 30); }
  vidReset();
  c.request(m, null, 15000).then((r) => { if (c === conn) { VID.codec = r.codec || 'jpeg'; STAT.enc = r.codec === 'h264' ? (r.enc ? r.enc.replace('libx264', 'x264').toUpperCase() : 'H.264') + (r.fps ? ' · ' + r.fps + ' fps max' : '') : 'Pictures'; } }).catch(() => {});
}
function layout() {
  if (!S.fw) return;
  const w = stage.clientWidth, h = stage.clientHeight;
  S.fit = Math.min(w / S.fw, h / S.fh);
  S.z = isAndroid() ? 1 : Math.min(8, Math.max(1, S.z));
  const sw = S.fw * S.fit * S.z, sh = S.fh * S.fit * S.z;
  S.tx = sw <= w ? (w - sw) / 2 : Math.min(0, Math.max(w - sw, S.tx));
  S.ty = sh <= h ? (h - sh) / 2 : Math.min(0, Math.max(h - sh, S.ty));
  scr.style.transform = `translate(${S.tx}px, ${S.ty}px) scale(${S.fit * S.z})`;
  scr.style.borderRadius = isAndroid() ? 18 / (S.fit * S.z) + 'px' : '';
  placeCursor();
}
function placeCursor() {
  if (isAndroid() || S.cx < 0 || !S.fw) { curEl.style.display = 'none'; return; }
  curEl.style.display = '';
  const k = S.fit * S.z;
  curEl.style.transform = `translate(${S.tx + S.cx * S.fw * k - 4}px, ${S.ty + S.cy * S.fh * k - 2}px)`;
}
function followCursor() {                           // touchpad mode: keep the pointer in view
  if (S.mode !== 'pad' || S.z <= 1 || S.cx < 0) return;
  const w = stage.clientWidth, h = stage.clientHeight, k = S.fit * S.z, m = 60;
  const x = S.tx + S.cx * S.fw * k, y = S.ty + S.cy * S.fh * k;
  if (x < m) S.tx += m - x; else if (x > w - m) S.tx -= x - (w - m);
  if (y < m) S.ty += m - y; else if (y > h - m) S.ty -= y - (h - m);
  layout();
}
async function onFrame(meta, payload) {
  const c = conn;
  STAT.bytes += payload.length;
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
  S.sw = meta.sw;
  if (!penOwnsCursor()) { S.cx = meta.cx; S.cy = meta.cy; }
  placeCursor(); followCursor();
  S.frames++;
}

/* ── top strip: connection quality on the left, what you type and press on the right ── */
const VIA_LABEL = { lan: 'Wi-Fi', remote: 'Internet', relay: 'via PC' };
let netTimer = 0, slow = 0, fast = 0;
async function measureNet() {
  if (!conn || currentView !== 'screen') return;
  const t0 = performance.now();
  try { await rq({ t: 'ping' }, null, 5000); } catch (_) { return; }
  const ms = Math.round(performance.now() - t0);
  $('net').dataset.level = ms < 120 ? 3 : ms < 350 ? 2 : 1;
  const now = performance.now(), dt = (now - STAT.t) / 1000;
  const fps = Math.max(0, Math.round((S.frames - STAT.frames) / dt)), mbps = (STAT.bytes * 8 / dt / 1e6).toFixed(1);
  STAT.t = now; STAT.frames = S.frames; STAT.bytes = 0;
  $('netText').textContent = store.get('stats', false)
    ? `${ms} ms · ${fps} fps · ${mbps} Mbps · ${STAT.enc || ''}`
    : `${ms} ms · ${VIA_LABEL[conn.via] || ''}${VID.codec === 'h264' ? ' · HD video' : ''}`;
  if (store.get('quality', 'auto') !== 'auto') return;
  // Automatic quality: step down when the link is slow, back up when it has been fast for a while.
  if (ms > 450) { slow++; fast = 0; } else if (ms < 140) { fast++; slow = 0; } else { slow = 0; fast = 0; }
  if (slow >= 2 && autoLevel > 0) { autoLevel--; slow = 0; requestStream(); }
  else if (fast >= 6 && autoLevel < autoStart()) { autoLevel++; fast = 0; requestStream(); }
}

const KEY_LABEL = { enter: '↵ Enter', backspace: '⌫', tab: 'Tab', escape: 'Esc', delete: 'Del', left: '←', right: '→', up: '↑', down: '↓', home: 'Home', end: 'End',
  pageup: 'PgUp', pagedown: 'PgDn', printscreen: 'PrtSc', win: 'Win', ctrl: 'Ctrl', alt: 'Alt', shift: 'Shift', back: 'Back', recents: 'Recents', notifications: 'Notifications',
  quicksettings: 'Quick settings', lock: 'Lock', wake: 'Wake', volup: 'Vol +', voldown: 'Vol −', volmute: 'Mute', space: 'Space' };
const keyName = (k) => KEY_LABEL[k] || (/^f\d+$/.test(k) ? k.toUpperCase() : k.length === 1 ? k.toUpperCase() : k);
let echoTimer = 0, echoText = '';
function echoShow() {
  const box = $('echoKeys');
  box.classList.remove('fade');
  clearTimeout(echoTimer);
  echoTimer = setTimeout(() => { box.classList.add('fade'); echoTimer = setTimeout(() => { box.textContent = ''; echoText = ''; box.classList.remove('fade'); }, 500); }, 2600);
}
// Typed characters collect in one light chip; pressed buttons each get a dark chip.
function echoType(str) {
  const box = $('echoKeys');
  let chip = box.lastElementChild;
  if (!chip || !chip.classList.contains('text')) {
    chip = document.createElement('span'); chip.className = 'chipk text'; echoText = '';
    box.append(chip);
  }
  echoText += str.replace(/\n/g, '↵');
  const chars = [...echoText];
  chip.textContent = chars.length > 22 ? '…' + chars.slice(-22).join('') : echoText;
  trimEcho(); echoShow();
}
function echoBackspace() {
  const chip = $('echoKeys').lastElementChild;
  if (chip && chip.classList.contains('text') && echoText) {
    echoText = [...echoText].slice(0, -1).join('');
    const chars = [...echoText];
    chip.textContent = chars.length > 22 ? '…' + chars.slice(-22).join('') : echoText;
    if (!echoText) chip.remove();
    echoShow();
  } else echoKey('backspace');
}
// What a tap landed on, as reported by the controlled phone. Single characters
// (keyboard keys, PIN digits) collect like typed text; anything else is its own chip.
function echoTap(label) {
  if (!label) return;
  if ([...label].length === 1) { echoType(label); return; }
  const chip = document.createElement('span');
  chip.className = 'chipk tap';
  chip.textContent = label;
  $('echoKeys').append(chip);
  trimEcho(); echoShow();
}
function echoKey(k, mods) {
  const chip = document.createElement('span');
  chip.className = 'chipk';
  chip.textContent = [...(mods || []), k].map(keyName).join(' + ');
  $('echoKeys').append(chip);
  trimEcho(); echoShow();
}
function trimEcho() {
  const box = $('echoKeys');
  while (box.children.length > 4) box.firstElementChild.remove();
}

function setImmersive(on) {
  $('v-screen').classList.toggle('immersive', on);
  $('fsExit').hidden = !on;
  const H = plugin('Host');
  if (H) H.immersive({ on }).catch(() => {});
  setTimeout(fitViewport, 60);
}
$('fsExit').onclick = () => setImmersive(false);

async function saveScreenshot() {
  if (!S.fw) return;
  const name = `${(cur && cur.name ? cur.name : 'screen').replace(/[^\w-]+/g, '-')}-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.png`;
  const blob = await new Promise((r) => scr.toBlob(r, 'image/png'));
  if (!blob) { toast('Could not save the picture'); return; }
  const H = plugin('Host');
  try {
    if (H) {
      await H.saveImage({ name, data: b64(new Uint8Array(await blob.arrayBuffer())) });
      toast('Saved to Pictures / PCRemote');
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      toast('Screenshot saved');
    }
  } catch (_) { toast('Could not save the picture'); }
}
function showHint(text, ms = 3600) {
  const h = $('hint');
  h.hidden = true; void h.offsetWidth;
  h.textContent = text; h.hidden = false;
  clearTimeout(S.hintT);
  S.hintT = setTimeout(() => { h.hidden = true; }, ms);
}
function setMode(mode, announce) {
  S.mode = mode; store.set('mode', mode);
  $('modeBtn').innerHTML = icon(mode === 'touch' ? 'touch' : 'pad') + `<small>${mode === 'touch' ? 'Touch' : 'Trackpad'}</small>`;
  if (announce) showHint(mode === 'touch' ? 'Touch: tap where you want to click. Hold for right-click, hold then drag to drag.' : 'Trackpad: slide to move the pointer, tap to click. Two fingers scroll.', 4200);
}
enterHooks.screen = () => {
  if (!conn) { history.back(); return; }
  const android = isAndroid();
  S.z = 1; S.fw = 0; S.frames = 0; S.fpsT = performance.now(); S.mods.clear(); syncMods();
  S.display = Math.min(Math.max(caps.includes('allmon') && nDisplays() > 1 ? -1 : 0, (cur && cur.display) || 0), nDisplays() - 1);
  scr.width = scr.height = 0;
  $('scrLoading').hidden = false; $('hint').hidden = true; $('echoKeys').textContent = ''; echoText = '';
  $('net').dataset.level = 0; $('netText').textContent = VIA_LABEL[conn.via] || '';
  autoLevel = autoStart(); slow = fast = 0;
  clearInterval(netTimer); netTimer = setInterval(measureNet, 3000); setTimeout(measureNet, 400);
  $('keysPanel').hidden = true; $('keysBtn').classList.remove('on');
  applyToolbar(); showSoundButton(); recShow(REC.on ? 'recording' : null, REC.on ? $('recNote').textContent : '');
  setMode(S.mode, false);
  conn.on('frame', onFrame);
  conn.on('vf', onVideoFrame);
  STAT.t = performance.now(); STAT.frames = 0; STAT.bytes = 0;
  VID.codec = 'jpeg'; VID.hintPct = -10;
  applyViewOnly();
  conn.on('cur', (m) => { if (penOwnsCursor()) return; S.cx = m.cx; S.cy = m.cy; placeCursor(); followCursor(); });
  conn.on('tap', (m) => echoTap(m.label));
  tabletEnter();
  requestStream();
  const key = android ? 'hintedPhone' : 'hinted';
  if (T.on) {
    if (!store.get('hintedTablet', false)) { store.set('hintedTablet', true); setTimeout(() => showHint(tPref('gesture', 'pc') === 'pc' && caps.includes('canvas') ? 'Draw with one finger or a stylus. Two fingers move and zoom the canvas; tap with two fingers to undo.' : 'Draw with one finger or a stylus. Use two fingers to zoom and move the view.', 5500), 700); }
  } else if (!store.get(key, false)) { store.set(key, true); setTimeout(() => (android ? showHint(caps.includes('live') ? 'Touch the picture exactly as you would touch that phone.' : 'Touch the picture exactly as you would touch that phone. Swipes are sent when you lift your finger.', 4500) : setMode(S.mode, true)), 700); }
  if (navigator.wakeLock) navigator.wakeLock.request('screen').then((w) => { S.wake = w; }).catch(() => {});
  fitViewport();
};
leaveHooks.screen = () => {
  if (S.rot && !T.on) setRotation(null);
  $('areaSel').hidden = true;
  tabletLeave();
  if (VOICE.on) voiceStop();
  if (conn) { conn.send({ t: 'screen', on: false }); conn.on('frame', null); conn.on('vf', null); conn.on('cur', null); conn.on('tap', null); }
  vidReset();
  kb.blur();
  clearInterval(netTimer);
  if ($('v-screen').classList.contains('immersive')) setImmersive(false);
  if (S.wake) { S.wake.release().catch(() => {}); S.wake = null; }
  $('v-screen').style.height = '';
};
$('scrBack').onclick = () => history.back();
function fitViewport() {                              // keep the picture above the on-screen keyboard
  if (currentView !== 'screen') return;
  const vv = window.visualViewport;
  $('v-screen').style.height = vv ? vv.height + 'px' : '';
  layout();
}
if (window.visualViewport) window.visualViewport.addEventListener('resize', fitViewport);
window.addEventListener('resize', fitViewport);

/* ── gestures ── */

const ptrs = new Map();
let G = null;
let lastTap = { t: 0, x: 0, y: 0 };
let moveQueued = null, moveRaf = 0, relAcc = { x: 0, y: 0 }, wheelAcc = 0;

const toNorm = (px, py) => {
  const k = S.fit * S.z;
  return [Math.min(1, Math.max(0, (px - S.tx) / k / S.fw)), Math.min(1, Math.max(0, (py - S.ty) / k / S.fh))];
};
const stagePt = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function ripple(x, y) {
  const r = document.createElement('i');
  r.className = 'ripple'; r.style.left = x + 'px'; r.style.top = y + 'px';
  $('ripples').append(r);
  setTimeout(() => r.remove(), 480);
}
function sendMove(px, py, immediate) {
  const [x, y] = toNorm(px, py);
  S.cx = x; S.cy = y; placeCursor();
  if (immediate) { moveQueued = null; conn && conn.send({ t: 'm', a: 'move', x, y, display: S.display }); return; }
  moveQueued = { t: 'm', a: 'move', x, y, display: S.display };
  if (!moveRaf) moveRaf = requestAnimationFrame(flushMove);
}
function sendRel(dx, dy) { relAcc.x += dx; relAcc.y += dy; if (!moveRaf) moveRaf = requestAnimationFrame(flushMove); }
function flushMove() {
  moveRaf = 0;
  if (!conn) return;
  if (moveQueued) { conn.send(moveQueued); moveQueued = null; }
  const dx = Math.trunc(relAcc.x), dy = Math.trunc(relAcc.y);
  if (dx || dy) { relAcc.x -= dx; relAcc.y -= dy; conn.send({ t: 'm', a: 'rel', dx, dy }); }
}
const click = (b = 'l', n = 1) => conn && conn.send({ t: 'm', a: 'click', b, n });
const button = (down, b = 'l') => conn && conn.send({ t: 'm', a: down ? 'down' : 'up', b });

/* Android: record what the fingers do and replay it on the other phone. */
const A = { strokes: new Map(), t0: 0, done: [], live: null, liveDot: null, liveStart: [0, 0], liveLast: [0, 0], liveMoved: false, liveRaf: 0 };
const liveSend = (a, px, py) => { const [x, y] = toNorm(px, py); conn && conn.send({ t: 'gs', a, x: +x.toFixed(4), y: +y.toFixed(4) }); };
function androidDown(e, x, y) {
  if (A.live !== null) {                                  // a second finger: finish the live touch, record the rest
    liveSend('up', A.liveLast[0], A.liveLast[1]);
    const first = A.live; A.live = null;
    A.t0 = performance.now(); A.done = [];
    A.strokes.set(first, { pts: [toNorm(...A.liveLast)], px: [[...A.liveLast]], start: 0, moved: false, dot: A.liveDot });
  } else if (A.strokes.size === 0 && caps.includes('live')) {
    A.live = e.pointerId; A.liveStart = [x, y]; A.liveLast = [x, y]; A.liveMoved = false;
    A.liveDot = document.createElement('i');
    A.liveDot.className = 'trail'; A.liveDot.style.left = x + 'px'; A.liveDot.style.top = y + 'px';
    $('ripples').append(A.liveDot);
    liveSend('down', x, y);
    return;
  }
  if (A.strokes.size === 0) { A.t0 = performance.now(); A.done = []; }
  const dot = document.createElement('i');
  dot.className = 'trail'; dot.style.left = x + 'px'; dot.style.top = y + 'px';
  $('ripples').append(dot);
  A.strokes.set(e.pointerId, { pts: [toNorm(x, y)], px: [[x, y]], start: performance.now() - A.t0, moved: false, dot });
}
function androidMove(e, x, y) {
  if (A.live === e.pointerId) {
    if (Math.hypot(x - A.liveStart[0], y - A.liveStart[1]) > 8) A.liveMoved = true;
    A.liveLast = [x, y];
    A.liveDot.style.left = x + 'px'; A.liveDot.style.top = y + 'px';
    if (A.liveMoved && !A.liveRaf) A.liveRaf = requestAnimationFrame(() => { A.liveRaf = 0; if (A.live !== null) liveSend('move', A.liveLast[0], A.liveLast[1]); });
    return;
  }
  const s = A.strokes.get(e.pointerId);
  if (!s) return;
  const [lx, ly] = s.px[s.px.length - 1];
  if (Math.hypot(x - lx, y - ly) < 6) return;
  if (Math.hypot(x - s.px[0][0], y - s.px[0][1]) > 10) s.moved = true;
  s.px.push([x, y]); s.pts.push(toNorm(x, y));
  s.dot.style.left = x + 'px'; s.dot.style.top = y + 'px';
}
function androidUp(e, cancelled) {
  if (A.live === e.pointerId) {
    A.live = null;
    A.liveDot.remove();
    liveSend(cancelled ? 'cancel' : 'up', A.liveLast[0], A.liveLast[1]);
    if (!A.liveMoved && !cancelled) { ripple(A.liveStart[0], A.liveStart[1]); buzz(6); }
    return;
  }
  const s = A.strokes.get(e.pointerId);
  if (!s) return;
  A.strokes.delete(e.pointerId);
  s.dot.remove();
  s.dur = Math.max(40, performance.now() - A.t0 - s.start);
  if (!cancelled) A.done.push(s);
  if (A.strokes.size > 0 || !A.done.length) return;
  const strokes = A.done.slice(0, 3).map((st) => {
    let pts = st.moved ? st.pts : [st.pts[0]];
    if (pts.length > 48) { const step = pts.length / 48; pts = Array.from({ length: 48 }, (_, i) => pts[Math.floor(i * step)]).concat([pts[pts.length - 1]]); }
    return { pts: pts.map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]), start: Math.round(st.start), dur: Math.round(Math.min(st.dur, 8000)) };
  });
  if (strokes.length === 1 && strokes[0].pts.length === 1) { ripple(s.px[0][0], s.px[0][1]); buzz(6); }
  conn && conn.send({ t: 'g', strokes });
  A.done = [];
}

stage.addEventListener('pointerdown', (e) => {
  if (!S.fw || !conn) return;
  e.preventDefault();
  stage.setPointerCapture(e.pointerId);
  const [x, y] = stagePt(e);
  if (T.on) { tabDown(e, x, y); return; }
  if (isAndroid()) { androidDown(e, x, y); return; }
  ptrs.set(e.pointerId, { x, y });
  if (ptrs.size === 1) {
    const now = performance.now();
    const quick = now - lastTap.t < 320 && Math.hypot(x - lastTap.x, y - lastTap.y) < 40;
    G = { type: 'one', sx: x, sy: y, lx: x, ly: y, t: now, moved: false, held: false, drag: false };
    G.timer = setTimeout(() => { if (G && G.type === 'one' && !G.moved) { G.held = true; buzz(25); } }, 480);
    if (S.mode === 'pad' && quick) { G.drag = true; button(true); }      // tap, then touch again and move = drag
  } else if (ptrs.size === 2) {
    if (G) { clearTimeout(G.timer); if (G.drag) button(false); }
    const [a, b] = [...ptrs.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    G = { type: 'two', kind: '', d0: d, dist: d, mx, my, sx: mx, sy: my, t: performance.now() };
  }
});
stage.addEventListener('pointermove', (e) => {
  const [x, y] = stagePt(e);
  if (T.on) { tabMove(e, x, y); return; }
  if (isAndroid()) { androidMove(e, x, y); return; }
  const p = ptrs.get(e.pointerId);
  if (!p || !G) return;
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
      const gain = (1.3 + Math.min(2.2, Math.hypot(dx, dy) / 14)) * ((S.sw || 1920) / 1300);
      sendRel(dx * gain, dy * gain);
    } else if (G.drag) sendMove(x, y);
    else if (S.z > 1.02) { S.tx += dx; S.ty += dy; layout(); }
    else sendMove(x, y);                               // not zoomed: the finger moves the pointer
  } else if (G.type === 'two' && ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    if (!G.kind) {
      if (Math.abs(d - G.d0) > 26) G.kind = 'pinch';
      else if (Math.hypot(mx - G.sx, my - G.sy) > 14) G.kind = 'scroll';
    }
    if (G.kind === 'pinch') {
      const z = Math.min(8, Math.max(1, S.z * (d / G.dist))), k = z / S.z;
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
  if (T.on) { tabUp(e); return; }
  if (isAndroid()) { androidUp(e, e.type === 'pointercancel'); return; }
  if (!ptrs.delete(e.pointerId) || !G) return;
  const g = G;
  if (g.type === 'two') {
    if (ptrs.size > 0) return;
    G = null; wheelAcc = 0;
    if (!g.kind && performance.now() - g.t < 350 && e.type === 'pointerup') {      // two-finger tap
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
  if (S.mode === 'touch') { sendMove(g.sx, g.sy, true); ripple(g.sx, g.sy); }
  if (g.held) { click('r'); return; }                 // long press
  click('l'); buzz(6);
  lastTap = { t: performance.now(), x: g.sx, y: g.sy };
}
stage.addEventListener('pointerup', pointerEnd);
stage.addEventListener('pointercancel', pointerEnd);
stage.addEventListener('contextmenu', (e) => e.preventDefault());
stage.addEventListener('wheel', (e) => { e.preventDefault(); conn && !isAndroid() && conn.send({ t: 'm', a: 'wheel', dy: -Math.sign(e.deltaY) * 120 }); }, { passive: false });

/* ═══════════════════════════ drawing tablet ═══════════════════════════ */
// The phone's surface becomes a graphics tablet for the PC: one finger or a stylus draws
// (as real pen input with pressure where Windows allows it); two fingers zoom and move the view.

const T = {
  on: false, move: false, tool: '', held: new Set(), penSeen: false,
  stroke: null,            // { id, pen, last:[x,y,t], p }
  pending: null,           // a touch that will become a stroke unless a second finger arrives
  touches: new Map(), pinch: null, queue: [], raf: 0, hovering: false, inkFade: 0,
  cg: null,                // two-finger gesture on the PC's canvas: { mode: pan|zoom, … }
  multi: null,             // two/three-finger tap → undo/redo
  inkRefused: false,       // Windows did not accept pen input: strokes go as mouse
};
const nDisplays = () => (info && info.displays ? info.displays.length : 1);
const useInk = () => caps.includes('ink') && tPref('ink', true) && !T.inkRefused;
const tPref = (k, d) => store.get('tab.' + k, d);
// Real pen input does not move the PC's mouse pointer, so in that mode the pointer shown here follows the finger itself.
function penOwnsCursor() { return T.on && useInk(); }
const combo = (c) => { const parts = c.split('+'); sendKey(parts.pop(), parts); };

function buildRail() {
  const rail = $('rail');
  const prof = activeProfile();
  const btn = (ic, label, fn, cls = '') => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls;
    b.innerHTML = icon(ic) + '<span></span>';
    b.lastElementChild.textContent = label;
    b.onclick = () => { fn(b); buzz(6); };
    rail.append(b);
    return b;
  };
  const sep = () => rail.append(document.createElement('hr'));
  rail.textContent = '';
  btn('x', 'Close', () => history.back());
  if (nDisplays() > 1) btn('monitors', monLabel(), () => chooseMonitor(), 'mon');
  if (caps.includes('area')) btn('crop', S.rect ? 'Area' : 'Full', () => chooseArea(), 'mon' + (S.rect ? ' on' : ''));
  if (caps.includes('ink')) {
    const pm = btn(useInk() ? 'nib' : 'cursor', useInk() ? 'Pen' : 'Mouse', () => {
      if (T.inkRefused) { T.inkRefused = false; store.set('tab.ink', true); }
      else store.set('tab.ink', !tPref('ink', true));
      showHint(useInk() ? 'Pen input with pressure (Windows Ink)' : 'Mouse input — works in every program, no pressure', 2400);
      buildRail();
    }, 'input');
    pm.classList.toggle('warn', T.inkRefused);
  }
  const mv = btn('cursor', 'Move', () => { T.move = !T.move; mv.classList.toggle('on', T.move); showHint(T.move ? 'Move: your finger moves the pointer without drawing.' : 'Draw: your finger draws again.', 2200); });
  mv.classList.toggle('on', T.move);
  sep();
  for (const it of prof.items) {
    if (it.type === 'sep') { sep(); continue; }
    const b = btn(it.icon, it.label, (el) => runItem(it, el), it.type === 'tool' ? 'tool' : '');
    b.dataset.id = it.id;
    if (it.type === 'tool') b.classList.toggle('on', T.tool === it.id);
    if (it.type === 'hold') b.classList.toggle('on', T.held.has(it.keys));
  }
  sep();
  btn('edit', 'Buttons', editButtons);
  btn('sliders', 'Options', tabletOptions);
}

async function tabletOptions() {
  const ink = caps.includes('ink');
  const pr = tPref('pressure', 'auto'), dw = tPref('drawWith', 'auto');
  const useInk = ink && tPref('ink', true) && !T.inkRefused;
  const v = await sheet({ title: 'Tablet options', options: [
    { label: 'Buttons: ' + activeProfile().name + ' (change, add your own)', value: 'buttons', icon: 'apps' },
    { label: 'Pen feel: pressure and smoothing', value: 'feel', icon: 'brush' },
    ...(caps.includes('area') ? [{ label: 'Shows: ' + (S.rect ? 'part of the screen' : 'the whole monitor'), value: 'area', icon: 'crop' }] : []),
    { label: 'Draw with: ' + { auto: 'Finger, or stylus once used', finger: 'Finger and stylus', pen: 'Stylus only' }[dw], value: 'drawWith', icon: 'touch' },
    { label: 'Pressure from: ' + { auto: 'Stylus force · finger speed', speed: 'Speed', off: 'Nothing (constant)' }[pr], value: 'pressure', icon: 'brush' },
    { label: 'Input: ' + (useInk ? 'Pen with pressure (Windows Ink)' : ink ? 'Mouse' : 'Mouse (pen input not available on this PC)'), value: 'ink', icon: 'nib' },
    { label: 'Two fingers: ' + (tPref('gesture', 'pc') === 'pc' ? 'move and zoom the canvas on the PC' : "zoom this phone's picture"), value: 'gesture', icon: 'hand' },
    ...(nDisplays() > 1 ? [{ label: 'Monitor: ' + (tPref('follow', true) ? 'follow the program in front' : `always ${monLabel()}`), value: 'follow', icon: 'monitors' }] : []),
    { label: 'Screen rotation: ' + (tPref('landscape', true) ? 'Landscape' : 'Free'), value: 'rot', icon: 'restart' },
    { label: 'Fit the picture', value: 'fit', icon: 'collapse' },
    { label: 'Save a screenshot', value: 'shot', icon: 'camera' },
  ] });
  const cycle = (key, list, cur) => store.set('tab.' + key, list[(list.indexOf(cur) + 1) % list.length]);
  if (v === 'buttons') { editButtons(); return; }
  if (v === 'feel') { penFeel(); return; }
  if (v === 'area') { chooseArea(); return; }
  if (v === 'drawWith') cycle('drawWith', ['auto', 'finger', 'pen'], dw);
  else if (v === 'pressure') cycle('pressure', ['auto', 'speed', 'off'], pr);
  else if (v === 'ink' && ink) { T.inkRefused = false; store.set('tab.ink', !useInk); buildRail(); }
  else if (v === 'gesture') { store.set('tab.gesture', tPref('gesture', 'pc') === 'pc' ? 'phone' : 'pc'); S.z = 1; layout(); }
  else if (v === 'follow') store.set('tab.follow', !tPref('follow', true));
  else if (v === 'rot') { store.set('tab.landscape', !tPref('landscape', true)); applyTabletRotation(); }
  else if (v === 'fit') { S.z = 1; layout(); }
  else if (v === 'shot') shotMenu();
  if (v && v !== 'fit' && v !== 'shot') tabletOptions();           // show the new choice
}
function applyTabletRotation() {
  const H = plugin('Host');
  if (H) H.orientation({ mode: T.on && tPref('landscape', true) ? 'landscape' : 'auto' }).catch(() => {});
}
function tabletEnter() {
  $('v-screen').classList.toggle('tablet', T.on);
  $('rail').hidden = !T.on;
  if (!T.on) return;
  T.stroke = null; T.pending = null; T.pinch = null; T.touches.clear(); T.queue = []; T.held.clear(); T.tool = '';
  T.cg = null; T.multi = null; T.inkRefused = false;
  buildRail();
  applyTabletRotation();
  const H = plugin('Host');
  if (H) H.immersive({ on: true }).catch(() => {});
  inkResize();
  conn.on('pen.mode', (m) => {
    if (m.ink === false && !T.inkRefused) { T.inkRefused = true; buildRail(); toast('Windows did not accept pen input — drawing with the mouse instead (no pressure)', 4500); }
  });
  S.rect = null; T.lastApp = '';
  tabletFollow();
  clearInterval(T.followTimer);
  T.followTimer = setInterval(() => tabletFollow(true), 4000);
}
const APP_NAME = { 'illustrator.exe': 'Illustrator', 'photoshop.exe': 'Photoshop', 'clipstudiopaint.exe': 'Clip Studio', 'krita.exe': 'Krita', 'coreldrw.exe': 'CorelDRAW', 'figma.exe': 'Figma', 'inkscape.exe': 'Inkscape' };
// Follows the program in front: its monitor, its set of buttons and (if chosen) its window.
async function tabletFollow(poll) {
  if (!caps.includes('tabinfo')) return;
  let r;
  try { r = await rq({ t: 'tab.info' }, null, 6000); } catch (_) { return; }
  if (!T.on || currentView !== 'screen') return;
  const appChanged = r.app && r.app !== T.lastApp;
  if (poll && !appChanged && !(tPref('area', 'screen') === 'window' && S.rect)) return;
  T.lastApp = r.app || T.lastApp;
  let rebuild = !poll;
  const pid = profileForApp(r.app);
  if (pid && pid !== tPref('profile', tPref('preset', 'illustrator'))) { store.set('tab.profile', pid); T.tool = ''; rebuild = true; if (poll) showHint(`${getProfile(pid).name} buttons`, 1500); }
  if ((appChanged || !poll) && tPref('follow', true) && S.display >= 0 && r.display >= 0 && r.display < (r.displays || nDisplays()) && r.display !== S.display) {
    S.display = r.display; if (cur) { cur.display = r.display; saveDevices(); }
    rebuild = true;
    if (tPref('area', 'screen') !== 'window') { S.rect = null; requestStream(); }
  }
  if (tPref('area', 'screen') === 'window' && r.win && r.display === S.display) {
    const same = S.rect && S.rect.every((v, i) => Math.abs(v - r.win[i]) < 0.02);
    if (!same) { S.rect = r.win; S.z = 1; requestStream(); rebuild = true; }
  }
  if (rebuild) buildRail();
  if (poll) return;
  const name = APP_NAME[r.app] || (pid ? getProfile(pid).name : '');
  const where = (r.displays || nDisplays()) > 1 ? monLabel() : 'the PC';
  const text = name ? `Drawing on ${where} · ${name}` : `Drawing on ${where}. Tip: click into Illustrator on the PC first, then open the tablet.`;
  setTimeout(() => { if (T.on) showHint(text, 3800); }, $('hint').hidden ? 0 : 5600);       // after the first-time tip, if one is showing
}
// The monitor to show and draw on; remembered per device.
function setDisplay(d) {
  S.display = d; S.z = 1;
  if (cur) { cur.display = d; saveDevices(); }
  requestStream();
  if (T.on) buildRail();
}
async function chooseMonitor() {
  const ds = (info && info.displays) || [];
  if (ds.length < 2) return;
  const v = await sheet({ title: T.on ? 'Draw on which monitor?' : 'Which monitor?', options: [
    ...ds.map((d, i) => ({ label: `Monitor ${i + 1} · ${d.w}×${d.h}${d.x === 0 && d.y === 0 ? ' · main' : ''}`, value: 'm' + i, icon: 'monitors', selected: i === S.display })),
    ...(caps.includes('allmon') ? [{ label: 'Both side by side', value: 'm-1', icon: 'monitors', selected: S.display < 0 }] : []),
    ...(T.on ? [{ label: tPref('follow', true) ? 'Follow the program in front: on' : 'Follow the program in front: off', value: 'follow', icon: 'restart' }] : []),
  ] });
  if (!v) return;
  if (v === 'follow') { store.set('tab.follow', !tPref('follow', true)); if (tPref('follow', true)) tabletFollow(); return; }
  const d = +v.slice(1);
  if (d !== S.display) { S.rect = null; setDisplay(d); showHint(d < 0 ? 'Both monitors' : `${T.on ? 'Drawing on ' : ''}Monitor ${d + 1}`, 1800); }
}
function tabletLeave() {
  if (!T.on) return;
  clearInterval(T.followTimer);
  closeRadial();
  S.rect = null;
  if (T.cg && T.cg.mode === 'pan') conn && conn.send({ t: 'tg', a: 'pan.end', x: 0.5, y: 0.5, display: S.display, ...areaMsg() });
  T.cg = null;
  if (conn) conn.on('pen.mode', null);
  if (T.stroke) penSend('up', []);
  penSend('out', []);
  for (const k of T.held) conn && conn.send({ t: 'kd', k, down: false });
  T.held.clear();
  T.on = false;
  $('v-screen').classList.remove('tablet');
  $('rail').hidden = true;
  const H = plugin('Host');
  if (H) { H.orientation({ mode: 'auto' }).catch(() => {}); H.immersive({ on: false }).catch(() => {}); }
}

/* sending pen input: points are batched once per screen refresh */
function penSend(a, pts, extra) {
  if (!conn) return;
  conn.send({ t: 'pen', a, pts, display: S.display, ...areaMsg(), ink: useInk(), ...(extra || {}) });
}
function penFlush() {
  T.raf = 0;
  if (!T.queue.length) return;
  const pts = T.queue; T.queue = [];
  penSend(T.stroke ? 'move' : 'hover', T.stroke ? pts : pts.slice(-1));
}
function penQueue(pt) { T.queue.push(pt); if (!T.raf) T.raf = requestAnimationFrame(penFlush); }

// Pressure for one sample: a stylus reports real force; for a finger it is derived from speed
// (slow = heavier), which gives strokes a natural taper.
function penPressure(e, x, y, t, st) {
  const mode = tPref('pressure', 'auto');
  return mode === 'off' ? 0.5 : shapePressure(rawPressure(e, x, y, t, st, mode));
}
function rawPressure(e, x, y, t, st, mode) {
  if (mode === 'auto' && e.pointerType === 'pen' && e.pressure > 0) return Math.min(1, e.pressure);
  let target = 0.55;
  if (st && st.last) {
    const dt = Math.max(1, t - st.last[2]);
    const v = Math.hypot(x - st.last[0], y - st.last[1]) / dt;        // px per ms
    target = Math.max(0.12, Math.min(0.95, 0.95 - v * 0.42));
  } else target = 0.25;
  const prev = st && st.rp !== undefined ? st.rp : target;
  const v = prev + (target - prev) * 0.25;
  if (st) st.rp = v;
  return v;
}
const fingerDraws = () => { const dw = tPref('drawWith', 'auto'); return dw === 'finger' || (dw === 'auto' && !T.penSeen); };

/* local ink: an instant preview of the stroke while the PC's picture catches up */
const inkCv = $('ink'), inkCtx = inkCv.getContext('2d');
function inkResize() {
  const r = Math.min(window.devicePixelRatio || 1, 2);
  inkCv.width = Math.round(stage.clientWidth * r); inkCv.height = Math.round(stage.clientHeight * r);
  inkCtx.setTransform(r, 0, 0, r, 0, 0);
}
function inkSegment(x0, y0, x1, y1, p) {
  inkCtx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#8f81ff';
  inkCtx.globalAlpha = 0.85; inkCtx.lineCap = 'round';
  inkCtx.lineWidth = 1.2 + p * 3.2;
  inkCtx.beginPath(); inkCtx.moveTo(x0, y0); inkCtx.lineTo(x1, y1); inkCtx.stroke();
}
function inkClearSoon() {
  clearTimeout(T.inkFade);
  T.inkFade = setTimeout(() => { if (!T.stroke) inkCtx.clearRect(0, 0, inkCv.width, inkCv.height); }, 450);
}

function strokeStart(e, x, y) {
  const t = performance.now();
  const st = { id: e.pointerId, pen: e.pointerType === 'pen', last: null, p: undefined, sx: x, sy: y };
  st.p = penPressure(e, x, y, t, st);
  st.last = [x, y, t];
  T.stroke = st; T.queue = [];
  clearTimeout(T.inkFade);
  const [nx, ny] = toNorm(x, y);
  penSend('down', [[+nx.toFixed(5), +ny.toFixed(5), +st.p.toFixed(3)]], { er: st.pen && (e.buttons & 32) !== 0, barrel: st.pen && (e.buttons & 2) !== 0 });
  S.cx = nx; S.cy = ny; placeCursor();
}
function strokePoint(e, x, y) {
  const st = T.stroke, t = performance.now();
  if (Math.hypot(x - st.last[0], y - st.last[1]) < 0.6) return;
  const p = penPressure(e, x, y, t, st);
  const a = 1 - feel().smooth * 0.08;                  // smoothing: the line follows the finger a little behind
  const sx = st.sx + (x - st.sx) * a, sy = st.sy + (y - st.sy) * a;
  inkSegment(st.sx, st.sy, sx, sy, p);
  st.sx = sx; st.sy = sy;
  st.p = p; st.last = [x, y, t];
  const [nx, ny] = toNorm(sx, sy);
  penQueue([+nx.toFixed(5), +ny.toFixed(5), +p.toFixed(3)]);
  S.cx = nx; S.cy = ny; placeCursor();
}
function strokeEnd() {
  if (!T.stroke) return;
  cancelAnimationFrame(T.raf); T.raf = 0;
  const st0 = T.stroke;
  if (st0.last && !st0.cancelled && feel().smooth > 0) {      // catch up with where the finger ended
    for (let i = 1; i <= 4; i++) {
      const x = st0.sx + (st0.last[0] - st0.sx) * i / 4, y = st0.sy + (st0.last[1] - st0.sy) * i / 4;
      const [nx, ny] = toNorm(x, y);
      T.queue.push([+nx.toFixed(5), +ny.toFixed(5), +st0.p.toFixed(3)]);
    }
  }
  const pts = T.queue; T.queue = [];
  if (pts.length) penSend('move', pts);
  penSend('up', []);
  T.stroke = null;
  inkClearSoon();
}
function hoverTo(x, y) {
  const [nx, ny] = toNorm(x, y);
  T.hovering = true;
  penQueue([+nx.toFixed(5), +ny.toFixed(5), 0]);
  S.cx = nx; S.cy = ny; placeCursor();
}

function tabDown(e, x, y) {
  if (!$('radial').hidden) { closeRadial(); return; }
  if (e.pointerType === 'pen') {
    T.penSeen = true;
    if (T.pending) { clearTimeout(T.pending.timer); T.pending = null; }
    if (T.move) hoverTo(x, y); else strokeStart(e, x, y);
    return;
  }
  T.touches.set(e.pointerId, { x, y, x0: x, y0: y });
  if (T.touches.size === 1) T.multi = { n: 1, t0: performance.now(), moved: false };
  else if (T.multi) T.multi.n = Math.max(T.multi.n, T.touches.size);
  if (T.touches.size === 2) {                                    // two fingers: the view, never the drawing
    if (T.pending) { clearTimeout(T.pending.timer); T.pending = null; }
    if (T.stroke && !T.stroke.pen) { T.stroke.cancelled = true; strokeEnd(); }
    if (T.hovering) { T.hovering = false; penSend('out', []); }
    const [a, b] = [...T.touches.values()];
    const g = { dist: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
    if (tPref('gesture', 'pc') === 'pc' && caps.includes('canvas')) T.cg = { ...g, mode: null, ref: g.dist, raf: 0, last: null };
    else T.pinch = g;
    clearTimeout(T.radialTimer);
    T.radialTimer = setTimeout(() => {
      if (T.touches.size !== 2 || (T.cg && T.cg.mode) || (T.multi && T.multi.moved)) return;
      const [p1, p2] = [...T.touches.values()];
      T.cg = null; T.pinch = null; if (T.multi) T.multi.moved = true;
      openRadial((p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
    }, 480);
    inkCtx.clearRect(0, 0, inkCv.width, inkCv.height);
    return;
  }
  if (T.touches.size > 2 || T.stroke) return;
  if (T.move) { hoverTo(x, y); T.pending = null; T.touchMode = 'hover'; return; }
  if (!fingerDraws()) { T.touchMode = 'pan'; return; }
  // Wait a moment before drawing, so a two-finger gesture does not leave a dot behind.
  T.touchMode = 'draw';
  T.pending = { id: e.pointerId, e, x, y, pts: [[x, y]], timer: setTimeout(() => { const pd = T.pending; if (!pd) return; T.pending = null; strokeStart(pd.e, pd.x, pd.y); for (const [px, py] of pd.pts.slice(1)) strokePoint(pd.e, px, py); }, 90) };
}
function tabMove(e, x, y) {
  if (e.pointerType === 'pen') {
    if (T.stroke && T.stroke.id === e.pointerId) {
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      if (list.length > 1) { const r = stage.getBoundingClientRect(); for (const c of list) strokePoint(c, c.clientX - r.left, c.clientY - r.top); } else strokePoint(e, x, y);
    } else if (!T.stroke) hoverTo(x, y);                          // the stylus is hovering above the glass
    return;
  }
  const tp = T.touches.get(e.pointerId);
  if (!tp) return;
  const dx = x - tp.x, dy = y - tp.y;
  tp.x = x; tp.y = y;
  if (T.multi && Math.hypot(x - tp.x0, y - tp.y0) > 12) T.multi.moved = true;
  if (T.cg && T.touches.size >= 2) { canvasMove(); return; }
  if (T.pinch && T.touches.size >= 2) {
    const [a, b] = [...T.touches.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const z = Math.min(8, Math.max(1, S.z * (d / T.pinch.dist))), k = z / S.z;
    S.tx = mx - (T.pinch.mx - S.tx) * k; S.ty = my - (T.pinch.my - S.ty) * k; S.z = z;
    T.pinch = { dist: d, mx, my };
    layout();
    return;
  }
  if (T.pending && T.pending.id === e.pointerId) { T.pending.pts.push([x, y]); return; }
  if (T.stroke && T.stroke.id === e.pointerId) {
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    if (list.length > 1) { const r = stage.getBoundingClientRect(); for (const c of list) strokePoint(c, c.clientX - r.left, c.clientY - r.top); } else strokePoint(e, x, y);
  } else if (T.touchMode === 'hover') hoverTo(x, y);
  else if (T.touchMode === 'pan' && S.z > 1.02) { S.tx += dx; S.ty += dy; layout(); }
}
function tabUp(e) {
  if (e.pointerType === 'pen') {
    if (T.stroke && T.stroke.id === e.pointerId) strokeEnd();
    return;
  }
  if (!T.touches.delete(e.pointerId)) return;
  if (T.touches.size < 2) clearTimeout(T.radialTimer);
  if (T.touches.size < 2) {
    T.pinch = null;
    if (T.cg) { if (T.cg.mode === 'pan' && conn) { const [nx, ny] = toNorm(T.cg.last ? T.cg.last[0] : T.cg.mx, T.cg.last ? T.cg.last[1] : T.cg.my); conn.send({ t: 'tg', a: 'pan.end', x: nx, y: ny, display: S.display, ...areaMsg() }); } T.cg = null; }
  }
  if (T.touches.size === 0 && T.multi) {                         // a quick two/three-finger tap
    const m = T.multi; T.multi = null;
    if (m.n >= 2 && !m.moved && performance.now() - m.t0 < 320) {
      const preset = activeProfile();
      if (m.n === 2) { combo('ctrl+z'); showHint('Undo', 700); } else { combo(preset.redo); showHint('Redo', 700); }
      buzz(15);
      return;
    }
  }
  if (T.pending && T.pending.id === e.pointerId) {                // a quick tap: a dot / a click
    const pd = T.pending;
    clearTimeout(pd.timer); T.pending = null;
    strokeStart(pd.e, pd.x, pd.y);
    for (const [px, py] of pd.pts.slice(1)) strokePoint(pd.e, px, py);
  }
  if (T.stroke && T.stroke.id === e.pointerId) strokeEnd();
}
// Two fingers on the PC's canvas: dragging pans it (Space + drag, the Hand tool), spreading zooms
// at the fingers (Alt + wheel in Illustrator and Photoshop). Which of the two is decided once per gesture.
function canvasMove() {
  const g = T.cg;
  const [a, b] = [...T.touches.values()];
  const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  if (!g.mode) {
    if (Math.abs(d / g.dist - 1) > 0.14) g.mode = 'zoom';
    else if (Math.hypot(mx - g.mx, my - g.my) > 16) {
      g.mode = 'pan';
      const [nx, ny] = toNorm(g.mx, g.my);
      conn && conn.send({ t: 'tg', a: 'pan.start', x: nx, y: ny, display: S.display, ...areaMsg() });
    } else return;
    if (T.multi) T.multi.moved = true;
  }
  g.last = [mx, my];
  if (g.mode === 'pan') {
    if (!g.raf) g.raf = requestAnimationFrame(() => { g.raf = 0; if (T.cg !== g || !g.last) return; const [nx, ny] = toNorm(g.last[0], g.last[1]); conn && conn.send({ t: 'tg', a: 'pan.move', x: nx, y: ny, display: S.display, ...areaMsg() }); });
  } else {
    let steps = 0;
    while (d / g.ref > 1.16) { steps++; g.ref *= 1.16; }
    while (d / g.ref < 1 / 1.16) { steps--; g.ref /= 1.16; }
    if (steps) {
      const [nx, ny] = toNorm(mx, my);
      const preset = activeProfile();
      conn && conn.send({ t: 'tg', a: 'zoom', x: nx, y: ny, steps, mod: preset.zoomMod, display: S.display, ...areaMsg() });
    }
  }
}
stage.addEventListener('pointerleave', (e) => { if (T.on && e.pointerType === 'pen' && !T.stroke && T.hovering) { T.hovering = false; penSend('out', []); } });
window.addEventListener('resize', () => { if (T.on) inkResize(); });
$('rail').addEventListener('pointerdown', (e) => { if (document.activeElement === kb && !e.target.closest('button:last-of-type')) e.preventDefault(); });

/* ── keyboard ── */

const SENT = '    ';              // filler so Backspace always has something to delete
let kbPrev = SENT, composing = false;
function kbReset() { kb.value = SENT; kbPrev = SENT; try { kb.setSelectionRange(SENT.length, SENT.length); } catch (_) {} }
function syncMods() { for (const b of $$('.k.mod')) b.classList.toggle('on', S.mods.has(b.dataset.mod)); }
function sendKey(k, extraMods) {
  if (!conn) return;
  const mods = [...new Set([...(extraMods || []), ...S.mods])];
  conn.send({ t: 'key', k, mods });
  if (k === 'backspace' && !mods.length) echoBackspace(); else echoKey(k, mods);
  if (S.mods.size) { S.mods.clear(); syncMods(); }
}
function sendText(s) {
  if (!conn || !s) return;
  if (S.mods.size && [...s].length === 1) { sendKey(s === '\n' ? 'enter' : s); return; }
  conn.send({ t: 'text', s });
  echoType(s);
}
kb.addEventListener('compositionstart', () => { composing = true; });
kb.addEventListener('compositionend', () => { composing = false; setTimeout(() => { if (!composing) kbReset(); }, 0); });
kb.addEventListener('input', () => {
  const a = [...kbPrev], b = [...kb.value];
  let p = 0;
  while (p < a.length && p < b.length && a[p] === b[p]) p++;
  for (let i = a.length - p; i > 0; i--) sendKey('backspace');
  sendText(b.slice(p).join(''));
  kbPrev = kb.value;
  if (!composing || kb.value.length > 200 || kb.value.length < 2) kbReset();
});
const HW_KEYS = { Enter: 'enter', Backspace: 'backspace', Tab: 'tab', Escape: 'escape', Delete: 'delete', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Home: 'home', End: 'end', PageUp: 'pageup', PageDown: 'pagedown' };
kb.addEventListener('keydown', (e) => {
  if (e.isComposing || e.keyCode === 229) return;
  const mods = [];
  if (e.ctrlKey) mods.push('ctrl'); if (e.altKey) mods.push('alt'); if (e.metaKey) mods.push('win');
  if (/^F\d{1,2}$/.test(e.key)) { e.preventDefault(); sendKey(e.key.toLowerCase(), mods); return; }
  if (HW_KEYS[e.key] && ((e.key !== 'Backspace' && e.key !== 'Enter') || mods.length)) { e.preventDefault(); if (e.shiftKey) mods.push('shift'); sendKey(HW_KEYS[e.key], mods); return; }
  if (mods.length && e.key.length === 1) { e.preventDefault(); if (e.shiftKey) mods.push('shift'); sendKey(e.key.toLowerCase(), mods); }
});
kb.addEventListener('blur', () => $('kbBtn').classList.remove('on'));
kb.addEventListener('focus', () => { $('kbBtn').classList.add('on'); kbReset(); });
$('kbBtn').onclick = () => { if (document.activeElement === kb) kb.blur(); else kb.focus(); };
$('keysBtn').onclick = () => { const p = $('keysPanel'); p.hidden = !p.hidden; $('keysBtn').classList.toggle('on', !p.hidden); layout(); };
$('keysPanel').addEventListener('pointerdown', (e) => e.preventDefault());            // keep the keyboard open
$('scrBar').addEventListener('pointerdown', (e) => { if (!e.target.closest('#kbBtn') && document.activeElement === kb) e.preventDefault(); });
$('keysPanel').addEventListener('click', (e) => {
  const b = e.target.closest('.k');
  if (!b) return;
  buzz(6);
  if (b.dataset.mod) { S.mods.has(b.dataset.mod) ? S.mods.delete(b.dataset.mod) : S.mods.add(b.dataset.mod); syncMods(); }
  else if (b.dataset.k) sendKey(b.dataset.k);
  else if (b.dataset.combo) { const parts = b.dataset.combo.split('+'); sendKey(parts.pop(), parts); }
});
$('scrBar').addEventListener('click', (e) => {
  const b = e.target.closest('[data-nav]');
  if (b && conn) { conn.send({ t: 'key', k: b.dataset.nav }); echoKey(b.dataset.nav); buzz(8); }
});
$('monBtn').onclick = () => chooseMonitor();
$('modeBtn').onclick = () => setMode(S.mode === 'touch' ? 'pad' : 'touch', true);
$('rclickBtn').onclick = () => { click('r'); echoKey('Right click'); buzz(18); };
$('moreBtn').onclick = async () => {
  const q = store.get('quality', 'auto');
  const opts = isAndroid()
    ? [{ label: 'Notifications', value: 'k:notifications', icon: 'bell' }, { label: 'Quick settings', value: 'k:quicksettings', icon: 'gear' }, { label: 'Lock screen', value: 'k:lock', icon: 'lock' }, { label: 'Wake screen', value: 'k:wake', icon: 'wake' }]
    : [{ label: 'Fit to screen', value: 'fit', icon: 'collapse' }, { label: 'Double click', value: 'dbl', icon: 'cursor' }];
  opts.unshift({ label: 'Full screen', value: 'full', icon: 'expand' }, { label: 'Screenshot', value: 'shot', icon: 'camera' });
  if (caps.includes('refresh')) opts.unshift({ label: 'Refresh', value: 'refresh', icon: 'restart' });
  if (isAndroid()) opts.splice(2, 0, { label: 'Send text…', value: 'sendtext', icon: 'type' });
  opts.push({ label: localView ? 'View only: on (tap to control again)' : 'View only (touches are not sent)', value: 'viewonly', icon: 'eye', selected: localView });
  opts.push({ label: 'Customize toolbar', value: 'tools', icon: 'sliders' });
  opts.push({ label: 'Quality: Automatic', value: 'auto', icon: 'bolt', selected: q === 'auto' }, { label: 'Quality: Data saver', value: 'low', icon: 'bolt', selected: q === 'low' }, { label: 'Quality: Balanced', value: 'mid', icon: 'bolt', selected: q === 'mid' }, { label: 'Quality: Sharp', value: 'high', icon: 'bolt', selected: q === 'high' });
  const v = await sheet({ title: 'More', options: opts });
  if (!v) return;
  if (v.startsWith('k:')) { conn && conn.send({ t: 'key', k: v.slice(2) }); echoKey(v.slice(2)); }
  else if (v === 'fit') { S.z = 1; layout(); }
  else if (v === 'dbl') click('l', 2);
  else if (v === 'full') setImmersive(true);
  else if (v === 'shot') shotMenu();
  else if (v === 'refresh') refreshFront();
  else if (v === 'tools') customizeToolbar();
  else if (v === 'viewonly') {
    if (remoteView) { toast('The PC allows this phone to watch only'); return; }
    localView = !localView; applyViewOnly(); showHint(localView ? 'View only — your touches are not sent' : 'You can control again', 2200);
  }
  else if (v === 'sendtext') {
    const text = await sheet({ title: 'Send text', text: 'It is typed into the field that is selected on the other phone.', input: '', ok: 'Send' });
    if (text) sendText(text);
  } else { store.set('quality', v); $('setQuality').value = v; autoLevel = autoStart(); requestStream(); }
};

/* ═══════════════════════════ 3.2: panels, saving, sound, screenshots, recording ═══════════════════════════ */

const HostP = () => plugin('Host');

/* A tall bottom panel for lists (apps, profiles, photos, toolbar). build(body, api) fills it. */
function panel({ title, search = false, ok = null, build }) {
  return new Promise((resolve) => {
    const body = $('pBody');
    body.textContent = '';
    $('pTitle').textContent = title;
    $('pSearchWrap').hidden = !search;
    $('pSearch').value = '';
    $('pFoot').hidden = !ok;
    if (ok) $('pOk').textContent = ok;
    let result = null;
    const api = {
      body,
      done(v) { result = v; close(); },
      setOk(label, enabled = true) { $('pOk').textContent = label; $('pOk').disabled = !enabled; },
      onSearch: null, onOk: null,
    };
    const close = () => { $('panel').hidden = true; $('pSearch').oninput = null; resolve(result); };
    $('pClose').onclick = () => { result = null; close(); };
    $('panel').onclick = (e) => { if (e.target === $('panel')) { result = null; close(); } };
    $('pOk').onclick = () => { if (api.onOk) api.onOk(); };
    $('pSearch').oninput = () => api.onSearch && api.onSearch($('pSearch').value.trim().toLowerCase());
    $('pOk').disabled = false;
    $('panel').hidden = false;
    build(body, api);
  });
}
const picHtml = (src, letter, round) => `<span class="pic${round ? ' round' : ''}">${src ? `<img src="${src}" alt="">` : (letter || '•').slice(0, 1).toUpperCase()}</span>`;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ── where things are saved on this phone ── */

async function pickFolder(start) {
  const H = HostP();
  if (!H) return { browser: true, name: 'Downloads' };
  try { return await H.pickFolder({ start: start || '' }); } catch (_) { return null; }
}
// The saved folder for screenshots and recordings; asks once.
async function saveFolder() {
  const H = HostP();
  if (!H) return { browser: true, name: 'Downloads' };
  const f = store.get('saveFolder', null);
  if (f) {
    try { if ((await H.folderOk({ uri: f.uri })).ok) return f; } catch (_) {}
  }
  toast('Choose where screenshots and recordings are saved', 3000);
  const n = await pickFolder(f && f.uri);
  if (n) { store.set('saveFolder', n); showFolderSetting(); }
  return n;
}
function showFolderSetting() {
  const f = store.get('saveFolder', null);
  $('setFolderName').textContent = f ? f.name : 'Not chosen yet — asked the first time';
}
$('setFolder').onclick = async () => {
  const f = await pickFolder((store.get('saveFolder', null) || {}).uri);
  if (f && !f.browser) { store.set('saveFolder', f); showFolderSetting(); toast('Saving to ' + f.name); }
};
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', mp4: 'video/mp4', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', pdf: 'application/pdf', txt: 'text/plain', mp3: 'audio/mpeg', wav: 'audio/wav', zip: 'application/zip' };
const mimeOf = (name) => MIME[(name.split('.').pop() || '').toLowerCase()] || 'application/octet-stream';

/* Receives data sent in chunks (a screenshot, a file, a recording) and saves it into a folder
   (path may contain sub-folders). onBytes(n) reports progress. Returns {name, uri}. */
/* Receiving data that arrives in pieces (dl.chunk). The listener is attached BEFORE the
   request goes out and keeps every piece in order, so nothing is lost while the phone is
   still busy creating the file. */
async function openStream(c, req, timeout = 60000) {
  const queue = [];
  let wake = null, failed = null, head = null;
  const poke = () => { if (wake) { const w = wake; wake = null; w(); } };
  c.on('dl.chunk', (m, payload) => {
    if (head && m.dl !== head.dl) return;
    queue.push([m, payload.slice()]);
    poke();
  });
  const prevClose = c.onclose;
  c.onclose = () => { failed = new Error('disconnected'); poke(); prevClose && prevClose(); };
  const finish = () => { c.on('dl.chunk', null); if (c.onclose !== prevClose && !failed) c.onclose = prevClose; };
  try { head = await c.request(req, null, timeout); } catch (e) { finish(); throw e; }
  for (let i = queue.length - 1; i >= 0; i--) if (queue[i][0].dl !== head.dl) queue.splice(i, 1);
  return {
    head,
    // the next piece: { last, data } — waits for it if needed
    async next() {
      for (;;) {
        if (failed) throw failed;
        if (queue.length) {
          const [m, data] = queue.shift();
          if (m.dl !== head.dl) continue;
          if (m.err) throw new Error(m.err);
          return { last: !!m.last, data };
        }
        await new Promise((r) => { wake = r; setTimeout(r, 65000); });
        if (!queue.length && !failed) throw new Error('timeout');
      }
    },
    ack() { c.send({ t: 'dl.ack', dl: head.dl }); },
    cancel() { c.send({ t: 'dl.ack', dl: head.dl, cancel: true }); },
    close: finish,
  };
}

async function receiveTo(req, { folder, path, onBytes, timeout = 60000 } = {}) {
  const c = conn;
  if (!c) throw new Error('disconnected');
  const st = await openStream(c, req, timeout);
  const name = path || st.head.name;
  const H = HostP();
  let fid = null, ok = false, written = 0, uri = '';
  const parts = [];
  try {
    if (H && folder && !folder.browser) fid = (await H.fileOpen({ uri: folder.uri, path: name, mime: mimeOf(name) })).id;
    for (;;) {
      if (xferCancelled) { st.cancel(); throw new Error('cancelled'); }
      const { last, data } = await st.next();
      if (fid) await H.fileWrite({ id: fid, data: b64(data) }); else parts.push(data);
      written += data.byteLength;
      onBytes && onBytes(data.byteLength, st.head.size);
      if (last) break;
      st.ack();
    }
    if (written !== st.head.size) throw new Error('incomplete');
    ok = true;
  } finally {
    st.close();
    if (fid) uri = ((await H.fileClose({ id: fid, keep: ok }).catch(() => ({}))) || {}).uri;
  }
  if (!fid) {
    const blob = new Blob(parts, { type: mimeOf(name) });
    if (folder === 'memory') return { blob, name };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name.split('/').pop(); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
  }
  return { name, size: written, uri };
}
async function receiveBytes(req, timeout = 60000) {
  const st = await openStream(conn, req, timeout);
  const parts = [];
  try {
    for (;;) {
      const { last, data } = await st.next();
      parts.push(data);
      if (last) break;
      st.ack();
    }
  } finally { st.close(); }
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

/* ── sound on this phone ── */

const SND = { mode: 'pc', ctx: null, next: 0 };
const ASTEP = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
const AINDEX = [-1, -1, -1, -1, 2, 4, 6, 8, -1, -1, -1, -1, 2, 4, 6, 8];
function adpcmDecode(u8, n) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const out = [new Float32Array(n), new Float32Array(n)];
  const pred = [dv.getInt16(0, true), dv.getInt16(4, true)], idx = [u8[2], u8[6]];
  for (let f = 0; f < n && 8 + f < u8.length; f++) {
    const byte = u8[8 + f];
    for (let c = 0; c < 2; c++) {
      const nib = c ? byte >> 4 : byte & 15, step = ASTEP[idx[c]];
      let delta = step >> 3;
      if (nib & 4) delta += step;
      if (nib & 2) delta += step >> 1;
      if (nib & 1) delta += step >> 2;
      pred[c] = Math.max(-32768, Math.min(32767, pred[c] + (nib & 8 ? -delta : delta)));
      idx[c] = Math.max(0, Math.min(88, idx[c] + AINDEX[nib]));
      out[c][f] = pred[c] / 32768;
    }
  }
  return out;
}
function playAudio(meta, payload) {
  const ctx = SND.ctx;
  if (!ctx || !meta.n) return;
  const [l, r] = adpcmDecode(payload, meta.n);
  const buf = ctx.createBuffer(2, meta.n, meta.sr);
  buf.copyToChannel(l, 0); buf.copyToChannel(r, 1);
  const src = ctx.createBufferSource();
  src.buffer = buf; src.connect(ctx.destination);
  const now = ctx.currentTime;
  let t = Math.max(now + 0.09, SND.next);
  if (t - now > 0.6) t = now + 0.09;                // fell behind: drop the delay instead of growing it
  src.start(t);
  SND.next = t + meta.n / meta.sr;
}
function soundReset() {
  if (SND.ctx) SND.ctx.close().catch(() => {});
  SND.ctx = null; SND.mode = 'pc'; SND.next = 0;
  showSoundButton();
}
function showSoundButton() {
  const b = $('soundBtn');
  b.classList.toggle('on', SND.mode === 'phone');
  b.lastElementChild.textContent = SND.mode === 'phone' ? 'On phone' : 'Sound';
}
const otherName = () => (isAndroid() ? 'that phone' : 'the PC');
async function soundMenu() {
  const v = await sheet({ title: 'Sound', text: SND.mode === 'phone' ? `Playing here; ${otherName()} is muted.` : '', options: [
    { label: isAndroid() ? 'Sound on that phone' : 'Sound on PC', value: 'pc', icon: isAndroid() ? 'phone' : 'pc', selected: SND.mode === 'pc' },
    { label: 'Sound on this phone', value: 'phone', icon: 'speaker', selected: SND.mode === 'phone' }] });
  if (!v || v === SND.mode || !conn) return;
  if (v === 'phone') {
    if (!caps.includes('audio')) {
      toast(isAndroid() ? 'Turn on "Allow sound" on that phone first (Make this phone controllable)' : 'This PC cannot share its sound', 4500);
      return;
    }
    try {
      SND.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      await SND.ctx.resume();
      conn.on('aud', playAudio);
      await rq({ t: 'aud', on: true });
      SND.mode = 'phone';
      toast(`Sound is playing on this phone — ${otherName()} is muted`);
    } catch (e) {
      soundReset(); conn && conn.on('aud', null);
      toast(/device/.test(e.message) ? 'No speakers found on the PC' : 'Could not bring the sound here', 3500);
    }
  } else {
    try { await rq({ t: 'aud', on: false }); } catch (_) {}
    conn && conn.on('aud', null);
    soundReset();
    toast(`Sound is back on ${otherName()}`);
  }
  showSoundButton();
}
$('soundBtn').onclick = soundMenu;

/* ── rotate this phone's screen ── */

S.rot = null;
function setRotation(mode) {
  S.rot = mode;
  $('rotateBtn').classList.toggle('on', !!mode);
  const H = HostP();
  if (H) H.orientation({ mode: mode || 'auto' }).catch(() => {});
  else if (screen.orientation && screen.orientation.lock) {
    if (mode) screen.orientation.lock(mode).catch(() => toast('Rotation works in the installed app')); else screen.orientation.unlock();
  }
  setTimeout(fitViewport, 350);
}
$('rotateBtn').onclick = () => setRotation(S.rot ? null : (innerWidth > innerHeight ? 'portrait' : 'landscape'));

/* ── choosing an area on the picture ── */

function pickArea() {
  return new Promise((resolve) => {
    if (!S.fw) { resolve(null); return; }
    S.z = 1; layout();
    const k = S.fit * S.z, pic = { x: S.tx, y: S.ty, w: S.fw * k, h: S.fh * k };
    const box = { x: pic.x + pic.w * 0.15, y: pic.y + pic.h * 0.15, w: pic.w * 0.7, h: pic.h * 0.7 };
    const el = $('areaBox'), wrap = $('areaSel');
    const realW = isAndroid() ? (info && info.displays && info.displays[0] ? info.displays[0].w : S.fw) : (S.sw || S.fw);
    const draw = () => {
      el.style.left = box.x + 'px'; el.style.top = box.y + 'px'; el.style.width = box.w + 'px'; el.style.height = box.h + 'px';
      const scale = realW / pic.w;
      $('areaSize').textContent = `${Math.round(box.w * scale)} × ${Math.round(box.h * scale)}`;
    };
    const clampBox = () => {
      box.w = Math.max(24, Math.min(box.w, pic.w)); box.h = Math.max(24, Math.min(box.h, pic.h));
      box.x = Math.max(pic.x, Math.min(box.x, pic.x + pic.w - box.w)); box.y = Math.max(pic.y, Math.min(box.y, pic.y + pic.h - box.h));
    };
    let drag = null;
    const pt = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    wrap.onpointerdown = (e) => {
      if (e.target.closest('.area-bar')) { e.stopPropagation(); return; }   // let its buttons get their click
      e.stopPropagation(); e.preventDefault();
      wrap.setPointerCapture(e.pointerId);
      const [x, y] = pt(e), h = e.target.dataset && e.target.dataset.h;
      if (h) drag = { mode: h, x, y, b: { ...box } };
      else if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) drag = { mode: 'move', x, y, b: { ...box } };
      else { drag = { mode: 'new', x, y }; box.x = x; box.y = y; box.w = box.h = 1; }
    };
    wrap.onpointermove = (e) => {
      if (!drag) return;
      e.stopPropagation();
      const [x, y] = pt(e), dx = x - drag.x, dy = y - drag.y, b = drag.b;
      if (drag.mode === 'move') { box.x = b.x + dx; box.y = b.y + dy; }
      else if (drag.mode === 'new') { box.x = Math.min(x, drag.x); box.y = Math.min(y, drag.y); box.w = Math.abs(dx); box.h = Math.abs(dy); }
      else {
        if (drag.mode.includes('w')) { box.x = Math.min(b.x + dx, b.x + b.w - 24); box.w = b.w - (box.x - b.x); }
        if (drag.mode.includes('e')) box.w = b.w + dx;
        if (drag.mode.includes('n')) { box.y = Math.min(b.y + dy, b.y + b.h - 24); box.h = b.h - (box.y - b.y); }
        if (drag.mode.includes('s')) box.h = b.h + dy;
      }
      clampBox(); draw();
    };
    wrap.onpointerup = wrap.onpointercancel = (e) => { e.stopPropagation(); drag = null; };
    const finish = (v) => { wrap.hidden = true; wrap.onpointerdown = wrap.onpointermove = wrap.onpointerup = null; resolve(v); };
    $('areaCancel').onclick = () => finish(null);
    $('areaOk').onclick = () => finish([(box.x - pic.x) / pic.w, (box.y - pic.y) / pic.h, box.w / pic.w, box.h / pic.h].map((v) => +v.toFixed(5)));
    wrap.hidden = false;
    draw();
  });
}

/* ── screenshots ── */

const monitors = () => (!isAndroid() && info && info.displays ? info.displays.length : 1);
async function shotMenu() {
  if (!caps.includes('shot')) { saveScreenshot(); return; }
  const opts = [{ label: 'Full screen', value: 'full', icon: 'expand' }];
  if (monitors() > 1) opts.push({ label: `All monitors (${monitors()} in one picture)`, value: 'all', icon: 'monitors' });
  opts.push({ label: 'Select area', value: 'area', icon: 'crop' });
  if (caps.includes('snip')) opts.push({ label: "Select area with the PC's mouse", value: 'snip', icon: 'cursor' });
  const v = await sheet({ title: 'Screenshot', options: opts });
  if (!v) return;
  let req;
  if (v === 'full') req = { t: 'shot', display: S.display };
  else if (v === 'all') req = { t: 'shot', all: true };
  else if (v === 'area') { const rect = await pickArea(); if (!rect) return; req = { t: 'shot', display: S.display, rect }; }
  else { req = { t: 'snip' }; showHint('Drag over the area you want on the PC — using the pointer', 6000); }
  const folder = await saveFolder();
  if (!folder) return;
  try {
    let r;
    if (store.get('editShots', true)) {
      const bytes = await receiveBytes(req, v === 'snip' ? 75000 : 30000);
      const name = `Screenshot ${new Date().toISOString().slice(0, 19).replace('T', ' ').replace(/:/g, '-')}.png`;
      const edited = await editShot(bytes);
      if (!edited) { toast('Screenshot discarded'); return; }
      r = await saveBytesTo(folder, name, edited === 'original' ? bytes : edited);
    } else r = await receiveTo(req, { folder, timeout: v === 'snip' ? 75000 : 30000 });
    buzz(20);
    snack(`Screenshot saved${folder.browser ? '' : ' to ' + folder.name}`, r);
    echoKey('Screenshot');
    return r;
  } catch (e) { toast(e.message === 'no area was selected' ? 'No area was selected' : 'Could not take the screenshot'); }
}
$('shotBtn').onclick = shotMenu;

/* ── recording ── */

const REC = { on: false, t0: 0, timer: 0, starting: false };
function recShow(state, note = '') {
  const pill = $('recPill');
  pill.hidden = !state;
  pill.classList.toggle('fetching', state === 'fetching' || state === 'starting');
  $('recNote').textContent = note;
  $('recStop').textContent = state === 'recording' ? 'Stop' : 'Cancel';
  $('recBtn').classList.toggle('live', state === 'recording');
  $('recBtn').lastElementChild.textContent = state === 'recording' ? 'Stop' : 'Record';
}
function recTick() {
  const s = Math.floor((Date.now() - REC.t0) / 1000);
  $('recTime').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
async function recMenu() {
  if (REC.on) { recStop(); return; }
  if (REC.starting) return;
  const opts = [{ label: 'Full screen', value: 'full', icon: 'expand' }];
  if (monitors() > 1) opts.push({ label: `All monitors (${monitors()} in one video)`, value: 'all', icon: 'monitors' });
  opts.push({ label: 'Select area', value: 'area', icon: 'crop' });
  const v = await sheet({ title: 'Record the screen', text: isAndroid() ? '' : "The PC's sound is recorded too.", options: opts });
  if (!v || !conn) return;
  let req = { t: 'rec.start', display: S.display };
  if (v === 'all') req = { t: 'rec.start', all: true };
  if (v === 'area') { const rect = await pickArea(); if (!rect) return; req.rect = rect; }
  if (!(await saveFolder())) return;
  REC.starting = true;
  $('recTime').textContent = '…';
  recShow('starting', 'Starting…');
  const c = conn;
  c.on('rec', (m) => {
    if (m.state === 'fetching') { $('recTime').textContent = `${m.pct || 0}%`; $('recNote').textContent = 'Getting the recorder (first time only)'; }
    if (m.state === 'recording') {
      REC.on = true; REC.starting = false; REC.t0 = Date.now();
      clearInterval(REC.timer); REC.timer = setInterval(recTick, 500); recTick();
      recShow('recording', m.sound ? 'with sound' : '');
      buzz(30);
    }
  });
  try { await c.request(req, null, 15 * 60000); }
  catch (e) {
    REC.starting = false; recShow(null); c.on('rec', null);
    toast(String(e.message).replace(/^could not get the recorder: /, 'Could not get the recorder: ').slice(0, 120) || 'Recording did not start', 5000);
  }
}
async function recStop() {
  if (!REC.on) {                                    // still starting: nothing to keep
    if (REC.starting && conn) conn.request({ t: 'rec.stop' }, null, 30000).catch(() => {});
    REC.starting = false; recShow(null); return;
  }
  REC.on = false; clearInterval(REC.timer); recShow(null);
  const c = conn;
  if (!c) return;
  c.on('rec', null);
  toast('Finishing the recording…', 2500);
  try {
    const res = await c.request({ t: 'rec.stop' }, null, 90000);
    const folder = await saveFolder();
    if (!folder) return;
    xferBusy = true; xferCancelled = false;
    let got = 0;
    const saved = await receiveTo({ t: 'dl', path: res.path, temp: true }, { folder, path: res.name, timeout: 30000, onBytes: (n, total) => { got += n; xferShow(res.name, got, total); } });
    snack(`Recording saved${folder.browser ? '' : ' to ' + folder.name}`, saved);
  } catch (e) {
    toast(e.message === 'cancelled' ? 'Cancelled' : 'The recording could not be saved', 3500);
  } finally { xferBusy = false; $('xfer').hidden = true; }
}
function recReset() {
  if (REC.on || REC.starting) toast('Recording stopped — the connection was lost', 3500);
  REC.on = REC.starting = false; clearInterval(REC.timer); recShow(null);
}
$('recBtn').onclick = recMenu;
$('recStop').onclick = recStop;

/* ── save what is selected on the PC (or recent files of a phone) to this phone ── */

async function saveSelection() {
  if (!conn || xferBusy) { if (xferBusy) toast('Another transfer is running'); return; }
  let items = [], label = '';
  if (caps.includes('select')) {
    let res;
    try { res = await rq({ t: 'sel.list' }, null, 30000); } catch (e) {
      toast(/front|nothing selected/.test(e.message) ? 'First select files or folders in File Explorer on the PC' : 'Could not read the selection', 4000);
      return;
    }
    items = res.items;
    const names = res.names.length === 1 ? res.names[0] : `${res.names.length} items`;
    if (!(await sheet({ title: `Save ${names}`, text: `${items.length} ${items.length === 1 ? 'file' : 'files'}${res.folders ? ' (folders keep their inside)' : ''} · ${fmtSize(res.total)}`, ok: 'Choose folder' }))) return;
    label = names;
  } else if (caps.includes('recent')) {
    items = await pickRecent();
    if (!items || !items.length) return;
    items = items.map((f) => ({ path: f.path, rel: f.name, size: f.size }));
    label = `${items.length} ${items.length === 1 ? 'file' : 'files'}`;
  } else return;
  const folder = await pickFolder(store.get('lastQuickFolder', '') || (store.get('saveFolder', null) || {}).uri);
  if (!folder) return;
  if (!folder.browser) store.set('lastQuickFolder', folder.uri);
  const total = items.reduce((n, f) => n + f.size, 0);
  let got = 0, done = 0, last = null;
  xferBusy = true; xferCancelled = false;
  try {
    for (const f of items) {
      if (xferCancelled || !conn) break;
      last = await receiveTo({ t: 'dl', path: f.path }, { folder, path: f.rel, timeout: 30000, onBytes: (n) => { got += n; xferShow(`${done + 1} of ${items.length} · ${f.rel.split('/').pop()}`, got, total); } });
      done++;
    }
    if (xferCancelled) toast(`Stopped — ${done} saved`, 3500);
    else snack(`Saved ${label}${folder.browser ? '' : ' to ' + folder.name}`, items.length === 1 ? last : null);
  } catch (e) {
    toast(e.message === 'cancelled' ? `Stopped — ${done} saved` : `Saved ${done} of ${items.length} — the rest failed`, 4000);
  } finally { xferBusy = false; $('xfer').hidden = true; }
}
$('saveBtn').onclick = saveSelection;

async function pickRecent() {
  let res;
  try { res = await rq({ t: 'recent' }, null, 30000); } catch (e) {
    toast(e.message === 'no file access' ? 'Turn on "Allow file access" on that phone first' : 'Could not list the files', 4000);
    return null;
  }
  const chosen = new Set();
  return panel({ title: 'Recent on that phone', ok: 'Save', build: (body, api) => {
    const grid = document.createElement('div');
    grid.className = 'mgrid';
    body.append(grid);
    api.setOk('Choose files', false);
    res.items.forEach((f, i) => {
      const cell = document.createElement('button');
      cell.type = 'button'; cell.className = 'mcell';
      cell.innerHTML = (f.thumb ? `<img src="${f.thumb}" alt="">` : icon(f.kind === 'audio' ? 'speaker' : 'file')) + `<em></em><span class="tick">${icon('check')}</span>`;
      cell.querySelector('em').textContent = f.name;
      cell.onclick = () => {
        if (chosen.has(i)) chosen.delete(i); else chosen.add(i);
        cell.classList.toggle('sel', chosen.has(i));
        api.setOk(chosen.size ? `Save ${chosen.size}` : 'Choose files', chosen.size > 0);
      };
      grid.append(cell);
    });
    if (!res.items.length) body.innerHTML = '<div class="empty">No recent files</div>';
    api.onOk = () => api.done([...chosen].map((i) => res.items[i]));
  } });
}

/* ── refresh what is in front ── */

async function refreshFront() {
  if (!conn) return;
  try { await rq({ t: 'refresh' }); echoKey('Refresh'); buzz(10); } catch (e) { toast(e.message || 'Could not refresh'); }
}
$('refreshBtn').onclick = refreshFront;
$('clipBtn').onclick = () => go('clip');

/* ── the toolbar under the screen: which buttons, in which order ── */

const TOOLS = {
  kb: { label: 'Keyboard' }, keys: { label: 'Special keys', pc: true }, mode: { label: 'Touch / trackpad', pc: true }, rclick: { label: 'Right click', pc: true },
  back: { label: 'Back', phone: true }, home: { label: 'Home', phone: true }, recents: { label: 'Recent apps', phone: true },
  sound: { label: 'Sound', cap: 'audio' }, shot: { label: 'Screenshot' }, rec: { label: 'Record', cap: 'record' },
  save: { label: 'Save to phone', cap: ['select', 'recent'] }, addqa: { label: 'Add to quick actions', cap: 'qa' }, rotate: { label: 'Rotate' },
  mon: { label: 'Monitor', pc: true, multi: true }, voice: { label: 'Voice typing', native: true }, micpc: { label: 'Mic to PC', cap: 'mic', native: true }, clip: { label: 'Clipboard', cap: ['cliphist', 'clipset', 'clipboard'] }, refresh: { label: 'Refresh', cap: 'refresh' },
};
const TOOL_ICON = { kb: 'kb', keys: 'keys', mode: 'touch', rclick: 'rclick', back: 'nav-back', home: 'nav-home', recents: 'nav-recents', sound: 'speaker', shot: 'camera', rec: 'record', save: 'download', addqa: 'bolt', rotate: 'rotate', mon: 'monitors', voice: 'mic', micpc: 'micpc', clip: 'clip', refresh: 'restart' };
const TOOL_DEFAULT = {
  pc: { order: ['kb', 'keys', 'mode', 'rclick', 'voice', 'sound', 'shot', 'rec', 'save', 'addqa', 'rotate', 'mon', 'micpc', 'clip', 'refresh'], off: ['clip', 'refresh', 'micpc'] },
  android: { order: ['back', 'home', 'recents', 'kb', 'voice', 'sound', 'shot', 'rec', 'save', 'addqa', 'rotate', 'clip', 'refresh'], off: ['clip', 'refresh'] },
};
function toolAvailable(id) {
  const t = TOOLS[id], android = isAndroid();
  if (!t || (t.pc && android) || (t.phone && !android) || (t.native && !HostP())) return false;
  if (t.multi && monitors() < 2) return false;
  if (t.cap) return [].concat(t.cap).some((c) => caps.includes(c));
  return true;
}
function toolPrefs() {
  const kind = isAndroid() ? 'android' : 'pc';
  const saved = store.get('tools.' + kind, null), def = TOOL_DEFAULT[kind];
  const order = saved ? saved.order.filter((id) => def.order.includes(id)) : [...def.order];
  for (const id of def.order) if (!order.includes(id)) order.push(id);
  const off = saved ? [...saved.off] : [...def.off];
  if (saved && !(saved.order || []).includes('micpc') && !off.includes('micpc')) off.push('micpc');   // new buttons start switched off where it makes sense
  return { kind, order, off };
}
function applyToolbar() {
  const p = toolPrefs(), row = $('toolsRow');
  for (const b of row.querySelectorAll('[data-tool]')) b.hidden = true;
  row.scrollLeft = 0;
  for (const id of p.order) {
    const b = row.querySelector(`[data-tool="${id}"]`);
    if (!b) continue;
    row.append(b);
    b.hidden = !toolAvailable(id) || p.off.includes(id);
  }
}
async function customizeToolbar() {
  await panel({ title: 'Customize toolbar', build: (body) => {
    const render = () => {
      const p = toolPrefs();
      const ids = p.order.filter(toolAvailable);
      body.textContent = '';
      const note = document.createElement('p');
      note.className = 'fine tight'; note.style.margin = '0 12px 10px'; note.style.textAlign = 'left';
      note.textContent = 'Hold ≡ and drag a button to where you want it. Switch buttons on or off on the right.';
      body.append(note);
      const list = document.createElement('div');
      list.className = 'drag-list';
      body.append(list);
      ids.forEach((id) => {
        const row = document.createElement('div');
        row.className = 'prow drow' + (p.off.includes(id) ? ' off' : '');
        row.dataset.id = id;
        row.innerHTML = `<span class="grip" aria-label="Drag to move">${icon('grip')}</span><span class="pic">${icon(TOOL_ICON[id])}</span><span><b>${esc(TOOLS[id].label)}</b></span><label class="switch"><input type="checkbox"${p.off.includes(id) ? '' : ' checked'}><i></i></label>`;
        row.querySelector('input').onchange = (e) => {
          const off = new Set(toolPrefs().off);
          if (e.target.checked) off.delete(id); else off.add(id);
          store.set('tools.' + p.kind, { order: toolPrefs().order, off: [...off] });
          row.classList.toggle('off', !e.target.checked);
          applyToolbar();
        };
        dragRow(row, list, (order) => {
          const all = toolPrefs();
          const hidden = all.order.filter((x) => !order.includes(x));       // buttons this device does not have keep their place at the end
          store.set('tools.' + p.kind, { order: [...order, ...hidden], off: all.off });
          applyToolbar();
        });
        list.append(row);
      });
      const reset = document.createElement('button');
      reset.type = 'button'; reset.className = 'btn ghost'; reset.textContent = 'Reset to default';
      reset.style.marginTop = '8px';
      reset.onclick = () => { store.del('tools.' + p.kind); applyToolbar(); render(); };
      body.append(reset);
    };
    render();
  } });
}

// Drag a row by its ≡ handle; the others slide out of the way. done(order of data-id) on drop.
function dragRow(row, list, done) {
  const grip = row.querySelector('.grip');
  grip.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    grip.setPointerCapture(e.pointerId);
    const rows = [...list.children];
    const from = rows.indexOf(row);
    const rects = rows.map((r) => r.getBoundingClientRect());
    const h = rects.length > 1 ? rects[1].top - rects[0].top : rects[0].height;
    const scroller = list.closest('.panel-body') || list.parentElement;
    const startY = e.clientY, startScroll = scroller.scrollTop;
    let to = from, lastY = e.clientY, autoRaf = 0;
    row.classList.add('lifted');
    list.classList.add('dragging');
    buzz(15);
    const place = () => {
      const dy = lastY - startY + (scroller.scrollTop - startScroll);
      row.style.transform = `translateY(${dy}px)`;
      const next = Math.max(0, Math.min(rows.length - 1, from + Math.round(dy / h)));
      if (next !== to) { to = next; buzz(6); }
      rows.forEach((r, i) => {
        if (r === row) return;
        let shift = 0;
        if (from < to && i > from && i <= to) shift = -h;
        if (from > to && i >= to && i < from) shift = h;
        r.style.transform = shift ? `translateY(${shift}px)` : '';
      });
    };
    const edge = () => {                            // scroll the list while holding near its top or bottom
      autoRaf = 0;
      const sr = scroller.getBoundingClientRect();
      const v = lastY < sr.top + 56 ? -8 : lastY > sr.bottom - 56 ? 8 : 0;
      if (v) { scroller.scrollTop += v; place(); autoRaf = requestAnimationFrame(edge); }
    };
    const move = (ev) => { lastY = ev.clientY; place(); if (!autoRaf) autoRaf = requestAnimationFrame(edge); };
    const up = () => {
      grip.removeEventListener('pointermove', move);
      grip.removeEventListener('pointerup', up);
      grip.removeEventListener('pointercancel', up);
      cancelAnimationFrame(autoRaf);
      list.classList.remove('dragging');
      row.classList.remove('lifted');
      for (const r of rows) r.style.transform = '';
      if (to !== from) {
        rows.splice(from, 1);
        rows.splice(to, 0, row);
        for (const r of rows) list.append(r);
        done(rows.map((r) => r.dataset.id));
        row.classList.add('dropped');
        setTimeout(() => row.classList.remove('dropped'), 400);
      }
    };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', up);
    grip.addEventListener('pointercancel', up);
  });
}

/* ═══════════════════════════ quick actions ═══════════════════════════ */

const qaKind = (a) => a.kind || (a.type === 'url' ? 'url' : a.type === 'keys' ? 'keys' : 'cmd');
function tileIcon(a) {
  const k = qaKind(a);
  if (k === 'multi') {
    const parts = (a.steps || []).slice(0, 4).map((id) => (cur.actions || []).find((x) => x.id === id)).filter(Boolean);
    return `<span class="tico grid4">${parts.map((p) => (p.icon ? `<img src="${p.icon}" alt="">` : `<span>${esc((p.label || '?').slice(0, 1))}</span>`)).join('')}</span>`;
  }
  if (a.icon) return `<span class="tico"><img src="${a.icon}" alt=""></span>`;
  if (k === 'keys') return icon('keys');
  if (k === 'cmd') return icon('rocket');
  return `<span class="tico">${esc((a.label || '?').trim().slice(0, 1).toUpperCase())}</span>`;
}
function renderActions() {
  const box = $('actionTiles');
  box.textContent = '';
  if (!cur) return;
  let fixed = false;
  for (const a of cur.actions || []) if (!a.id) { a.id = Math.random().toString(36).slice(2, 9); fixed = true; }
  if (fixed) saveDevices();
  (cur.actions || []).forEach((a, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tile';
    b.innerHTML = tileIcon(a) + '<span class="lbl"></span>';
    b.lastElementChild.textContent = a.label;
    let held = false, timer = 0;
    b.onpointerdown = () => { held = false; timer = setTimeout(() => { held = true; buzz(25); actionMenu(i); }, 520); };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(timer);
    b.oncontextmenu = (e) => e.preventDefault();
    b.onclick = () => { if (!held) runAction(a); };
    box.append(b);
  });
  const add = document.createElement('button');
  add.type = 'button'; add.className = 'tile add';
  add.innerHTML = icon('plus') + '<span class="lbl">Add</span>';
  add.onclick = addAction;
  box.append(add);
}
async function runAction(a, quiet) {
  if (!conn) return;
  const k = qaKind(a);
  if (k === 'multi') return runWorkspace(a);
  try {
    if (k === 'keys') {
      const parts = (a.keys || a.value).toLowerCase().split('+').map((x) => x.trim()).filter(Boolean);
      conn.send({ t: 'key', k: parts.pop(), mods: parts });
    } else if (k === 'cmd') await rq({ t: 'run', cmd: 'start "" "' + a.value.replace(/"/g, '') + '"' }, null, 15000);
    else await rq({ t: 'qa.run', kind: k, url: a.url, browser: a.browser, profile: a.profile, app: a.app, path: a.path }, null, 15000);
    if (!quiet) toast(a.label);
    buzz(10);
  } catch (_) { toast('Could not open it'); }
}
const domainOf = (u) => String(u).replace(/^https?:[/][/](www[.])?/i, '').split(/[/?#]/)[0];

async function chooseProfile(current) {
  let profs = [];
  try { profs = (await rq({ t: 'qa.profiles' }, null, 15000)).profiles || []; } catch (_) {}
  if (!profs.length) return { browser: '', profile: '', profileName: 'Default browser' };
  if (profs.length === 1) return { browser: profs[0].browser, profile: profs[0].dir, profileName: profs[0].name };
  return panel({ title: isAndroid() ? 'Open in which browser?' : 'Open in which profile?', build: (body, api) => {
    profs.forEach((p) => {
      const row = document.createElement('button');
      row.type = 'button';
      const sel = current && current.browser === p.browser && current.profile === p.dir;
      row.className = 'prow' + (sel ? ' sel' : '');
      row.innerHTML = picHtml(p.pic, p.name, true) + `<span><b>${esc(p.name)}</b><small>${esc([p.browserName !== p.name ? p.browserName : '', p.account || ''].filter(Boolean).join(' · ') || (p.last ? 'Used last' : ''))}</small></span>`;
      if (!p.pic && isAndroid()) rq({ t: 'qa.icon', app: p.browser }).then((r) => { if (r.icon) row.querySelector('.pic').innerHTML = `<img src="${r.icon}" alt="">`; }).catch(() => {});
      row.onclick = () => api.done({ browser: p.browser, profile: p.dir, profileName: p.name });
      body.append(row);
    });
  } });
}
async function siteIcon(url) {
  if (isAndroid()) return '';
  toast("Getting the site's logo…", 1500);
  try { return (await rq({ t: 'qa.favicon', url }, null, 20000)).icon || ''; } catch (_) { return ''; }
}
const iconMem = new Map();
async function appIconFor(app) {
  const key = (cur ? cur.id : '') + '|' + app;
  if (iconMem.has(key)) return iconMem.get(key);
  let ic = '';
  try { ic = (await rq({ t: 'qa.icon', app }, null, 15000)).icon || ''; } catch (_) {}
  iconMem.set(key, ic);
  return ic;
}
async function chooseApp() {
  let apps;
  try { apps = (await rq({ t: 'qa.apps' }, null, 30000)).apps || []; } catch (_) { toast('Could not list the apps'); return null; }
  return panel({ title: isAndroid() ? 'Apps on that phone' : 'Apps on the PC', search: true, build: (body, api) => {
    const seen = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        seen.unobserve(en.target);
        const app = en.target.dataset.app;
        appIconFor(app).then((ic) => { if (ic) en.target.querySelector('.pic').innerHTML = `<img src="${ic}" alt="">`; });
      }
    }, { root: body });
    const rows = apps.map((a) => {
      const row = document.createElement('button');
      row.type = 'button'; row.className = 'prow'; row.dataset.app = a.app;
      row.innerHTML = picHtml('', a.name) + `<span><b>${esc(a.name)}</b></span>`;
      row.onclick = async () => api.done({ app: a.app, name: a.name, icon: await appIconFor(a.app) });
      body.append(row);
      seen.observe(row);
      return [row, a.name.toLowerCase()];
    });
    if (!apps.length) body.innerHTML = '<div class="empty">No apps found</div>';
    api.onSearch = (q) => rows.forEach(([row, n]) => { row.hidden = !!q && !n.includes(q); });
  } });
}
async function addAction() {
  const type = await sheet({ title: 'New quick action', text: 'One tap here opens it there. Hold a tile to edit, move or remove it.', options: [
    { label: 'Website', value: 'url', icon: 'globe' }, { label: 'App', value: 'app', icon: 'rocket' },
    ...(caps.includes('pathqa') ? [{ label: 'Folder or file', value: 'path', icon: 'folder' }] : []),
    ...(isAndroid() ? [] : [{ label: 'Keyboard shortcut', value: 'keys', icon: 'keys' }]),
    { label: 'Workspace (several at once)', value: 'multi', icon: 'layers' }] });
  if (!type) return;
  let a = null;
  if (type === 'url') {
    let url = await sheet({ title: 'Website address', text: 'For example claude.ai or youtube.com/@channel', input: '', ok: 'Next' });
    if (!url) return;
    if (!/^https?:/i.test(url)) url = 'https://' + url;
    const prof = await chooseProfile(null);
    if (!prof) return;
    const label = await sheet({ title: 'Name it', input: domainOf(url), ok: 'Save' });
    if (!label) return;
    a = { kind: 'url', url, ...prof, label, icon: await siteIcon(url) };
  } else if (type === 'app') {
    const app = await chooseApp();
    if (!app) return;
    const label = await sheet({ title: 'Name it', input: app.name.slice(0, 40), ok: 'Save' });
    if (!label) return;
    a = { kind: 'app', app: app.app, label, icon: app.icon };
  } else if (type === 'path') {
    const p = await chooseFolderOnDevice();
    if (!p) return;
    const label = await sheet({ title: 'Name it', input: p.name.slice(0, 40), ok: 'Save' });
    if (!label) return;
    a = { kind: 'path', path: p.path, label, icon: await appIconFor('path:' + p.path) };
  } else if (type === 'multi') {
    const steps = await chooseSteps([]);
    if (!steps) return;
    const label = await sheet({ title: 'Name the workspace', text: 'For example "Design work" or "Morning".', input: '', ok: 'Save' });
    if (!label) return;
    a = { kind: 'multi', steps, label };
  } else {
    const keys = await sheet({ title: 'Keyboard shortcut', text: 'For example ctrl+shift+escape or win+d', input: '', ok: 'Next' });
    if (!keys) return;
    const label = await sheet({ title: 'Name it', input: keys, ok: 'Save' });
    if (!label) return;
    a = { kind: 'keys', keys, label };
  }
  cur.actions = [...(cur.actions || []), { id: Date.now().toString(36), ...a }];
  saveDevices(); renderActions();
  toast(`"${a.label}" added`);
}
async function actionMenu(i) {
  const list = cur.actions || [], a = list[i];
  if (!a) return;
  const v = await sheet({ title: a.label, options: [
    { label: 'Edit', value: 'edit', icon: 'edit' },
    ...(HostP() ? [{ label: 'Add to home screen', value: 'home', icon: 'home2' }] : []),
    ...(i > 0 ? [{ label: 'Move left', value: 'left', icon: 'back' }] : []),
    ...(i < list.length - 1 ? [{ label: 'Move right', value: 'right', icon: 'chev' }] : []),
    { label: 'Remove', value: 'remove', icon: 'trash', danger: true }] });
  if (v === 'home') { addToHome(a); return; }
  if (v === 'left' || v === 'right') {
    const j = v === 'left' ? i - 1 : i + 1;
    [list[i], list[j]] = [list[j], list[i]];
  } else if (v === 'remove') {
    if (!(await sheet({ title: `Remove "${a.label}"?`, ok: 'Remove', danger: true }))) return;
    list.splice(i, 1);
    for (const x of list) if (x.steps) x.steps = x.steps.filter((id) => id !== a.id);
  } else if (v === 'edit') {
    const k = qaKind(a);
    const opts = [{ label: 'Rename', value: 'name', icon: 'edit' }];
    if (k === 'url') opts.push({ label: 'Change the link', value: 'url', icon: 'globe' }, { label: (isAndroid() ? 'Change the browser' : 'Change the profile') + (a.profileName ? ` (${a.profileName})` : ''), value: 'prof', icon: 'apps' }, ...(isAndroid() ? [] : [{ label: 'Get the logo again', value: 'logo', icon: 'restart' }]));
    if (k === 'app') opts.push({ label: 'Choose another app', value: 'app', icon: 'rocket' });
    if (k === 'keys') opts.push({ label: 'Change the shortcut', value: 'keys', icon: 'keys' });
    if (k === 'path') opts.push({ label: 'Choose another folder or file', value: 'path', icon: 'folder' });
    if (k === 'multi') opts.push({ label: 'Change what it opens', value: 'steps', icon: 'layers' });
    const e = await sheet({ title: 'Edit ' + a.label, options: opts });
    if (e === 'name') { const n = await sheet({ title: 'Rename', input: a.label, ok: 'Save' }); if (n) a.label = n; }
    else if (e === 'url') {
      let u = await sheet({ title: 'Website address', input: a.url || a.value || '', ok: 'Save' });
      if (u) { if (!/^https?:/i.test(u)) u = 'https://' + u; a.kind = 'url'; a.url = u; a.icon = await siteIcon(u); }
    } else if (e === 'prof') { const p = await chooseProfile(a); if (p) Object.assign(a, p); }
    else if (e === 'logo') a.icon = await siteIcon(a.url);
    else if (e === 'app') { const app = await chooseApp(); if (app) Object.assign(a, { kind: 'app', app: app.app, icon: app.icon }); }
    else if (e === 'keys') { const kk = await sheet({ title: 'Keyboard shortcut', input: a.keys || a.value || '', ok: 'Save' }); if (kk) { a.kind = 'keys'; a.keys = kk; } }
    else if (e === 'path') { const p = await chooseFolderOnDevice(); if (p) { a.path = p.path; a.icon = await appIconFor('path:' + p.path); } }
    else if (e === 'steps') { const st = await chooseSteps(a.steps); if (st) a.steps = st; }
    else return;
  } else return;
  saveDevices(); renderActions();
}

/* "Add to quick actions" on the live screen: whatever is open in front over there. */
async function addFromScreen() {
  if (!conn) return;
  toast('Looking at what is open…', 1500);
  let f;
  try { f = await rq({ t: 'qa.detect' }, null, 20000); } catch (e) {
    toast(/nothing open/.test(e.message) ? 'Open the app or page you want first, then tap this' : e.message === 'control is off on that phone' ? 'Turn on "Allow control" on that phone first' : 'Could not tell what is open', 4000);
    return;
  }
  const a = f.kind === 'url'
    ? { kind: 'url', url: f.url, browser: f.browser, profile: f.profile || '', icon: f.icon || '' }
    : { kind: 'app', app: f.app, icon: f.icon || '' };
  if (f.kind === 'url' && !isAndroid()) {
    try {
      const profs = (await rq({ t: 'qa.profiles' })).profiles || [];
      const p = profs.find((x) => x.browser === f.browser && x.dir === (f.profile || x.dir));
      if (p) a.profileName = p.name;
      const sameBrowser = profs.filter((x) => x.browser === f.browser);
      if (!f.profileSure && sameBrowser.length > 1) {
        const chosen = await chooseProfile(a);
        if (!chosen) return;
        Object.assign(a, chosen);
      }
    } catch (_) {}
  } else if (f.kind === 'url') a.profileName = f.name;
  const sub = f.kind === 'url' ? `${domainOf(f.url)}${a.profileName ? ' · ' + a.profileName : ''}` : (isAndroid() ? 'App on that phone' : 'App on the PC');
  const label = await sheet({ title: 'Add to quick actions', preview: { icon: a.icon, title: f.name || domainOf(f.url || ''), sub }, input: (f.name || domainOf(f.url || '')).slice(0, 40), ok: 'Save' });
  if (!label) return;
  cur.actions = [...(cur.actions || []), { id: Date.now().toString(36), ...a, label }];
  saveDevices(); renderActions();
  toast(`"${label}" added to quick actions`);
}
$('addQaBtn').onclick = addFromScreen;

/* ═══════════════════════════ clipboard history ═══════════════════════════ */

let clipItems = [], clipSel = null;
async function clipHistLoad() {
  const list = $('clipList');
  if (!clipItems.length) list.innerHTML = '<div class="empty">Loading…</div>';
  try { clipItems = (await rq({ t: 'clip.list' })).items || []; } catch (_) { list.innerHTML = '<div class="empty">Could not read the copies</div>'; return; }
  list.textContent = '';
  if (!clipItems.length) {
    list.innerHTML = `<div class="empty">${isAndroid() ? 'Nothing yet.\nTexts you copy while controlling that phone, and texts you send to it, appear here.' : 'Nothing copied yet.\nEverything you copy on the PC — texts and pictures — appears here.'}</div>`;
  }
  clipItems.forEach((it, n) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'citem' + (clipSel === it.id ? ' sel' : '');
    b.style.animationDelay = Math.min(n, 10) * 30 + 'ms';
    if (it.kind === 'image') b.innerHTML = `<span class="cimg"><img src="${it.thumb || ''}" alt=""><small>${it.w}×${it.h}</small></span>`;
    else { const t = document.createElement('span'); t.className = 'ctext'; t.textContent = it.text; b.append(t); }
    const time = document.createElement('small'); time.textContent = fmtAgo(it.ts); b.append(time);
    b.onclick = () => clipSelect(it.id);
    list.append(b);
  });
}
function clipSelect(id) {
  clipSel = clipSel === id ? null : id;
  for (const el of $$('#clipList .citem')) el.classList.remove('sel');
  const it = clipItems.find((x) => x.id === clipSel);
  const bar = $('clipBar');
  $('v-clip').classList.toggle('barred', !!it);
  if (!it) { bar.hidden = true; return; }
  const idx = clipItems.indexOf(it);
  $$('#clipList .citem')[idx].classList.add('sel');
  $('cbSave').hidden = it.kind !== 'image';
  $('cbPaste').querySelector('em').textContent = isAndroid() ? 'Paste there' : 'Paste on PC';
  bar.hidden = true; void bar.offsetWidth; bar.hidden = false;      // replay the drop-in animation
  buzz(8);
}
$('cbClose').onclick = () => clipSelect(clipSel);
$('cbCopy').onclick = async () => {
  const it = clipItems.find((x) => x.id === clipSel);
  if (!it) return;
  const H = HostP();
  try {
    if (it.kind === 'image') {
      const bytes = await receiveBytes({ t: 'clip.img', item: it.id });
      if (H) await H.clipImage({ data: b64(bytes) });
      else await navigator.clipboard.write([new ClipboardItem({ 'image/png': new Blob([bytes], { type: 'image/png' }) })]);
    } else if (H) await H.clipText({ text: it.text });
    else await navigator.clipboard.writeText(it.text);
    toast(it.kind === 'image' ? 'Picture copied to this phone' : 'Copied to this phone');
  } catch (_) { toast('Could not copy it'); }
  clipSelect(clipSel);
};
$('cbPaste').onclick = async () => {
  if (!clipSel) return;
  try { await rq({ t: 'clip.paste', item: clipSel }); toast(isAndroid() ? 'Pasted into the selected field there' : 'Pasted on the PC'); } catch (_) { toast('Could not paste it'); }
  clipSelect(clipSel);
};
$('cbSave').onclick = async () => {
  const it = clipItems.find((x) => x.id === clipSel);
  if (!it) return;
  const folder = await saveFolder();
  if (!folder) return;
  try { const r = await receiveTo({ t: 'clip.img', item: it.id }, { folder }); snack(`Picture saved${folder.browser ? '' : ' to ' + folder.name}`, r); } catch (_) { toast('Could not save it'); }
  clipSelect(clipSel);
};
$('cbDel').onclick = async () => {
  if (!clipSel) return;
  try { await rq({ t: 'clip.del', item: clipSel }); } catch (_) {}
  clipSel = null; $('clipBar').hidden = true; $('v-clip').classList.remove('barred');
  clipHistLoad();
};
$('clipMenu').onclick = async () => {
  const hist = caps.includes('cliphist');
  const v = await sheet({ title: 'Clipboard', options: [{ label: 'Refresh', value: 'r', icon: 'restart' }, ...(hist ? [{ label: 'Clear the history', value: 'c', icon: 'trash', danger: true }] : [])] });
  if (v === 'r') { if (hist) clipHistLoad(); else clipLoad(); }
  if (v === 'c' && (await sheet({ title: 'Clear the clipboard history?', text: 'Everything listed here is removed from the device.', ok: 'Clear', danger: true }))) {
    try { await rq({ t: 'clip.clear' }); } catch (_) {}
    clipSel = null; $('clipBar').hidden = true; clipHistLoad();
  }
};

/* ═══════════════════════════ 3.6 ═══════════════════════════ */

/* ── tablet profiles: the rail's buttons, per drawing program ── */

const PROFILE_BASE = {
  illustrator: { name: 'Illustrator', apps: ['illustrator.exe'], zoomMod: 'alt', redo: 'ctrl+shift+z', fit: 'ctrl+0',
    tools: [['brush', 'Brush', 'b'], ['pencil', 'Pencil', 'n'], ['eraser', 'Eraser', 'shift+e'], ['nib', 'Pen', 'p'], ['select', 'Select', 'v'], ['direct', 'Direct', 'a'], ['dropper', 'Picker', 'i'], ['hand', 'Hand', 'h']] },
  photoshop: { name: 'Photoshop', apps: ['photoshop.exe'], zoomMod: 'alt', redo: 'ctrl+shift+z', fit: 'ctrl+0',
    tools: [['brush', 'Brush', 'b'], ['eraser', 'Eraser', 'e'], ['select', 'Move', 'v'], ['nib', 'Pen', 'p'], ['dropper', 'Picker', 'i'], ['hand', 'Hand', 'h']] },
  figma: { name: 'Figma', apps: ['figma.exe'], zoomMod: 'ctrl', redo: 'ctrl+shift+z', fit: 'shift+1',
    tools: [['select', 'Move', 'v'], ['nib', 'Pen', 'p'], ['pencil', 'Pencil', 'shift+p'], ['square', 'Rectangle', 'r'], ['type', 'Text', 't'], ['hand', 'Hand', 'h']] },
  coreldraw: { name: 'CorelDRAW', apps: ['coreldrw.exe'], zoomMod: 'ctrl', redo: 'ctrl+shift+z', fit: 'shift+f4',
    tools: [['select', 'Pick', 'space'], ['pencil', 'Freehand', 'f5'], ['square', 'Rectangle', 'f6'], ['type', 'Text', 'f8'], ['hand', 'Pan', 'h']] },
  krita: { name: 'Krita', apps: ['krita.exe'], zoomMod: 'ctrl', redo: 'ctrl+shift+z', fit: '1',
    tools: [['brush', 'Brush', 'b'], ['eraser', 'Eraser', 'e'], ['select', 'Move', 't'], ['dropper', 'Picker', 'p']] },
  general: { name: 'General', apps: [], zoomMod: 'ctrl', redo: 'ctrl+y', fit: 'ctrl+0',
    tools: [['brush', 'Brush', 'b'], ['eraser', 'Eraser', 'e'], ['select', 'Select', 'v'], ['hand', 'Hand', 'h']] },
};
const ACTS = {
  undo: ['undo', 'Undo'], redo: ['redo', 'Redo'], smaller: ['sizedown', 'Smaller'], bigger: ['sizeup', 'Bigger'],
  zoomout: ['zoomout', 'Zoom −'], zoomin: ['zoomin', 'Zoom +'], fit: ['expand', 'Fit'], delete: ['trash', 'Delete'], save: ['save', 'Save'], kb: ['kb', 'Keys'], radial: ['grid', 'Menu'],
};
const uid = () => Math.random().toString(36).slice(2, 9);
function defaultProfile(id) {
  const b = PROFILE_BASE[id] || PROFILE_BASE.general;
  const act = (a, r) => ({ id: uid(), type: 'act', act: a, icon: ACTS[a][0], label: ACTS[a][1], r: !!r });
  const sep = () => ({ id: uid(), type: 'sep' });
  const items = [act('undo', true), act('redo', true), sep()];
  b.tools.forEach(([ic, label, keys], i) => items.push({ id: uid(), type: 'tool', icon: ic, label, keys, r: i < 6 }));
  items.push(sep(), act('smaller'), act('bigger'), sep(), act('zoomout'), act('zoomin'), act('fit'), sep());
  for (const k of ['shift', 'ctrl', 'alt', 'space']) items.push({ id: uid(), type: 'hold', icon: 'keys', label: keyName(k), keys: k });
  items.push(sep(), act('delete'), act('save'), act('kb'));
  return { id, name: b.name, apps: [...b.apps], zoomMod: b.zoomMod, redo: b.redo, fit: b.fit, items };
}
function profileIds() { return [...new Set([...Object.keys(PROFILE_BASE), ...Object.keys(store.get('tab.profiles', {}))])]; }
function getProfile(id) { const saved = store.get('tab.profiles', {}); return saved[id] || defaultProfile(id); }
function saveProfile(p) { const saved = store.get('tab.profiles', {}); saved[p.id] = p; store.set('tab.profiles', saved); }
function activeProfile() { return getProfile(tPref('profile', tPref('preset', 'illustrator'))); }
function profileForApp(exe) { return exe ? profileIds().find((id) => getProfile(id).apps.includes(exe)) : null; }

function runItem(it, b) {
  const p = activeProfile();
  if (it.type === 'tool' || it.type === 'key') {
    combo(it.keys);
    if (it.type === 'tool') { T.tool = it.id; for (const o of $('rail').querySelectorAll('.tool')) o.classList.toggle('on', o === b); }
    echoKey(it.label);
  } else if (it.type === 'hold') {
    const k = it.keys, down = !T.held.has(k);
    if (down) T.held.add(k); else T.held.delete(k);
    if (b) b.classList.toggle('on', down);
    conn && conn.send({ t: 'kd', k, down });
    echoKey(it.label + (down ? ' held' : ' released'));
  } else if (it.type === 'act') {
    ({ undo: () => combo('ctrl+z'), redo: () => combo(p.redo), smaller: () => sendKey('['), bigger: () => sendKey(']'),
      zoomout: () => combo('ctrl+-'), zoomin: () => combo('ctrl+='), fit: () => combo(p.fit || 'ctrl+0'), delete: () => sendKey('delete'), save: () => combo('ctrl+s'),
      kb: () => { if (document.activeElement === kb) kb.blur(); else kb.focus(); }, radial: () => openRadial(stage.clientWidth / 2, stage.clientHeight / 2) })[it.act]();
  }
}

const ICON_CHOICES = ['brush', 'pencil', 'eraser', 'nib', 'select', 'direct', 'dropper', 'hand', 'square', 'type', 'crop', 'layers', 'blur', 'zoomin', 'zoomout', 'undo', 'redo', 'save', 'trash', 'copy', 'paste', 'keys', 'bolt', 'grid', 'diag', 'rotate', 'expand', 'camera', 'check', 'edit'];
function chooseIcon(current) {
  const pr = sheet({ title: 'Choose an icon', options: ICON_CHOICES.map((ic) => ({ label: ic, value: ic, icon: ic, selected: ic === current })) });
  $('mBody').classList.add('icon-opts');             // shown as a grid of icons
  return pr;
}
async function newButton() {
  const type = await sheet({ title: 'Add a button', options: [
    { label: 'Tool (a shortcut that stays selected)', value: 'tool', icon: 'brush' }, { label: 'Shortcut', value: 'key', icon: 'keys' },
    { label: 'Hold a key (Shift, Ctrl, Alt, Space…)', value: 'hold', icon: 'keys' }, { label: 'Built-in action', value: 'act', icon: 'bolt' }, { label: 'Divider', value: 'sep', icon: 'grip' }] });
  if (!type) return null;
  if (type === 'sep') return { id: uid(), type: 'sep' };
  if (type === 'act') {
    const a = await sheet({ title: 'Which action?', options: Object.entries(ACTS).map(([k, [ic, label]]) => ({ label, value: k, icon: ic })) });
    return a ? { id: uid(), type: 'act', act: a, icon: ACTS[a][0], label: ACTS[a][1] } : null;
  }
  if (type === 'hold') {
    const k = await sheet({ title: 'Which key?', options: ['shift', 'ctrl', 'alt', 'space', 'win'].map((k) => ({ label: keyName(k), value: k, icon: 'keys' })) });
    return k ? { id: uid(), type: 'hold', icon: 'keys', label: keyName(k), keys: k } : null;
  }
  const label = await sheet({ title: 'Name of the button', input: '', ok: 'Next' });
  if (!label) return null;
  const keys = await sheet({ title: 'Its shortcut', text: 'For example b, shift+e, ctrl+shift+z or f5', input: '', ok: 'Next' });
  if (!keys) return null;
  const ic = (await chooseIcon('')) || (type === 'tool' ? 'brush' : 'keys');
  return { id: uid(), type, icon: ic, label: label.slice(0, 14), keys: keys.toLowerCase().replace(/\s+/g, '') };
}
async function editButtons() {
  let prof = activeProfile();
  await panel({ title: 'Tablet buttons', build: (body) => {
    const render = () => {
      body.textContent = '';
      const top = document.createElement('div'); top.className = 'feel-row'; top.style.cssText = 'display:flex;gap:8px;margin:0 8px 10px';
      top.innerHTML = `<button class="btn" type="button" data-a="prof">${icon('apps')}<span></span></button><button class="btn primary" type="button" data-a="add">${icon('plus')}Add</button>`;
      top.querySelector('[data-a="prof"] span').textContent = prof.name + (prof.apps.length ? '' : '');
      top.querySelector('[data-a="prof"]').onclick = async () => {
        const v = await sheet({ title: 'Buttons for…', options: [...profileIds().map((id) => ({ label: getProfile(id).name, value: id, icon: 'apps', selected: id === prof.id })), { label: 'New set for the program in front', value: '+', icon: 'plus' }] });
        if (!v) return;
        if (v === '+') {
          let app = '';
          try { app = (await rq({ t: 'tab.info' }, null, 5000)).app || ''; } catch (_) {}
          const name = await sheet({ title: 'Name of the set', text: app ? `It switches on by itself when ${app} is in front.` : '', input: app ? app.replace(/\.exe$/, '') : '', ok: 'Create' });
          if (!name) return;
          const p = defaultProfile('general'); p.id = 'p' + uid(); p.name = name; p.apps = app ? [app] : [];
          saveProfile(p); prof = p;
        } else prof = getProfile(v);
        store.set('tab.profile', prof.id); T.tool = ''; buildRail(); render();
      };
      top.querySelector('[data-a="add"]').onclick = async () => { const it = await newButton(); if (it) { prof.items.push(it); saveProfile(prof); buildRail(); render(); } };
      body.append(top);
      const note = document.createElement('p'); note.className = 'fine tight'; note.style.cssText = 'margin:0 12px 10px;text-align:left';
      note.textContent = 'Hold ≡ to reorder. ★ puts a button in the round menu (hold two fingers on the picture). Tap a name to change it.';
      body.append(note);
      const list = document.createElement('div'); list.className = 'drag-list'; body.append(list);
      for (const it of prof.items) {
        const row = document.createElement('div');
        row.className = 'prow drow'; row.dataset.id = it.id;
        const sub = it.type === 'sep' ? '' : it.type === 'act' ? 'Action' : it.type === 'hold' ? 'Hold ' + keyName(it.keys) : it.keys;
        row.innerHTML = `<span class="grip">${icon('grip')}</span><span class="pic">${icon(it.type === 'sep' ? 'grip' : it.icon)}</span><span><b></b><small></small></span>${it.type === 'sep' ? '' : `<button class="star${it.r ? ' on' : ''}" type="button" aria-label="In the round menu">${icon('star')}</button>`}<button class="ib" data-del type="button" aria-label="Remove">${icon('trash')}</button>`;
        row.querySelector('b').textContent = it.type === 'sep' ? '— Divider —' : it.label;
        row.querySelector('small').textContent = sub;
        const star = row.querySelector('.star');
        if (star) star.onclick = () => { it.r = !it.r; star.classList.toggle('on', it.r); saveProfile(prof); };
        row.querySelector('[data-del]').onclick = () => { prof.items = prof.items.filter((x) => x !== it); saveProfile(prof); buildRail(); render(); };
        if (it.type !== 'sep') row.querySelector('b').parentElement.onclick = async () => {
          const label = await sheet({ title: 'Name', input: it.label, ok: it.type === 'tool' || it.type === 'key' ? 'Next' : 'Save' });
          if (!label) return;
          it.label = label.slice(0, 14);
          if (it.type === 'tool' || it.type === 'key') { const k = await sheet({ title: 'Shortcut', input: it.keys, ok: 'Next' }); if (k) it.keys = k.toLowerCase().replace(/\s+/g, ''); const ic = await chooseIcon(it.icon); if (ic) it.icon = ic; }
          saveProfile(prof); buildRail(); render();
        };
        dragRow(row, list, (order) => { prof.items.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); saveProfile(prof); buildRail(); });
        list.append(row);
      }
      const reset = document.createElement('button');
      reset.type = 'button'; reset.className = 'btn ghost'; reset.textContent = PROFILE_BASE[prof.id] ? 'Reset these buttons' : 'Delete this set'; reset.style.marginTop = '8px';
      reset.onclick = async () => {
        const saved = store.get('tab.profiles', {}); delete saved[prof.id]; store.set('tab.profiles', saved);
        if (!PROFILE_BASE[prof.id]) store.set('tab.profile', 'general');
        prof = activeProfile(); T.tool = ''; buildRail(); render();
      };
      body.append(reset);
    };
    render();
  } });
}

/* ── the round menu: hold two fingers still on the picture ── */

function openRadial(x, y) {
  const prof = activeProfile();
  let items = prof.items.filter((it) => it.r && it.type !== 'sep');
  if (!items.length) items = prof.items.filter((it) => it.type === 'tool' || it.type === 'act').slice(0, 8);
  items = items.slice(0, 10);
  const el = $('radial');
  const R = 86;
  x = Math.max(120, Math.min(stage.clientWidth - 120, x)); y = Math.max(120, Math.min(stage.clientHeight - 120, y));
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.innerHTML = '<div class="r-ring"></div>';
  items.forEach((it, i) => {
    const a = -Math.PI / 2 + (i / items.length) * Math.PI * 2;
    const b = document.createElement('button');
    b.type = 'button'; b.style.left = Math.cos(a) * R + 'px'; b.style.top = Math.sin(a) * R + 'px'; b.style.setProperty('--i', i);
    b.innerHTML = icon(it.icon) + '<span></span>'; b.lastChild.textContent = it.label;
    b.onpointerdown = (e) => e.stopPropagation();
    b.onclick = (e) => { e.stopPropagation(); closeRadial(); runItem(it, $('rail').querySelector(`[data-id="${it.id}"]`)); buzz(10); };
    el.append(b);
  });
  const mid = document.createElement('button');
  mid.type = 'button'; mid.className = 'r-mid'; mid.style.left = '0px'; mid.style.top = '0px'; mid.innerHTML = icon('x');
  mid.onpointerdown = (e) => e.stopPropagation();
  mid.onclick = (e) => { e.stopPropagation(); closeRadial(); };
  el.append(mid);
  el.hidden = false;
  buzz(20);
}
function closeRadial() { $('radial').hidden = true; $('radial').textContent = ''; }

/* ── pen feel: pressure curve and smoothing ── */

const feel = () => ({ curve: tPref('curve', 50), smooth: tPref('smooth', 2), min: tPref('pmin', 0) });
function shapePressure(p) {
  const f = feel();
  const g = 2 ** ((f.curve - 50) / 25);                 // 0 = soft (light touch is strong) … 100 = firm
  const v = Math.pow(Math.min(1, Math.max(0, p)), g);
  return f.min / 100 + v * (1 - f.min / 100);
}
async function penFeel() {
  await panel({ title: 'Pen feel', build: (body) => {
    const f = feel();
    body.innerHTML = `<div class="feel">
      <label><span><b>Pressure</b><em id="pfCurveV"></em></span><input id="pfCurve" type="range" min="0" max="100" value="${f.curve}"></label>
      <label><span><b>Lightest line</b><em id="pfMinV"></em></span><input id="pfMin" type="range" min="0" max="50" value="${f.min}"></label>
      <label><span><b>Smoothing</b><em id="pfSmoothV"></em></span><input id="pfSmooth" type="range" min="0" max="10" value="${f.smooth}"></label>
      <canvas id="pfPad"></canvas>
      <div class="feel-row"><button id="pfClear" class="btn" type="button">Clear</button><button id="pfReset" class="btn ghost" type="button">Default</button></div>
      <p class="fine tight" style="margin:0">Draw on the white pad to try it. A stylus uses its real pressure; a finger uses its speed.</p></div>`;
    const lbl = () => {
      $('pfCurveV').textContent = (v => (v < 40 ? 'Soft' : v > 60 ? 'Firm' : 'Normal'))(+$('pfCurve').value);
      $('pfMinV').textContent = $('pfMin').value + '%';
      $('pfSmoothV').textContent = +$('pfSmooth').value ? $('pfSmooth').value : 'Off';
    };
    for (const [id, key] of [['pfCurve', 'curve'], ['pfMin', 'pmin'], ['pfSmooth', 'smooth']]) $(id).oninput = () => { store.set('tab.' + key, +$(id).value); lbl(); };
    lbl();
    const cv = $('pfPad'), ctx = cv.getContext('2d');
    requestAnimationFrame(() => { const r = cv.getBoundingClientRect(); cv.width = r.width * 2; cv.height = r.height * 2; ctx.scale(2, 2); });
    let st = null;
    const at = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); const [x, y] = at(e); st = { last: null, p: undefined, sx: x, sy: y }; st.p = penPressure(e, x, y, performance.now(), st); st.last = [x, y, performance.now()]; };
    cv.onpointermove = (e) => {
      if (!st) return;
      for (const c of (e.getCoalescedEvents ? e.getCoalescedEvents() : [e])) {
        const [x, y] = at(c), t = performance.now();
        const p = penPressure(c, x, y, t, st);
        const a = 1 - feel().smooth * 0.08;
        const nx = st.sx + (x - st.sx) * a, ny = st.sy + (y - st.sy) * a;
        ctx.strokeStyle = '#16171b'; ctx.lineCap = 'round'; ctx.lineWidth = 0.6 + shapePressure(p) * 9;
        ctx.beginPath(); ctx.moveTo(st.sx, st.sy); ctx.lineTo(nx, ny); ctx.stroke();
        st.sx = nx; st.sy = ny; st.p = p; st.last = [x, y, t];
      }
    };
    cv.onpointerup = cv.onpointercancel = () => { st = null; };
    $('pfClear').onclick = () => ctx.clearRect(0, 0, cv.width, cv.height);
    $('pfReset').onclick = () => { for (const k of ['curve', 'pmin', 'smooth']) store.del('tab.' + k); $('pfCurve').value = 50; $('pfMin').value = 0; $('pfSmooth').value = 2; lbl(); };
  } });
}

/* ── showing only part of the screen: the program's window, or an area you choose ── */

S.rect = null;
const areaMsg = () => (S.rect ? { rect: S.rect } : {});
async function chooseArea() {
  const opts = [{ label: 'The whole monitor', value: 'screen', icon: 'monitors', selected: !S.rect }];
  if (caps.includes('tabinfo')) opts.push({ label: 'Only the program in front (its window)', value: 'window', icon: 'apps', selected: tPref('area', 'screen') === 'window' && !!S.rect });
  opts.push({ label: 'Choose an area…', value: 'pick', icon: 'crop' });
  const v = await sheet({ title: 'What the tablet shows', text: 'A smaller area means more detail on this phone.', options: opts });
  if (!v) return;
  if (v === 'screen') { store.set('tab.area', 'screen'); setArea(null); }
  else if (v === 'window') {
    store.set('tab.area', 'window');
    try {
      const r = await rq({ t: 'tab.info' }, null, 5000);
      if (!r.win) { toast('No window in front — click into the program on the PC first'); return; }
      if (r.display >= 0 && r.display !== S.display) S.display = r.display;
      setArea(r.win);
    } catch (_) { toast('Could not ask the PC'); }
  } else {
    const r = await pickArea();
    if (!r) return;
    const base = S.rect || [0, 0, 1, 1];
    store.set('tab.area', 'pick');
    setArea([base[0] + r[0] * base[2], base[1] + r[1] * base[3], r[2] * base[2], r[3] * base[3]].map((x) => +x.toFixed(5)));
  }
}
function setArea(rect) {
  S.rect = rect; S.z = 1;
  requestStream();
  if (T.on) buildRail();
  showHint(rect ? 'Showing only that area — draw anywhere on the picture' : 'Showing the whole monitor', 1800);
}

/* ── monitors: one, the other, or both side by side ── */

const monLabel = () => (S.display < 0 ? 'Both' : `Monitor ${S.display + 1}`);

/* ── stream details ── */

const STAT = { bytes: 0, t: performance.now(), frames: 0, enc: '' };

/* ── voice typing ── */

const VOICE = { on: false, lang: store.get('voiceLang', 'en-US'), sub: null };
function voiceLangLabel() { return VOICE.lang === 'bn-BD' ? 'Bangla' : 'English'; }
async function voiceStart() {
  const H = HostP();
  if (!H || !H.listen) { toast('Voice typing works in the installed app'); return; }
  try { const p = await H.micPermission(); if (!p.granted) { toast('Allow the microphone to type by voice'); return; } } catch (_) {}
  VOICE.on = true;
  $('voice').hidden = false; $('vcLang').textContent = voiceLangLabel(); $('vcText').textContent = ''; $('vcSent').textContent = '';
  $('voiceBtn').classList.add('on');
  if (!VOICE.sub) VOICE.sub = await H.addListener('speech', (m) => {
    if (m.partial) $('vcText').textContent = m.partial;
    if (m.level !== undefined) $('vcRing').parentElement.style.setProperty('--lv', m.level);
    if (m.state === 'ready') { $('vcState').textContent = `Listening · ${voiceLangLabel()}`; $('voice').classList.remove('thinking'); }
    if (m.state === 'thinking') { $('vcState').textContent = 'Writing…'; $('voice').classList.add('thinking'); }
  });
  while (VOICE.on && conn) {
    $('vcState').textContent = 'Starting…';
    let text = '';
    try { text = (await H.listen({ lang: VOICE.lang })).text || ''; }
    catch (e) {
      const why = { permission: 'Allow the microphone for PC Remote in Android settings', unavailable: 'This phone has no speech recognition (install Google app)', network: 'Voice typing needs the internet' }[e.message];
      if (why || e.message !== 'cancelled') toast(why || 'Voice typing stopped', 3500);
      break;
    }
    $('voice').classList.remove('thinking');
    if (text && VOICE.on) {
      sendText(text + ' ');
      $('vcSent').textContent = '✓ ' + text;
      $('vcText').textContent = '';
    }
  }
  voiceStop();
}
function voiceStop() {
  VOICE.on = false;
  $('voice').hidden = true; $('voiceBtn').classList.remove('on');
  const H = HostP(); if (H && H.stopListening) H.stopListening().catch(() => {});
}
$('voiceBtn').onclick = () => (VOICE.on ? voiceStop() : voiceStart());
$('vcStop').onclick = voiceStop;
$('vcClose').onclick = voiceStop;
$('vcEnter').onclick = () => { sendKey('enter'); buzz(8); };
$('vcLang').onclick = () => {
  VOICE.lang = VOICE.lang === 'bn-BD' ? 'en-US' : 'bn-BD'; store.set('voiceLang', VOICE.lang);
  $('vcLang').textContent = voiceLangLabel();
  const H = HostP(); if (H) H.stopListening().catch(() => {});        // the next round listens in the new language
};

/* ── this phone as the PC's microphone ── */

const MIC = { on: false, ctx: null, stream: null, node: null, buf: [], c: null };
async function micToggle() {
  if (MIC.on) { micOff(); return; }
  if (!conn) return;
  const H = HostP();
  if (H && H.micPermission) { try { const p = await H.micPermission(); if (!p.granted) { toast('Allow the microphone first'); return; } } catch (_) {} }
  let r;
  try { r = await rq({ t: 'mic.start', rate: 48000 }, null, 10000); }
  catch (e) {
    if (e.message === 'no virtual cable') {
      const v = await sheet({ title: 'One thing to install on the PC', text: 'To use this phone as the PC\'s microphone, install the free "VB-Audio Virtual Cable" on the PC, then restart PC Remote there. In your call or recording app, choose "CABLE Output" as the microphone.', options: [{ label: 'Open the download page on the PC', value: 'open', icon: 'globe' }, { label: 'Not now', value: 'no', icon: 'x' }] });
      if (v === 'open') { try { await rq({ t: 'qa.run', kind: 'url', url: 'https://vb-audio.com/Cable/' }); toast('Opened on the PC'); } catch (_) {} }
    } else toast(e.message === 'view only' ? 'This phone may only watch that PC' : 'Could not start the microphone');
    return;
  }
  try {
    MIC.stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    MIC.ctx = new AudioContext({ sampleRate: 48000 });
    const src = MIC.ctx.createMediaStreamSource(MIC.stream);
    const code = `class P extends AudioWorkletProcessor { process(i) { const c = i[0] && i[0][0]; if (c) this.port.postMessage(c.slice(0)); return true; } } registerProcessor('pcr-mic', P);`;
    await MIC.ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })));
    MIC.node = new AudioWorkletNode(MIC.ctx, 'pcr-mic');
    MIC.c = conn; MIC.buf = []; let n = 0, lv = 0;
    MIC.node.port.onmessage = (e) => {
      const f = e.data; MIC.buf.push(f); n += f.length;
      for (let i = 0; i < f.length; i += 16) lv = Math.max(lv * 0.995, Math.abs(f[i]));
      if (n < 960) return;                                // send every 20 ms
      const out = new Int16Array(n); let o = 0;
      for (const b of MIC.buf) for (let i = 0; i < b.length; i++) out[o++] = Math.max(-32768, Math.min(32767, b[i] * 32767));
      MIC.buf = []; n = 0;
      if (MIC.c && MIC.c === conn) MIC.c.send({ t: 'mic' }, new Uint8Array(out.buffer)); else micOff();
      $('micPill').style.setProperty('--lv', Math.min(1, lv * 3).toFixed(2));
    };
    src.connect(MIC.node);
    MIC.on = true;
    $('micText').textContent = 'Mic on · ' + (r.device || 'PC');
    $('micPill').hidden = false; $('micBtn').classList.add('on');
    toast('This phone is now the PC\'s microphone ("CABLE Output")', 3500);
  } catch (e) {
    console.warn(e);
    rq({ t: 'mic.stop' }).catch(() => {});
    micOff();
    toast('The microphone could not be opened on this phone');
  }
}
function micOff() {
  const was = MIC.on;
  MIC.on = false;
  try { MIC.node && MIC.node.disconnect(); } catch (_) {}
  try { MIC.stream && MIC.stream.getTracks().forEach((t) => t.stop()); } catch (_) {}
  try { MIC.ctx && MIC.ctx.close(); } catch (_) {}
  MIC.node = MIC.stream = MIC.ctx = null;
  if (was && MIC.c && MIC.c === conn) MIC.c.request({ t: 'mic.stop' }).catch(() => {});
  MIC.c = null;
  $('micPill').hidden = true; $('micBtn').classList.remove('on');
}
$('micBtn').onclick = micToggle;
$('micStop').onclick = micOff;
$('micPill').addEventListener('pointerdown', (e) => e.stopPropagation());     // the live screen must not take this touch

/* ═══════════════════════════ timers ═══════════════════════════ */

const TM_ACT = { shutdown: ['power', 'Shut down'], restart: ['restart', 'Restart'], sleep: ['sleep', 'Sleep'], lock: ['lock', 'Lock'], screenoff: ['displayoff', 'Display off'] };
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
let tmOffset = 0;                                       // PC clock minus phone clock
function tmWhen(t) {
  if (t.kind === 'once') {
    const d = new Date(t.at - tmOffset), mins = Math.round((t.at - Date.now() - tmOffset) / 60000);
    const clock = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    return mins < 60 ? `In ${Math.max(0, mins)} min · ${clock}` : `${d.toDateString() === new Date().toDateString() ? 'Today' : 'Tomorrow'} ${clock}`;
  }
  const days = t.days && t.days.length && t.days.length < 7 ? (t.days.join() === '1,2,3,4,5' ? 'Weekdays' : t.days.join() === '0,6' ? 'Weekends' : t.days.map((d) => DAY[d]).join(' ')) : 'Every day';
  return `${days} at ${t.time}`;
}
async function tmLoad() {
  const box = $('tmList');
  let r;
  try { r = await rq({ t: 'sched.list' }); } catch (_) { box.innerHTML = '<div class="empty">Could not load the timers</div>'; return; }
  tmOffset = r.now - Date.now();
  r.tasks = r.tasks || [];
  if (!r.tasks.length) { box.innerHTML = '<div class="empty">No timers yet</div>'; return; }
  box.textContent = '';
  r.tasks.forEach((t, n) => {
    const row = document.createElement('div');
    row.className = 'tm-row' + (t.on ? '' : ' off'); row.style.animationDelay = n * 40 + 'ms';
    row.innerHTML = `<span class="tm-ic">${icon(TM_ACT[t.action][0])}</span><span><b>${TM_ACT[t.action][1]}</b><small>${esc(tmWhen(t))}</small></span><label class="switch"><input type="checkbox"${t.on ? ' checked' : ''}><i></i></label><button class="ib" type="button" aria-label="Remove">${icon('trash')}</button>`;
    row.querySelector('input').onchange = async (e) => { try { await rq({ t: 'sched.set', task: { ...t, on: e.target.checked } }); } catch (err) { toast(err.message); } tmLoad(); };
    row.querySelector('.ib').onclick = async () => { await rq({ t: 'sched.del', item: t.id }).catch(() => {}); tmLoad(); };
    box.append(row);
  });
}
async function tmAddOnce(action, minutes) {
  try {
    await rq({ t: 'sched.set', task: { action, kind: 'once', at: Date.now() + tmOffset + minutes * 60000, on: true } });
    toast(`${TM_ACT[action][1]} in ${minutes >= 60 ? minutes / 60 + (minutes === 60 ? ' hour' : ' hours') : minutes + ' min'}`);
  } catch (e) { toast(e.message === 'view only' ? 'This phone may only watch that PC' : e.message); }
  tmLoad();
}
async function tmNew() {
  const action = await sheet({ title: 'What should the PC do?', options: Object.entries(TM_ACT).map(([k, [ic, l]]) => ({ label: l, value: k, icon: ic })) });
  if (!action) return;
  const when = await sheet({ title: TM_ACT[action][1] + '…', options: [
    { label: 'In 15 minutes', value: '15', icon: 'timer' }, { label: 'In 30 minutes', value: '30', icon: 'timer' }, { label: 'In 1 hour', value: '60', icon: 'timer' },
    { label: 'In 2 hours', value: '120', icon: 'timer' }, { label: 'At a time…', value: 'at', icon: 'timer' }, { label: 'Every day / on chosen days…', value: 'daily', icon: 'restart' }] });
  if (!when) return;
  if (/^\d+$/.test(when)) return tmAddOnce(action, +when);
  const res = await panel({ title: when === 'at' ? 'At what time?' : 'When, every week?', ok: 'Save', build: (body, api) => {
    const days = new Set([0, 1, 2, 3, 4, 5, 6]);
    body.innerHTML = `<div class="tm-form"><label>Time on the PC<input id="tmTime" type="time" value="23:00"></label>${when === 'daily' ? `<label>Days<div class="tm-days">${DAY.map((d, i) => `<button type="button" data-d="${i}" class="on">${d.slice(0, 2)}</button>`).join('')}</div></label>` : ''}</div>`;
    for (const b of body.querySelectorAll('[data-d]')) b.onclick = () => { const d = +b.dataset.d; if (days.has(d)) days.delete(d); else days.add(d); b.classList.toggle('on', days.has(d)); api.setOk(days.size ? 'Save' : 'Choose a day', days.size > 0); };
    api.onOk = () => api.done({ time: $('tmTime').value, days: [...days].sort() });
  } });
  if (!res || !res.time) return;
  let task;
  if (when === 'at') {
    const [h, m] = res.time.split(':').map(Number);
    const now = new Date(Date.now() + tmOffset), at = new Date(now); at.setHours(h, m, 0, 0);
    if (at <= now) at.setDate(at.getDate() + 1);
    task = { action, kind: 'once', at: at.getTime() - 0, on: true };
  } else task = { action, kind: 'daily', time: res.time, days: res.days.length === 7 ? [] : res.days, on: true };
  try { await rq({ t: 'sched.set', task }); toast('Timer saved'); } catch (e) { toast(e.message === 'view only' ? 'This phone may only watch that PC' : e.message); }
  tmLoad();
}
enterHooks.timers = () => {
  if (!conn) { history.back(); return; }
  const q = $('tmQuick');
  q.innerHTML = [['shutdown', 30], ['shutdown', 60], ['sleep', 30], ['sleep', 120]].map(([a, m]) => `<button type="button" data-a="${a}" data-m="${m}">${icon(TM_ACT[a][0])}${TM_ACT[a][1]} in ${m >= 60 ? m / 60 + ' h' : m + ' min'}</button>`).join('');
  for (const b of q.querySelectorAll('button')) b.onclick = () => tmAddOnce(b.dataset.a, +b.dataset.m);
  $('tmList').innerHTML = '<div class="empty">Loading…</div>';
  tmLoad();
};
$('tmAdd').onclick = tmNew;

/* ═══════════════════════════ 3.4 ═══════════════════════════ */

/* ── who this phone is (a PC asks before a phone it does not know may connect) ── */

const clientId = (() => { let id = store.get('clientId', ''); if (!id) { id = toHex(crypto.getRandomValues(new Uint8Array(12))); store.set('clientId', id); } return id; })();
let clientName = store.get('clientName', '') || (native() ? 'Android phone' : 'Web browser');
(async () => { try { const H = plugin('Host'); if (H) { const st = await H.status(); if (st && st.name) { clientName = st.name; store.set('clientName', st.name); } } } catch (_) {} })();

// The first message on every connection: says who is connecting. Returns { view } or { denied }.
async function sayHi(c, quiet) {
  try {
    const r = await c.request({ t: 'hi', client: clientId, name: clientName, quiet: !!quiet }, null, quiet ? 8000 : 75000);
    return { view: !!r.view };
  } catch (e) {
    if (e.message === 'unknown request') return { view: false };          // an older PC Remote: nothing to ask
    return { denied: true, why: e.message };
  }
}

/* ── view only: watching without controlling ── */

let remoteView = false, localView = false;
function applyViewOnly() {
  const on = remoteView || localView;
  if (conn) conn.blockInput = on;
  $('viewPill').hidden = !on;
  $('viewLine').hidden = !remoteView;
  $('viewLine').lastChild.textContent = isAndroid() ? 'View only on this phone' : 'View only — this PC lets this phone watch, not control';
}

/* ── smooth video (H.264, decoded by the phone's video hardware) ── */

const VID = { dec: null, w: 0, h: 0, ok: null, failed: false, codec: 'jpeg', pcFailed: false, hintPct: -10 };
const H264 = 'avc1.42E02A';
(async () => {
  try { VID.ok = typeof VideoDecoder !== 'undefined' && !!(await VideoDecoder.isConfigSupported({ codec: H264, codedWidth: 1280, codedHeight: 720 })).supported; } catch (_) { VID.ok = false; }
  if (!VID.ok) $('smoothRow').hidden = true;
})();
const wantH264 = () => store.get('smooth', true) && VID.ok && !VID.failed && !VID.pcFailed && caps.includes('h264');
function vidReset() {
  if (VID.dec && VID.dec.state !== 'closed') { try { VID.dec.close(); } catch (_) {} }
  VID.dec = null; VID.w = VID.h = 0;
}
function vidFail(e) {
  console.warn('video decoder', e);
  vidReset();
  VID.failed = true;
  if (currentView === 'screen') { showHint('Smooth video does not work on this phone — using pictures instead', 3500); requestStream(); }
}
function drawVideo(frame) {
  try {
    const w = frame.displayWidth, h = frame.displayHeight;
    if (scr.width !== w || scr.height !== h) {
      scr.width = w; scr.height = h;
      scr.style.width = w + 'px'; scr.style.height = h + 'px';
      S.fw = w; S.fh = h;
      $('scrLoading').hidden = true;
      layout();
    }
    sctx.drawImage(frame, 0, 0, w, h);
    S.frames++;
  } finally { frame.close(); }
}
function onVideoFrame(meta, payload) {
  const c = conn;
  STAT.bytes += payload.length;
  if (c) c.send({ t: 'ack' });
  S.sw = meta.sw;
  if (!penOwnsCursor()) { S.cx = meta.cx; S.cy = meta.cy; }
  if (!VID.dec || VID.dec.state === 'closed' || VID.w !== meta.w || VID.h !== meta.h) {
    if (!meta.key) return;                              // a decoder starts at a key frame
    vidReset();
    try {
      VID.dec = new VideoDecoder({ output: drawVideo, error: vidFail });
      VID.dec.configure({ codec: H264, codedWidth: meta.w, codedHeight: meta.h, optimizeForLatency: true });
      VID.w = meta.w; VID.h = meta.h;
    } catch (e) { vidFail(e); return; }
  }
  if (VID.dec.decodeQueueSize > 30 && !meta.key) { vidReset(); return; }   // far behind: wait for the next key frame
  try { VID.dec.decode(new EncodedVideoChunk({ type: meta.key ? 'key' : 'delta', timestamp: meta.seq * 33333, data: payload })); } catch (e) { vidFail(e); return; }
  placeCursor(); followCursor();
}
function onCodecNote(m) {
  if (m.state === 'fetching') {
    if (currentView === 'screen' && m.pct >= VID.hintPct + 10) { VID.hintPct = m.pct; showHint(`Getting smooth video ready on the PC (only once) · ${m.pct}%`, 2500); }
  } else if (m.state === 'ready') {
    VID.hintPct = -10;
    if (currentView === 'screen' && VID.codec !== 'h264' && wantH264()) { showHint('Smooth video is on', 1800); requestStream(); }
  } else if (m.state === 'retry') {
    if (currentView === 'screen') requestStream();                 // the graphics card's encoder failed: the processor's takes over
  } else if (m.state === 'stopped' || m.state === 'failed') {
    VID.pcFailed = true;
    if (currentView === 'screen' && VID.codec === 'h264') requestStream();
  }
}

/* ═══════════════════════════ presentation remote ═══════════════════════════ */

const PR = { t0: 0, acc: 0, running: false, goal: store.get('prGoal', 0), timer: 0, snapTimer: 0, warned: false, laser: false, raf: 0, last: null };
function prFmt(ms) { const s = Math.max(0, Math.floor(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function prElapsed() { return PR.acc + (PR.running ? Date.now() - PR.t0 : 0); }
function prTick() {
  const el = prElapsed(), goal = PR.goal * 60000, b = $('prTimer');
  const left = goal ? goal - el : 0;
  $('prTime').textContent = goal ? (left < 0 ? '+' + prFmt(-left) : prFmt(left)) : prFmt(el);
  $('prTimeNote').textContent = PR.running ? (goal ? (left < 0 ? 'Over time' : 'left') : 'Tap to pause') : el ? 'Paused · tap to go on' : goal ? `${PR.goal} min talk · tap to start` : 'Tap to start the timer';
  b.classList.toggle('run', PR.running && (!goal || left > 120000));
  b.classList.toggle('warn', PR.running && goal > 0 && left <= 120000 && left > 0);
  b.classList.toggle('over', goal > 0 && left <= 0 && el > 0);
  if (goal && PR.running) {
    if (left <= 120000 && left > 0 && !PR.warned) { PR.warned = true; try { navigator.vibrate && navigator.vibrate([120, 80, 120]); } catch (_) {} toast('2 minutes left'); }
    if (left <= 0 && PR.warned !== 'end') { PR.warned = 'end'; try { navigator.vibrate && navigator.vibrate([300, 120, 300, 120, 300]); } catch (_) {} toast('Time is up'); }
  }
}
$('prTimer').onclick = () => {
  if (PR.running) { PR.acc += Date.now() - PR.t0; PR.running = false; }
  else { PR.t0 = Date.now(); PR.running = true; }
  buzz(15); prTick();
};
$('prOpts').onclick = async () => {
  const v = await sheet({ title: 'Presentation', options: [
    { label: 'Count up', value: 'g0', icon: 'restart', selected: !PR.goal },
    ...[5, 10, 15, 20, 30, 45].map((n) => ({ label: `${n}-minute talk (count down)`, value: 'g' + n, icon: 'restart', selected: PR.goal === n })),
    { label: 'Reset the timer', value: 'reset', icon: 'undo' },
    ...(HostP() ? [{ label: store.get('prVolKeys', true) ? 'Volume buttons change slides: on' : 'Volume buttons change slides: off', value: 'vol', icon: 'volplus' }] : []),
  ] });
  if (!v) return;
  if (v === 'reset') { PR.acc = 0; PR.running = false; PR.warned = false; }
  else if (v === 'vol') { store.set('prVolKeys', !store.get('prVolKeys', true)); prVolKeys(true); }
  else { PR.goal = +v.slice(1); store.set('prGoal', PR.goal); PR.warned = false; }
  prTick();
};
function prKey(k) {
  if (!conn) return;
  const parts = k.split('+');
  conn.send({ t: 'key', k: parts.pop(), mods: parts });
  buzz(12);
}
$('prNext').onclick = () => prKey('right');
$('prPrev').onclick = () => prKey('left');
for (const b of $$('#v-present [data-pk]')) b.onclick = () => prKey(b.dataset.pk);
function prVolKeys(on) { const H = HostP(); if (H && H.volumeKeys) H.volumeKeys({ on: on && store.get('prVolKeys', true) }).catch(() => {}); $('prVolNote').hidden = !(HostP() && store.get('prVolKeys', true)); }
window.addEventListener('pcrVolDown', () => { if (currentView === 'present') prKey('right'); });
window.addEventListener('pcrVolUp', () => { if (currentView === 'present') prKey('left'); });
async function prSnap() {
  if (!conn || currentView !== 'present' || !caps.includes('snap')) return;
  try {
    const r = await rq({ t: 'snap', w: 640, display: S.display }, null, 8000);
    if (r.jpg && currentView === 'present') $('prSlide').src = 'data:image/jpeg;base64,' + r.jpg;
  } catch (_) {}
}
// Laser pointer: hold and move on the picture; the dot follows on the PC.
(() => {
  const pad = $('prPad'), dot = $('prDot');
  const pos = (e) => {
    const r = pad.getBoundingClientRect(), img = $('prSlide');
    let x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (img.naturalWidth) {                        // map to the picture inside the box (letterboxing)
      const k = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
      const w = img.naturalWidth * k, h = img.naturalHeight * k, ox = (r.width - w) / 2, oy = (r.height - h) / 2;
      x = (e.clientX - r.left - ox) / w; y = (e.clientY - r.top - oy) / h;
    }
    dot.style.left = (e.clientX - r.left) + 'px'; dot.style.top = (e.clientY - r.top) + 'px';
    return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))];
  };
  const flush = () => { PR.raf = 0; if (PR.last && conn) conn.send({ t: 'laser', a: 'move', x: +PR.last[0].toFixed(4), y: +PR.last[1].toFixed(4), display: S.display }); };
  pad.addEventListener('pointerdown', (e) => {
    if (!caps.includes('laser')) { toast('Update PC Remote on the PC for the laser pointer'); return; }
    pad.setPointerCapture(e.pointerId); PR.laser = true; pad.classList.add('lasing'); dot.hidden = false;
    PR.last = pos(e); flush(); buzz(10);
  });
  pad.addEventListener('pointermove', (e) => { if (!PR.laser) return; PR.last = pos(e); if (!PR.raf) PR.raf = requestAnimationFrame(flush); });
  const up = () => { if (!PR.laser) return; PR.laser = false; pad.classList.remove('lasing'); dot.hidden = true; conn && conn.send({ t: 'laser', a: 'off' }); };
  pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
})();
enterHooks.present = () => {
  if (!conn) { history.back(); return; }
  prTick(); clearInterval(PR.timer); PR.timer = setInterval(prTick, 500);
  prSnap(); clearInterval(PR.snapTimer); PR.snapTimer = setInterval(prSnap, 1500);
  $('prPadHint').hidden = !caps.includes('laser');
  prVolKeys(true);
  if (navigator.wakeLock) navigator.wakeLock.request('screen').then((w) => { PR.wake = w; }).catch(() => {});
};
leaveHooks.present = () => {
  clearInterval(PR.timer); clearInterval(PR.snapTimer);
  prVolKeys(false);
  if (conn) conn.send({ t: 'laser', a: 'off' });
  if (PR.wake) { PR.wake.release().catch(() => {}); PR.wake = null; }
};

/* ═══════════════════════════ connection history ═══════════════════════════ */

function fmtWhen(ms) {
  const d = new Date(ms), now = new Date();
  const t = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  if (d.toDateString() === now.toDateString()) return 'Today ' + t;
  const y = new Date(now); y.setDate(now.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return 'Yesterday ' + t;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ' ' + t;
}
const fmtDur = (s) => (s < 60 ? `${s} s` : s < 3600 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1)} h`);
enterHooks.hist = async () => {
  const box = $('histList');
  box.innerHTML = '<div class="empty">Loading…</div>';
  $('histNote').textContent = isAndroid() ? 'Phones that controlled this phone.' : 'Phones that connected to this PC. Manage which phones are allowed in PC Remote on the PC.';
  let items;
  try { items = (await rq({ t: 'hist' })).items || []; } catch (_) { box.innerHTML = '<div class="empty">Could not load the history</div>'; return; }
  if (!items.length) { box.innerHTML = '<div class="empty">No connections yet</div>'; return; }
  box.textContent = '';
  items.forEach((h, n) => {
    const row = document.createElement('div');
    row.className = 'hrow' + (n < 14 ? ' rise' : '');
    row.style.setProperty('--n', Math.min(n, 14) * 0.5);
    const me = h.id && h.id === clientId;
    const bad = h.result === 'denied' || h.result === 'no answer';
    const tag = h.live ? '<span class="htag live">Now</span>' : bad ? `<span class="htag bad">${h.result === 'denied' ? 'Denied' : 'Not answered'}</span>` : `<span class="htag">${h.result === 'view only' ? 'Viewed · ' : ''}${fmtDur(h.secs || 0)}</span>`;
    row.innerHTML = `<span class="h-ic">${icon(bad ? 'shield' : 'phone')}</span><span><b></b><small></small></span>${tag}`;
    row.querySelector('b').textContent = (h.name || 'A phone') + (me ? ' (this phone)' : '');
    row.querySelector('small').textContent = `${fmtWhen(h.at)} · over ${h.via || 'Wi-Fi'}`;
    box.append(row);
  });
};

/* ═══════════════════════════ all devices at a glance ═══════════════════════════ */

const DASH = { conns: new Map(), timer: 0, gen: 0 };
function dashCard(dev, n) {
  let card = $('dashGrid').querySelector(`[data-dev="${dev.id}"]`);
  if (card) return card;
  card = document.createElement('div');
  card.className = 'dcard'; card.dataset.dev = dev.id; card.style.setProperty('--n', n);
  const pc = dev.kind === 'pc';
  card.innerHTML = `<button class="dshot" type="button"><span class="dico">${icon(pc ? 'pc' : 'phone')}</span><img alt="" hidden><span class="dbat" hidden></span></button>
    <div class="dmeta"><b></b><small><i></i><span>Connecting…</span></small></div>
    <div class="dbtns"><button class="open" type="button">Open</button>${pc ? `<button data-a="lock" type="button" aria-label="Lock">${icon('lock')}</button><button data-a="sleep" type="button" aria-label="Sleep">${icon('sleep')}</button>` : `<button data-a="k:lock" type="button" aria-label="Lock screen">${icon('lock')}</button><button data-a="k:home" type="button" aria-label="Home">${icon('nav-home')}</button>`}</div>`;
  card.querySelector('b').textContent = dev.name || KIND[dev.kind][0];
  if (dev.thumb) { const im = card.querySelector('img'); im.src = dev.thumb; im.hidden = false; }
  const open = () => { dashStop(); cur = dev; history.replaceState({ view: 'home', depth: navDepth - 1 }, ''); navDepth--; render('home'); go('device'); };
  card.querySelector('.open').onclick = open;
  card.querySelector('.dshot').onclick = open;
  for (const b of card.querySelectorAll('[data-a]')) b.onclick = async () => {
    const c = DASH.conns.get(dev.id);
    if (!c || c.closed) { toast(`${dev.name || 'It'} is not connected`); return; }
    const a = b.dataset.a;
    if (a.startsWith('k:')) { c.send({ t: 'key', k: a.slice(2) }); buzz(10); toast(a === 'k:lock' ? 'Screen locked' : 'Home'); return; }
    const [title, text, ok] = POWER[a];
    if (!(await sheet({ title: title.replace('the PC', dev.name || 'the PC').replace('this PC', dev.name || 'this PC'), text, ok }))) return;
    try { await c.request({ t: 'power', a }); toast('Done'); } catch (e) { toast(e.message === 'view only' ? 'This phone may only watch that PC' : 'Could not send'); }
  };
  $('dashGrid').append(card);
  return card;
}
function dashState(dev, state, text) {
  const card = dashCard(dev, 0);
  const dot = card.querySelector('.dmeta i');
  dot.className = state === 'on' ? 'on' : state === 'busy' ? 'busy' : '';
  card.querySelector('.dmeta small span').textContent = text;
  for (const b of card.querySelectorAll('[data-a]')) b.disabled = state !== 'on';
}
async function dashPoll(dev, gen) {
  if (gen !== DASH.gen) return;
  let c = DASH.conns.get(dev.id);
  if (!c || c.closed) {
    dashState(dev, 'busy', 'Connecting…');
    try {
      c = await connect(dev, () => saveDevices(), relayUrlFor(dev));
      if (gen !== DASH.gen) { c.close(); return; }
      const hi = await sayHi(c, true);
      if (hi.denied) { c.close(); dashState(dev, 'off', hi.why === 'not allowed' ? 'Open it once to allow this phone' : 'Not reachable'); return; }
      if (hi.view) c.blockInput = true;
      DASH.conns.set(dev.id, c);
      presence.set(dev.id, 'on'); dev.lastSeen = Date.now();
    } catch (e) {
      dashState(dev, 'off', e.badCode ? 'Pairing code changed' : dev.lastSeen ? 'Offline · seen ' + fmtAgo(dev.lastSeen) : 'Offline');
      presence.set(dev.id, 'off');
      return;
    }
  }
  const card = dashCard(dev, 0);
  try {
    const r = await c.request({ t: 'info' }, null, 8000);
    const i = r.info || {};
    const bits = [VIA_LABEL[c.via] || 'Online'];
    if (i.cpu >= 0 && dev.kind === 'pc') bits.push(`CPU ${Math.round(i.cpu)}%`);
    dashState(dev, 'on', bits.join(' · '));
    const bat = card.querySelector('.dbat');
    bat.hidden = !(i.battery >= 0);
    if (i.battery >= 0) bat.textContent = `${i.charging ? '⚡' : ''}${i.battery}%`;
    if ((r.caps || []).includes('snap')) {
      const s = await c.request({ t: 'snap', w: dev.kind === 'pc' ? 480 : 300 }, null, 8000);
      if (s.jpg && gen === DASH.gen) { const im = card.querySelector('img'); im.src = 'data:image/jpeg;base64,' + s.jpg; im.hidden = false; }
    }
  } catch (_) { if (c.closed) DASH.conns.delete(dev.id); }
}
function dashRefresh() {
  const gen = DASH.gen;
  devices.forEach((d) => dashPoll(d, gen));
}
function dashStop() {
  DASH.gen++;
  clearInterval(DASH.timer);
  for (const c of DASH.conns.values()) { try { c.close(); } catch (_) {} }
  DASH.conns.clear();
}
enterHooks.dash = () => {
  dashStop();
  $('dashGrid').textContent = '';
  devices.forEach((d, n) => dashCard(d, n));
  dashRefresh();
  DASH.timer = setInterval(dashRefresh, 6000);
};
leaveHooks.dash = dashStop;
$('dashBtn').onclick = () => go('dash');
$('dashRefresh').onclick = () => { buzz(10); dashRefresh(); };
document.addEventListener('visibilitychange', () => {
  if (currentView !== 'dash') return;
  if (document.visibilityState === 'visible') { clearInterval(DASH.timer); dashRefresh(); DASH.timer = setInterval(dashRefresh, 6000); }
  else clearInterval(DASH.timer);
});

/* ═══════════════════════════ 3.3 ═══════════════════════════ */

/* ── "Saved" bar with Open and Share ── */

let snackTimer = 0;
function snack(text, file) {
  const el = $('snack');
  el.hidden = true; void el.offsetWidth;
  $('snackText').textContent = text;
  $('toast').hidden = true; clearTimeout(toastTimer);
  const can = !!(file && file.uri && HostP());
  $('snackOpen').hidden = !can; $('snackShare').hidden = !can;
  $('snackOpen').onclick = () => { HostP().openFile({ uri: file.uri, mime: mimeOf(file.name) }).catch(() => toast('No app on this phone can open it')); el.hidden = true; };
  $('snackShare').onclick = () => { HostP().shareUri({ uri: file.uri, mime: mimeOf(file.name) }).catch(() => toast('Could not share it')); el.hidden = true; };
  el.hidden = false;
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => { el.hidden = true; }, can ? 7000 : 3500);
}

/* Saves bytes made on this phone (an edited screenshot) into a folder. */
async function saveBytesTo(folder, name, bytes) {
  const H = HostP();
  if (!H || folder.browser) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bytes], { type: mimeOf(name) })); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
    return { name };
  }
  const { id } = await H.fileOpen({ uri: folder.uri, path: name, mime: mimeOf(name) });
  let ok = false;
  try {
    for (let o = 0; o < bytes.length; o += 262144) await H.fileWrite({ id, data: b64(bytes.subarray(o, o + 262144)) });
    ok = true;
  } finally {
    var closed = await H.fileClose({ id, keep: ok }).catch(() => ({}));
  }
  return { name, uri: closed.uri };
}

/* ── things shared to PC Remote from other apps ── */

let sharing = false;
async function checkShared() {
  const H = HostP();
  if (!H || sharing || !H.takeShared) return;
  let got;
  try { got = await H.takeShared(); } catch (_) { return; }
  const files = got.files || [];
  if (!files.length && !got.text) return;
  sharing = true;
  try { await sendShared(files, got.text); } finally { sharing = false; H.doneShared().catch(() => {}); }
}
async function sendShared(files, text) {
  const targets = devices.filter((d) => d.kind === 'pc' || files.length);
  if (!targets.length) { toast('Add a PC first, then share again', 3500); return; }
  const what = files.length ? `${files.length === 1 ? files[0].name : files.length + ' files'} · ${fmtSize(files.reduce((n, f) => n + f.size, 0))}` : (text.length > 60 ? text.slice(0, 60) + '…' : text);
  const id = targets.length === 1 ? targets[0].id : await sheet({ title: 'Send to…', text: what, options: targets.map((d) => ({ label: d.name || KIND[d.kind][0], value: d.id, icon: KIND[d.kind][1] })) });
  if (!id) return;
  const dev = devices.find((d) => d.id === id);
  let dest = null, isUrl = false;
  if (files.length) {
    dest = await sheet({ title: `Save on ${dev.name || 'the device'}`, options: dev.kind === 'pc'
      ? [{ label: 'Desktop', value: '~desktop', icon: 'pc' }, { label: 'Downloads', value: '~downloads', icon: 'download' }, { label: 'Documents', value: '~documents', icon: 'file' }, { label: 'Pictures', value: '~pictures', icon: 'camera' }]
      : [{ label: 'Downloads', value: '~downloads', icon: 'download' }, { label: 'Pictures', value: '~pictures', icon: 'camera' }, { label: 'Documents', value: '~documents', icon: 'file' }] });
    if (!dest) return;
  } else {
    isUrl = /^https?:\/\/\S+$/i.test(text.trim());
    const how = isUrl && dev.kind === 'pc' ? await sheet({ title: 'Send the link', text: what, options: [{ label: 'Open it on the PC', value: 'open', icon: 'globe' }, { label: "Copy to the PC's clipboard", value: 'copy', icon: 'clip' }] }) : 'copy';
    if (!how) return;
    isUrl = how === 'open';
  }
  const c = await connectTo(dev);
  if (!c) { toast(`Can't reach ${dev.name || 'the device'} right now`, 3500); return; }
  try {
    if (!files.length) {
      if (isUrl) await rq({ t: 'qa.run', kind: 'url', url: text.trim() });
      else await rq({ t: 'clip.set', text });
      toast(isUrl ? 'Opened on the PC' : 'Copied — paste it there', 3000);
      return;
    }
    xferBusy = true; xferCancelled = false;
    const total = files.reduce((n, f) => n + f.size, 0);
    let sent = 0, done = 0;
    for (const f of files) {
      if (xferCancelled || !conn) break;
      const ul = Math.random().toString(36).slice(2);
      await rq({ t: 'ul.start', ul, dir: dest, name: f.name, size: f.size });
      for (;;) {
        if (xferCancelled) { conn && conn.send({ t: 'ul.cancel', ul }); throw new Error('cancelled'); }
        const piece = await HostP().readShared({ id: f.id, max: 262144 });
        const bytes = Uint8Array.from(atob(piece.data), (ch) => ch.charCodeAt(0));
        await rq({ t: 'ul.chunk', ul, last: piece.done }, bytes, 60000);
        sent += bytes.length;
        xferShow(`${done + 1} of ${files.length} · ${f.name}`, sent, total);
        if (piece.done) break;
      }
      done++;
    }
    const place = { '~desktop': 'Desktop', '~downloads': 'Downloads', '~documents': 'Documents', '~pictures': 'Pictures' }[dest];
    toast(`Sent ${done === 1 ? files[0].name : done + ' files'} to ${place} on ${dev.name || 'the device'}`, 4000);
  } catch (e) {
    toast(e.message === 'cancelled' ? 'Cancelled' : 'Sending failed', 3500);
  } finally { xferBusy = false; $('xfer').hidden = true; }
}
// Opens a device's page and waits for its connection.
async function connectTo(dev) {
  if (cur !== dev || currentView !== 'device') {
    if (currentView !== 'home') { history.replaceState({ view: 'home', depth: 0 }, ''); navDepth = 0; render('home'); }
    cur = dev; go('device');
  }
  for (let i = 0; i < 60; i++) {
    if (conn && cur === dev && (status === 'lan' || status === 'remote' || status === 'relay')) return conn;
    if (status === 'offline' || status === 'badcode') return null;
    await new Promise((r) => setTimeout(r, 250));
  }
  return null;
}

/* ── home-screen shortcuts ── */

async function checkLaunch() {
  const H = HostP();
  if (!H || !H.takeLaunch) return;
  let l;
  try { l = await H.takeLaunch(); } catch (_) { return; }
  if (!l || !l.device) return;
  const dev = devices.find((d) => d.id === l.device);
  const a = dev && (dev.actions || []).find((x) => x.id === l.action);
  if (!a) { toast('That shortcut no longer exists'); return; }
  toast(`Opening ${a.label}…`, 2000);
  const c = await connectTo(dev);
  if (!c) { toast(`Can't reach ${dev.name || 'the device'} right now`, 3500); return; }
  runAction(a);
}
async function addToHome(a) {
  const H = HostP();
  if (!H) { toast('Shortcuts work in the installed app'); return; }
  try { await H.pinShortcut({ device: cur.id, action: a.id, label: a.label, icon: a.icon || '' }); } catch (e) { toast(e.message || 'Could not add the shortcut'); }
}
window.addEventListener('pcrShare', () => setTimeout(checkShared, 300));
window.addEventListener('pcrLaunch', () => setTimeout(checkLaunch, 300));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { checkShared(); checkLaunch(); } });
setTimeout(() => { checkShared(); checkLaunch(); }, 900);

/* ── folder or file actions, workspaces ── */

async function chooseFolderOnDevice() {
  let path = '';
  return panel({ title: 'Choose a folder or file', ok: 'Choose this folder', build: (body, api) => {
    const load = async (p) => {
      body.innerHTML = '<div class="empty">Loading…</div>';
      let r;
      try { r = await rq({ t: 'ls', path: p }); } catch (_) { body.innerHTML = '<div class="empty">Could not open it</div>'; return; }
      path = r.path;
      $('pTitle').textContent = path ? path.split(/[\\/]/).filter(Boolean).pop() || path : 'This PC';
      api.setOk(path ? 'Choose this folder' : 'Open a drive or folder', !!path);
      body.textContent = '';
      if (r.parent !== null && r.parent !== undefined) {
        const up = document.createElement('button');
        up.type = 'button'; up.className = 'prow';
        up.innerHTML = `<span class="pic">${icon('back')}</span><span><b>Back</b></span>`;
        up.onclick = () => load(r.parent);
        body.append(up);
      }
      for (const f of r.entries) {
        const row = document.createElement('button');
        row.type = 'button'; row.className = 'prow';
        row.innerHTML = `<span class="pic">${icon(f.kind === 'drive' ? 'drive' : f.dir ? 'folder' : 'file')}</span><span><b>${esc(f.name)}</b><small>${f.dir ? 'Folder' : fmtSize(f.size)}</small></span>`;
        row.onclick = () => (f.dir ? load(f.path) : api.done({ path: f.path, name: f.name, dir: false }));
        body.append(row);
      }
    };
    api.onOk = () => api.done({ path, name: path.split(/[\\/]/).filter(Boolean).pop() || path, dir: true });
    load('');
  } });
}
async function chooseSteps(current) {
  const pool = (cur.actions || []).filter((a) => qaKind(a) !== 'multi');
  if (pool.length < 2) { toast('Add at least two quick actions first'); return null; }
  const order = [...(current || [])].filter((id) => pool.some((a) => a.id === id));
  return panel({ title: 'Workspace: what to open', ok: 'Next', build: (body, api) => {
    const note = document.createElement('p');
    note.className = 'fine tight'; note.style.cssText = 'margin:0 12px 10px;text-align:left';
    note.textContent = 'Tap the actions in the order they should run.';
    body.append(note);
    const rows = pool.map((a) => {
      const row = document.createElement('button');
      row.type = 'button'; row.className = 'prow';
      row.innerHTML = `${picHtml(a.icon, a.label)}<span><b>${esc(a.label)}</b><small>${esc({ url: 'Website', app: 'App', keys: 'Shortcut', path: 'Folder or file', cmd: 'App' }[qaKind(a)] || '')}</small></span><span class="order"></span>`;
      row.onclick = () => {
        const i = order.indexOf(a.id);
        if (i >= 0) order.splice(i, 1); else order.push(a.id);
        sync();
      };
      body.append(row);
      return [row, a.id];
    });
    const sync = () => {
      rows.forEach(([row, id]) => { const i = order.indexOf(id); row.classList.toggle('sel', i >= 0); row.querySelector('.order').textContent = i >= 0 ? i + 1 : ''; });
      api.setOk(order.length >= 2 ? `Next (${order.length})` : 'Pick two or more', order.length >= 2);
    };
    sync();
    api.onOk = () => api.done([...order]);
  } });
}
async function runWorkspace(a) {
  const steps = (a.steps || []).map((id) => (cur.actions || []).find((x) => x.id === id)).filter(Boolean);
  for (let i = 0; i < steps.length; i++) {
    toast(`${a.label}: ${i + 1} of ${steps.length} · ${steps[i].label}`, 1600);
    await runAction(steps[i], true);
    if (i < steps.length - 1) await new Promise((r) => setTimeout(r, 1500));
  }
  toast(`${a.label} is ready`);
}

/* ═══════════════════════════ Files page ═══════════════════════════ */

let fEntries = [], fRoot = '', fSel = new Set(), fSort = store.get('fileSort', 'name');
const PREVIEWABLE = /\.(png|jpe?g|gif|webp|bmp|heic|tiff?|mp4|mov|mkv|webm|avi|3gp|pdf|ai|psd|eps|svg)$/i;
const VIDEO = /\.(mp4|mov|mkv|webm|avi|3gp|m4v)$/i, PICTURE = /\.(png|jpe?g|gif|webp|bmp|svg)$/i;

function sortEntries(list) {
  const by = { name: (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }), date: (a, b) => b.mtime - a.mtime, size: (a, b) => b.size - a.size }[fSort];
  return [...list].sort((a, b) => (a.dir !== b.dir ? (a.dir ? -1 : 1) : by(a, b)));
}
function whereIn(f) {
  const parent = f.path.slice(0, f.path.length - f.name.length - 1);
  if (cwd && parent.startsWith(cwd)) return 'in ' + (parent.slice(cwd.length).replace(/^[\\/]+/, '') || 'this folder');
  return parent;
}
function renderFiles(list, { searchResults = false } = {}) {
  const box = $('fileList');
  box.textContent = '';
  box.classList.toggle('selecting', fSel.size > 0);
  const q = $('fSearch').value.trim().toLowerCase();
  const shown = sortEntries(searchResults ? list : list.filter((f) => !q || f.name.toLowerCase().includes(q)));
  if (!shown.length) { box.innerHTML = `<div class="empty">${searchResults ? 'Nothing found' : q ? 'No names match' : 'This folder is empty'}</div>`; return; }
  const want = [];
  shown.forEach((f, n) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'frow' + (f.kind === 'drive' ? ' drive' : f.dir ? ' dir' : '') + (n < 14 ? ' rise' : '') + (fSel.has(f.path) ? ' picked' : '');
    row.style.setProperty('--n', Math.min(n, 14) * 0.5);
    row.dataset.path = f.path;
    const ic = document.createElement('span'); ic.className = 'fi'; ic.innerHTML = icon(f.kind === 'drive' ? 'drive' : f.dir ? 'folder' : VIDEO.test(f.name) ? 'record' : PICTURE.test(f.name) ? 'camera' : 'file');
    const mid = document.createElement('span');
    const name = document.createElement('b'); name.textContent = f.name;
    const sub = document.createElement('small');
    const when = f.mtime ? new Date(f.mtime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    sub.textContent = searchResults ? whereIn(f) : f.kind === 'drive' ? (isAndroid() ? 'Storage' : 'Drive') : f.dir ? 'Folder' : when;
    if (searchResults) sub.className = 'where';
    mid.append(name, sub);
    const chk = document.createElement('span'); chk.className = 'fchk'; chk.innerHTML = icon('check');
    row.append(chk, ic, mid);
    if (!f.dir) { const em = document.createElement('em'); em.textContent = fmtSize(f.size); row.append(em); }
    let held = false, timer = 0;
    row.onpointerdown = () => { held = false; if (!f.kind) timer = setTimeout(() => { held = true; buzz(20); toggleSel(f.path, row); }, 480); };
    row.onpointerup = row.onpointerleave = row.onpointercancel = () => clearTimeout(timer);
    row.oncontextmenu = (e) => e.preventDefault();
    row.onclick = () => {
      if (held) return;
      if (fSel.size) { if (!f.kind) toggleSel(f.path, row); return; }
      if (f.dir) loadDir(f.path); else openFileItem(f);
    };
    box.append(row);
    if (!f.dir && PREVIEWABLE.test(f.name) && caps.includes('thumbs')) want.push(f.path);
  });
  loadThumbs(want);
}
const thumbMem = new Map();
async function loadThumbs(paths) {
  const need = paths.filter((p) => !thumbMem.has(p));
  const apply = () => {
    for (const p of paths) {
      const t = thumbMem.get(p);
      if (!t) continue;
      const row = $('fileList').querySelector(`[data-path="${CSS.escape(p)}"] .fi`);
      if (row && !row.querySelector('img')) row.insertAdjacentHTML('beforeend', `<img src="${t}" alt="">`);
    }
  };
  apply();
  for (let i = 0; i < need.length; i += 24) {
    try {
      const r = await rq({ t: 'thumbs', paths: need.slice(i, i + 24), size: 120 }, null, 30000);
      for (const p of need.slice(i, i + 24)) thumbMem.set(p, r.thumbs[p] || '');
      apply();
    } catch (_) { return; }
  }
}
function toggleSel(path, row) {
  if (fSel.has(path)) fSel.delete(path); else fSel.add(path);
  row && row.classList.toggle('picked', fSel.has(path));
  syncSelBar();
}
function syncSelBar() {
  const on = fSel.size > 0;
  $('filesBar').hidden = on; $('selBar').hidden = !on;
  $('fileList').classList.toggle('selecting', on);
  $('selCount').textContent = `${fSel.size} selected`;
  $('selRename').hidden = fSel.size !== 1;
  const anyDir = [...fSel].some((p) => (fEntries.find((f) => f.path === p) || {}).dir);
  $('selDown').hidden = anyDir;
  $('selDelete').hidden = !caps.includes('fsops');
}
function clearSel() { fSel.clear(); syncSelBar(); for (const r of $$('#fileList .frow.picked')) r.classList.remove('picked'); }
$('selClose').onclick = clearSel;
$('selAll').onclick = () => { for (const f of fEntries) if (!f.kind) fSel.add(f.path); syncSelBar(); renderFiles(fEntries); };
$('selRename').onclick = async () => {
  const p = [...fSel][0], f = fEntries.find((x) => x.path === p);
  const name = await sheet({ title: 'Rename', input: f ? f.name : '', ok: 'Rename' });
  if (!name || (f && name === f.name)) return;
  try { await rq({ t: 'fs.rename', path: p, name }); clearSel(); loadDir(cwd); toast('Renamed'); } catch (e) { toast(e.message); }
};
$('selDelete').onclick = async () => {
  const n = fSel.size;
  const where = isAndroid() ? 'They are deleted from that phone for good.' : 'They go to the Recycle Bin on the PC.';
  if (!(await sheet({ title: `Delete ${n} ${n === 1 ? 'item' : 'items'}?`, text: where, ok: 'Delete', danger: true }))) return;
  try { await rq({ t: 'fs.delete', paths: [...fSel] }, null, 60000); toast(`Deleted ${n} ${n === 1 ? 'item' : 'items'}`); } catch (e) { toast(e.message); }
  clearSel(); loadDir(cwd);
};
$('selDown').onclick = async () => {
  const items = [...fSel].map((p) => fEntries.find((f) => f.path === p)).filter((f) => f && !f.dir);
  if (!items.length || xferBusy) return;
  const folder = await pickFolder(store.get('lastQuickFolder', '') || (store.get('saveFolder', null) || {}).uri);
  if (!folder) return;
  if (!folder.browser) store.set('lastQuickFolder', folder.uri);
  clearSel();
  const total = items.reduce((n, f) => n + f.size, 0);
  let got = 0, done = 0, last = null;
  xferBusy = true; xferCancelled = false;
  try {
    for (const f of items) {
      if (xferCancelled) break;
      last = await receiveTo({ t: 'dl', path: f.path }, { folder, path: f.name, onBytes: (n) => { got += n; xferShow(`${done + 1} of ${items.length} · ${f.name}`, got, total); } });
      done++;
    }
    snack(done === 1 ? `Saved ${items[0].name}` : `Saved ${done} files${folder.browser ? '' : ' to ' + folder.name}`, done === 1 ? last : null);
  } catch (e) { toast(e.message === 'cancelled' ? 'Cancelled' : 'Download failed'); } finally { xferBusy = false; $('xfer').hidden = true; }
};
$('fSearchBtn').onclick = () => {
  const w = $('fSearchWrap');
  w.hidden = !w.hidden;
  if (!w.hidden) setTimeout(() => $('fSearch').focus(), 50); else { $('fSearch').value = ''; renderFiles(fEntries); }
};
$('fSearch').oninput = () => renderFiles(fEntries);
$('fDeep').onclick = async () => {
  const q = $('fSearch').value.trim();
  if (!q) { toast('Type part of a name first'); return; }
  if (!cwd) { toast('Open a drive or folder first'); return; }
  $('fileList').innerHTML = '<div class="empty">Searching…</div>';
  try { const r = await rq({ t: 'fs.find', dir: cwd, q }, null, 20000); renderFiles(r.entries, { searchResults: true }); } catch (_) { $('fileList').innerHTML = '<div class="empty">Search failed</div>'; }
};
$('fSortBtn').onclick = async () => {
  const v = await sheet({ title: 'Sort by', options: [{ label: 'Name', value: 'name', icon: 'type', selected: fSort === 'name' }, { label: 'Newest first', value: 'date', icon: 'restart', selected: fSort === 'date' }, { label: 'Largest first', value: 'size', icon: 'arrowdown', selected: fSort === 'size' }] });
  if (!v) return;
  fSort = v; store.set('fileSort', v); renderFiles(fEntries);
};
$('fNewBtn').onclick = async () => {
  const name = await sheet({ title: 'New folder', input: 'New folder', ok: 'Create' });
  if (!name) return;
  try { await rq({ t: 'fs.mkdir', dir: cwd, name }); loadDir(cwd); } catch (e) { toast(e.message); }
};

async function loadDir(path) {
  const list = $('fileList');
  list.innerHTML = '<div class="empty">Loading…</div>';
  let r;
  try { r = await rq({ t: 'ls', path }); } catch (e) { list.innerHTML = `<div class="empty">${FS_ERR[e.message] || 'Could not open this folder'}</div>`; return; }
  cwd = r.path; fRoot = r.root || '';
  fEntries = r.entries;
  fSel.clear(); syncSelBar();
  $('upBtn').disabled = !cwd;
  $('fNewBtn').disabled = !cwd || !caps.includes('fsops');
  $('fNewBtn').hidden = !caps.includes('fsops');
  $('fSortBtn').hidden = false;
  const crumbs = $('crumbs');
  crumbs.textContent = '';
  const addCrumb = (label, p) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => loadDir(p); crumbs.append(b); };
  addCrumb(isAndroid() ? 'This phone' : 'This PC', '');
  if (cwd && fRoot && (cwd + '/').startsWith(fRoot + '/')) {           // a phone: hide the technical part of the path
    addCrumb('Internal storage', fRoot);
    let acc = fRoot;
    cwd.slice(fRoot.length).split('/').filter(Boolean).forEach((part) => { acc += '/' + part; addCrumb(part, acc); });
  } else if (cwd) {
    const win = cwd.includes('\\');
    let acc = '';
    cwd.split(win ? '\\' : '/').filter(Boolean).forEach((part, i) => {
      acc = win ? (i === 0 ? part + '\\' : acc + (acc.endsWith('\\') ? '' : '\\') + part) : acc + '/' + part;
      addCrumb(part, acc);
    });
  }
  crumbs.scrollLeft = 1e6;
  renderFiles(fEntries);
  list.scrollTop = 0;
}

/* tapping a file: pictures and videos open in a viewer, everything else offers Download / Open on PC */
async function openFileItem(f) {
  if (PICTURE.test(f.name) || (caps.includes('thumbs') && /\.(heic|tiff?|pdf|ai|psd|eps)$/i.test(f.name))) return viewPicture(f);
  if (VIDEO.test(f.name)) return viewVideo(f);
  const opts = [{ label: 'Download to this phone', value: 'dl', icon: 'download' }];
  if (caps.includes('pathqa')) opts.push({ label: 'Open it on the PC', value: 'open', icon: 'pc' });
  const v = await sheet({ title: f.name, text: fmtSize(f.size), options: opts });
  if (v === 'dl') askDownload(f);
  if (v === 'open') { try { await rq({ t: 'qa.run', kind: 'path', path: f.path }); toast('Opened on the PC'); } catch (e) { toast(e.message); } }
}
function viewerOpen(f) {
  $('vwName').textContent = f.name;
  $('vwBody').innerHTML = '<div style="text-align:center"><div class="spin" style="margin:0 auto 12px"></div><p id="vwNote">Loading…</p></div>';
  $('viewer').hidden = false;
  $('vwDown').onclick = () => { viewerClose(); askDownload(f); };
}
let vwUrl = '';
function viewerClose() {
  $('viewer').hidden = true;
  $('vwBody').textContent = '';
  if (vwUrl) { URL.revokeObjectURL(vwUrl); vwUrl = ''; }
  xferCancelled = true;
}
$('vwClose').onclick = viewerClose;
async function viewPicture(f) {
  viewerOpen(f);
  try {
    let src = '';
    if (PICTURE.test(f.name) && f.size < 25 * 1048576) {
      xferCancelled = false;
      const bytes = await receiveBytes({ t: 'dl', path: f.path });
      vwUrl = URL.createObjectURL(new Blob([bytes], { type: mimeOf(f.name) }));
      src = vwUrl;
    } else {
      src = ((await rq({ t: 'thumbs', paths: [f.path], size: 1600 }, null, 30000)).thumbs || {})[f.path] || '';
    }
    if ($('viewer').hidden) return;
    $('vwBody').innerHTML = src ? `<img src="${src}" alt="">` : '<p>No preview for this file</p>';
  } catch (_) { if (!$('viewer').hidden) $('vwBody').innerHTML = '<p>Could not load it</p>'; }
}
async function viewVideo(f) {
  viewerOpen(f);
  if (f.size > 600 * 1048576) { $('vwBody').innerHTML = '<p style="padding:0 24px;text-align:center">This video is large — download it to watch</p>'; return; }
  xferCancelled = false;
  let got = 0;
  try {
    const st = await openStream(conn, { t: 'dl', path: f.path });
    const parts = [];
    try {
      for (;;) {
        if (xferCancelled) { st.cancel(); return; }
        const { last, data } = await st.next();
        parts.push(data); got += data.length;
        const n = $('vwNote'); if (n) n.textContent = `Loading ${Math.round((got / st.head.size) * 100)}% · ${fmtSize(got)} of ${fmtSize(st.head.size)}`;
        if (last) break;
        st.ack();
      }
    } finally { st.close(); }
    if ($('viewer').hidden) return;
    vwUrl = URL.createObjectURL(new Blob(parts, { type: mimeOf(f.name) === 'application/octet-stream' ? 'video/mp4' : mimeOf(f.name) }));
    $('vwBody').innerHTML = `<video src="${vwUrl}" controls autoplay playsinline></video>`;
  } catch (_) { if (!$('viewer').hidden) $('vwBody').innerHTML = '<p>Could not load the video</p>'; }
}

/* ═══════════════════════════ screenshot editor ═══════════════════════════ */

const ED = { img: null, ops: [], crop: null, tool: 'pen', color: '#ff3b30', view: null, draft: null, resolve: null };
function editShot(bytes) {
  return new Promise(async (resolve) => {
    let img;
    try { img = await createImageBitmap(new Blob([bytes], { type: 'image/png' })); } catch (_) { resolve(bytes); return; }
    Object.assign(ED, { img, ops: [], crop: null, draft: null, resolve });
    setEdTool('pen');
    $('editor').hidden = false;
    requestAnimationFrame(edLayout);
  });
}
function edArea() { const c = ED.crop; return c ? c : { x: 0, y: 0, w: ED.img.width, h: ED.img.height }; }
function edLayout() {
  if ($('editor').hidden) return;
  const st = $('edStage'), cv = $('edCanvas'), a = edArea();
  const sw = st.clientWidth - 24, sh = st.clientHeight - 24;
  const k = Math.min(sw / a.w, sh / a.h);
  const w = Math.round(a.w * k), h = Math.round(a.h * k);
  const r = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(w * r); cv.height = Math.round(h * r);
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  cv.style.left = Math.round((st.clientWidth - w) / 2) + 'px'; cv.style.top = Math.round((st.clientHeight - h) / 2) + 'px';
  ED.view = { k, r, left: (st.clientWidth - w) / 2, top: (st.clientHeight - h) / 2, w, h };
  edDraw();
  if (ED.tool === 'crop') edShowCrop();
}
function edPaint(ctx, scale, ox, oy, ops) {
  ctx.drawImage(ED.img, -ox * scale, -oy * scale, ED.img.width * scale, ED.img.height * scale);
  for (const o of ops) {
    ctx.save();
    ctx.translate(-ox * scale, -oy * scale); ctx.scale(scale, scale);
    ctx.strokeStyle = ctx.fillStyle = o.color; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = o.width;
    if (o.type === 'pen') { ctx.beginPath(); o.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
    else if (o.type === 'box') ctx.strokeRect(Math.min(o.x0, o.x1), Math.min(o.y0, o.y1), Math.abs(o.x1 - o.x0), Math.abs(o.y1 - o.y0));
    else if (o.type === 'arrow') {
      const ang = Math.atan2(o.y1 - o.y0, o.x1 - o.x0), head = o.width * 4.5;
      ctx.beginPath(); ctx.moveTo(o.x0, o.y0); ctx.lineTo(o.x1, o.y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(o.x1, o.y1);
      ctx.lineTo(o.x1 - head * Math.cos(ang - 0.45), o.y1 - head * Math.sin(ang - 0.45));
      ctx.lineTo(o.x1 - head * Math.cos(ang + 0.45), o.y1 - head * Math.sin(ang + 0.45));
      ctx.closePath(); ctx.fill();
    } else if (o.type === 'text') {
      ctx.font = `700 ${o.size}px Geist, system-ui, sans-serif`; ctx.textBaseline = 'top';
      ctx.lineWidth = o.size / 7; ctx.strokeStyle = o.color === '#000000' ? '#ffffff' : 'rgba(0,0,0,.55)';
      ctx.strokeText(o.text, o.x, o.y); ctx.fillText(o.text, o.x, o.y);
    } else if (o.type === 'blur') {
      const x = Math.min(o.x0, o.x1), y = Math.min(o.y0, o.y1), w = Math.max(2, Math.abs(o.x1 - o.x0)), h = Math.max(2, Math.abs(o.y1 - o.y0));
      const cell = Math.max(8, Math.round(Math.max(w, h) / 14));
      const tmp = document.createElement('canvas');
      tmp.width = Math.max(1, Math.round(w / cell)); tmp.height = Math.max(1, Math.round(h / cell));
      tmp.getContext('2d').drawImage(ED.img, x, y, w, h, 0, 0, tmp.width, tmp.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tmp, 0, 0, tmp.width, tmp.height, x, y, w, h);
    }
    ctx.restore();
  }
}
function edDraw() {
  const cv = $('edCanvas'), ctx = cv.getContext('2d'), a = edArea(), v = ED.view;
  ctx.clearRect(0, 0, cv.width, cv.height);
  edPaint(ctx, v.k * v.r, a.x, a.y, ED.draft ? [...ED.ops, ED.draft] : ED.ops);
}
function setEdTool(t) {
  if (ED.tool === 'crop' && t !== 'crop') $('edCrop').hidden = true;
  ED.tool = t;
  for (const b of $$('#edToolRow button')) b.classList.toggle('on', b.dataset.tool === t);
  $('edColors').style.visibility = t === 'crop' || t === 'blur' ? 'hidden' : '';
  if (t === 'crop' && ED.view) edShowCrop();
}
// Crop: a frame over the picture; it applies when another tool is chosen or on Save.
let edCropBox = null;
function edShowCrop() {
  const v = ED.view;
  edCropBox = edCropBox && ED.tool === 'crop' && !$('edCrop').hidden ? edCropBox : { x: v.left + v.w * 0.08, y: v.top + v.h * 0.08, w: v.w * 0.84, h: v.h * 0.84 };
  const el = $('edCrop');
  el.style.left = edCropBox.x + 'px'; el.style.top = edCropBox.y + 'px'; el.style.width = edCropBox.w + 'px'; el.style.height = edCropBox.h + 'px';
  el.hidden = false;
}
function edApplyCrop() {
  if ($('edCrop').hidden || !edCropBox) return;
  const v = ED.view, a = edArea();
  const x = a.x + (edCropBox.x - v.left) / v.k, y = a.y + (edCropBox.y - v.top) / v.k;
  ED.ops.push({ type: 'crop', prev: ED.crop });
  ED.crop = { x: Math.max(0, x), y: Math.max(0, y), w: Math.min(a.w, edCropBox.w / v.k), h: Math.min(a.h, edCropBox.h / v.k) };
  $('edCrop').hidden = true; edCropBox = null;
  edLayout();
}
for (const b of $$('#edToolRow button')) b.onclick = () => { if (ED.tool === 'crop' && b.dataset.tool !== 'crop') edApplyCrop(); setEdTool(b.dataset.tool); };
for (const b of $$('#edColors button')) b.onclick = () => { ED.color = b.dataset.c; for (const x of $$('#edColors button')) x.classList.toggle('on', x === b); };
$('edUndo').onclick = () => {
  const o = ED.ops.pop();
  if (o && o.type === 'crop') { ED.crop = o.prev; edLayout(); } else edDraw();
};
$('edCancel').onclick = async () => {
  const v = ED.ops.length ? await sheet({ title: 'Leave the editor?', options: [{ label: 'Save without changes', value: 'orig', icon: 'download' }, { label: 'Discard the screenshot', value: 'drop', icon: 'trash', danger: true }] }) : 'orig';
  if (!v) return;
  $('editor').hidden = true;
  ED.resolve(v === 'orig' ? 'original' : null);
};
$('edSave').onclick = async () => {
  if (ED.tool === 'crop') edApplyCrop();
  const a = edArea();
  const out = document.createElement('canvas');
  out.width = Math.round(a.w); out.height = Math.round(a.h);
  edPaint(out.getContext('2d'), 1, a.x, a.y, ED.ops.filter((o) => o.type !== 'crop'));
  const blob = await new Promise((r) => out.toBlob(r, 'image/png'));
  $('editor').hidden = true;
  ED.resolve(new Uint8Array(await blob.arrayBuffer()));
};
(() => {
  const st = $('edStage');
  const toImg = (e) => { const r = st.getBoundingClientRect(), v = ED.view, a = edArea(); return [a.x + (e.clientX - r.left - v.left) / v.k, a.y + (e.clientY - r.top - v.top) / v.k]; };
  let drag = null;
  st.addEventListener('pointerdown', async (e) => {
    if (!ED.img) return;
    e.preventDefault(); st.setPointerCapture(e.pointerId);
    const width = Math.max(3, edArea().w / 220);
    if (ED.tool === 'crop') {
      const r = st.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, b = edCropBox, h = e.target.dataset && e.target.dataset.h;
      drag = { crop: h || (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h ? 'move' : null), x, y, b: { ...b } };
      return;
    }
    const [x, y] = toImg(e);
    if (ED.tool === 'text') {
      const text = await sheet({ title: 'Add text', input: '', ok: 'Add' });
      if (text) { ED.ops.push({ type: 'text', text, x, y, color: ED.color, size: Math.max(18, edArea().w / 22) }); edDraw(); }
      return;
    }
    ED.draft = ED.tool === 'pen' ? { type: 'pen', pts: [[x, y]], color: ED.color, width } : { type: ED.tool, x0: x, y0: y, x1: x, y1: y, color: ED.color, width };
    drag = { draw: true };
  });
  st.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (drag.crop) {
      const r = st.getBoundingClientRect(), v = ED.view, dx = e.clientX - r.left - drag.x, dy = e.clientY - r.top - drag.y, b = drag.b, c = edCropBox;
      if (drag.crop === 'move') { c.x = b.x + dx; c.y = b.y + dy; }
      else {
        if (drag.crop.includes('w')) { c.x = Math.min(b.x + dx, b.x + b.w - 30); c.w = b.w - (c.x - b.x); }
        if (drag.crop.includes('e')) c.w = Math.max(30, b.w + dx);
        if (drag.crop.includes('n')) { c.y = Math.min(b.y + dy, b.y + b.h - 30); c.h = b.h - (c.y - b.y); }
        if (drag.crop.includes('s')) c.h = Math.max(30, b.h + dy);
      }
      c.w = Math.min(c.w, v.w); c.h = Math.min(c.h, v.h);
      c.x = Math.max(v.left, Math.min(c.x, v.left + v.w - c.w)); c.y = Math.max(v.top, Math.min(c.y, v.top + v.h - c.h));
      const el = $('edCrop'); el.style.left = c.x + 'px'; el.style.top = c.y + 'px'; el.style.width = c.w + 'px'; el.style.height = c.h + 'px';
      return;
    }
    const [x, y] = toImg(e), d = ED.draft;
    if (!d) return;
    if (d.type === 'pen') d.pts.push([x, y]); else { d.x1 = x; d.y1 = y; }
    edDraw();
  });
  const up = () => {
    if (drag && drag.draw && ED.draft) {
      const d = ED.draft;
      const big = d.type === 'pen' ? d.pts.length > 1 : Math.hypot(d.x1 - d.x0, d.y1 - d.y0) > 6;
      if (big) ED.ops.push(d);
      ED.draft = null; edDraw();
    }
    drag = null;
  };
  st.addEventListener('pointerup', up);
  st.addEventListener('pointercancel', up);
  window.addEventListener('resize', () => { if (!$('editor').hidden) edLayout(); });
})();

/* ═══════════════════════════ files ═══════════════════════════ */

let cwd = '';
const FS_ERR = { 'access denied': "You don't have permission to open this folder", 'not found': 'Not found', 'no file access': 'File access is off on that phone.\nOpen PC Remote there → Make this phone controllable → Allow file access.' };
enterHooks.files = (from) => loadDir(from === 'device' ? cwd : cwd);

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
  if (xferBusy) { toast('Another transfer is running'); return; }
  if (!(await sheet({ title: f.name, text: `${fmtSize(f.size)}\nDownload this file to your phone?`, ok: 'Download' }))) return;
  if (!native() && f.size > 300 * 1048576) { toast('Files over 300 MB need the installed app'); return; }
  xferBusy = true; xferCancelled = false;
  const c = conn, FS = plugin('Filesystem');
  let target = null, parts = [], got = 0, first = true, st = null;
  try {
    st = await openStream(c, { t: 'dl', path: f.path });
    const head = st.head;
    xferShow(f.name, 0, head.size);
    if (FS) {
      for (const directory of ['DOCUMENTS', 'DATA']) {      // public Documents first, app storage otherwise
        try { await FS.writeFile({ path: `PCRemote/${f.name}`, data: '', directory, recursive: true }); target = { path: `PCRemote/${f.name}`, directory }; break; } catch (_) {}
      }
      if (!target) throw new Error('storage');
    }
    for (;;) {
      if (xferCancelled) { st.cancel(); throw new Error('cancelled'); }
      const { last, data } = await st.next();
      if (FS) { if (first) await FS.writeFile({ ...target, data: b64(data) }); else await FS.appendFile({ ...target, data: b64(data) }); first = false; }
      else parts.push(data);
      got += data.byteLength;
      xferShow(f.name, got, head.size);
      if (last) break;
      st.ack();
    }
    if (FS) {
      const where = target.directory === 'DOCUMENTS' ? 'Saved to Documents/PCRemote' : 'Saved inside the app';
      if (await sheet({ title: 'Download complete', text: `${f.name}\n${where}`, ok: 'Open or share', cancel: 'Done' })) {
        try { const { uri } = await FS.getUri(target); await plugin('Share').share({ title: f.name, files: [uri] }); } catch (_) {}
      }
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(parts)); a.download = f.name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 15000);
      toast('Downloaded ' + f.name);
    }
  } catch (e) {
    if (target && FS) FS.deleteFile(target).catch(() => {});
    toast(e.message === 'cancelled' ? 'Cancelled' : e.message === 'storage' ? 'No permission to save on this phone' : e.message === 'no file access' ? 'Turn on file access on that phone first' : 'Download failed');
  } finally { if (st) st.close(); xferBusy = false; $('xfer').hidden = true; }
}
$('upBtn').onclick = () => $('upInput').click();
$('upInput').onchange = async (e) => {
  const files = [...e.target.files];
  e.target.value = '';
  if (!files.length || !cwd) return;
  if (xferBusy) { toast('Another transfer is running'); return; }
  xferBusy = true; xferCancelled = false;
  let ok = 0;
  const dir = cwd;
  for (const file of files) {
    const ul = Math.random().toString(36).slice(2);
    try {
      xferShow(file.name, 0, file.size);
      await rq({ t: 'ul.start', ul, dir, name: file.name, size: file.size });
      let off = 0;
      do {
        if (xferCancelled) { conn && conn.send({ t: 'ul.cancel', ul }); throw new Error('cancelled'); }
        const buf = new Uint8Array(await file.slice(off, off + 262144).arrayBuffer());
        off += buf.byteLength;
        await rq({ t: 'ul.chunk', ul, last: off >= file.size }, buf, 60000);
        xferShow(file.name, off, file.size);
      } while (off < file.size);
      ok++;
    } catch (e) {
      toast(e.message === 'cancelled' ? 'Cancelled' : `Could not send ${file.name}`);
      if (e.message === 'cancelled' || !conn) break;
    }
  }
  xferBusy = false; $('xfer').hidden = true;
  if (ok) { toast(ok === 1 ? 'File sent' : `${ok} files sent`); if (currentView === 'files' && cwd === dir) loadDir(dir); }
};

/* ═══════════════════════════ clipboard ═══════════════════════════ */

let clipValue = '';
async function clipLoad() {
  const box = $('clipPc');
  try {
    clipValue = (await rq({ t: 'clip.get' })).text || '';
    box.textContent = clipValue || 'Nothing copied on the device';
    box.classList.toggle('dim', !clipValue);
  } catch (_) { box.textContent = 'Could not read the clipboard'; box.classList.add('dim'); }
}
enterHooks.clip = () => {
  const hist = caps.includes('cliphist');
  $('clipHistSec').hidden = !hist;
  $('clipOldSec').hidden = hist || !caps.includes('clipboard');
  $('clipBar').hidden = true; clipSel = null; $('v-clip').classList.remove('barred');
  $('clipText').previousElementSibling.classList.toggle('first', !hist && !caps.includes('clipboard'));
  if (hist) { clipHistLoad(); return; }
  const canRead = caps.includes('clipboard');
  $('clipText').previousElementSibling.classList.toggle('first', !canRead);
  if (canRead) clipLoad();
};
$('clipRefresh').onclick = clipLoad;
$('clipCopy').onclick = async () => {
  if (!clipValue) { toast('Nothing to copy'); return; }
  try { await navigator.clipboard.writeText(clipValue); toast('Copied to this phone'); } catch (_) {
    const r = document.createRange(); r.selectNodeContents($('clipPc'));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    toast(document.execCommand('copy') ? 'Copied to this phone' : 'Text selected — tap Copy');
  }
};
$('clipSend').onclick = async () => {
  const text = $('clipText').value;
  if (!text) { toast('Type something first'); return; }
  try { await rq({ t: 'clip.set', text }); toast('Sent — paste it on the device'); $('clipText').value = ''; if (caps.includes('cliphist')) setTimeout(clipHistLoad, 700); else if (caps.includes('clipboard')) clipLoad(); } catch (_) { toast('Could not send'); }
};

/* ═══════════════════════════ running apps ═══════════════════════════ */

let procs = [];
function renderProcs() {
  const q = $('procSearch').value.trim().toLowerCase();
  const list = $('procList');
  list.textContent = '';
  const shown = procs.filter((p) => !q || p.name.toLowerCase().includes(q));
  if (!shown.length) { list.innerHTML = '<div class="empty">Nothing found</div>'; return; }
  for (const p of shown.slice(0, 200)) {
    const row = document.createElement('button');
    row.type = 'button'; row.className = 'frow';
    const ic = document.createElement('span'); ic.className = 'fi'; ic.innerHTML = icon('apps');
    const mid = document.createElement('span');
    const name = document.createElement('b'); name.textContent = p.name.replace(/\.exe$/i, '');
    const sub = document.createElement('small'); sub.textContent = p.count > 1 ? `${p.count} processes` : `PID ${p.pid}`;
    mid.append(name, sub);
    const em = document.createElement('em'); em.textContent = fmtSize(p.mem * 1024);
    row.append(ic, mid, em);
    row.onclick = async () => {
      if (!(await sheet({ title: `Close ${name.textContent}?`, text: 'It will be force-closed and unsaved work will be lost.' + (p.count > 1 ? `\nAll ${p.count} of its processes will stop.` : ''), ok: 'Force close', danger: true }))) return;
      try { await rq({ t: 'kill', pid: p.pid, name: p.name }); toast('Closed'); setTimeout(loadProcs, 600); } catch (_) { toast('Could not close it'); }
    };
    list.append(row);
  }
}
async function loadProcs() {
  if (!procs.length) $('procList').innerHTML = '<div class="empty">Loading…</div>';
  try { procs = (await rq({ t: 'ps' })).procs || []; renderProcs(); } catch (_) { $('procList').innerHTML = '<div class="empty">Could not load the list</div>'; }
}
enterHooks.procs = loadProcs;
$('procRefresh').onclick = loadProcs;
$('procSearch').oninput = renderProcs;

/* ═══════════════════════════ command line ═══════════════════════════ */

$('termForm').onsubmit = async (e) => {
  e.preventDefault();
  const cmd = $('termCmd').value.trim();
  if (!cmd) return;
  $('termCmd').value = '';
  const out = $('termOut');
  const add = (text, cls) => { const s = document.createElement('span'); if (cls) s.className = cls; s.textContent = text; out.append(s); out.scrollTop = out.scrollHeight; };
  add(`\n› ${cmd}\n`, 'cmd');
  try {
    const r = await rq({ t: 'run', cmd }, null, 40000);
    add(r.out || '');
    if (r.code) add(`(exit code ${r.code})\n`, 'bad');
  } catch (err) { add(err.message === 'timeout' ? 'No reply in time\n' : 'Could not run it\n', 'bad'); }
};

/* ═══════════════════════════ settings & notifications ═══════════════════════════ */

async function syncWatch() {
  const W = plugin('Watch');
  if (!W) return;
  try {
    const pcs = devices.filter((d) => d.kind === 'pc');
    if (pcs.length && store.get('notify', true)) {
      const names = {};
      for (const d of pcs) names[(await deriveKeys(d.code)).topic] = d.name || 'Your PC';
      await W.start({ topics: Object.keys(names).join(','), names: JSON.stringify(names), base: pcs[0].rendezvous || DEFAULT_RENDEZVOUS });
    } else await W.stop();
  } catch (e) {
    if (store.get('notify', true)) { store.set('notify', false); $('setNotify').checked = false; toast('Notifications are not allowed'); }
  }
}
enterHooks.settings = () => {
  $('setNotify').checked = store.get('notify', true);
  $('notifyGroup').hidden = !native();
  $('setQuality').value = store.get('quality', 'auto');
  $('setHaptics').checked = store.get('haptics', false);
  $('setEditShots').checked = store.get('editShots', true);
  $('setSmooth').checked = store.get('smooth', true);
  $('setFps').value = String(store.get('fps', 30));
  $('setStats').checked = store.get('stats', false);
  $('setLock').checked = store.get('lock', false);
  $('lockGroup').hidden = !native();
  showFolderSetting();
  applyTheme(false); applyAccent();
};
$('setNotify').onchange = (e) => { store.set('notify', e.target.checked); syncWatch(); };
$('setBattery').onclick = () => { const W = plugin('Watch'); W && W.batteryExemption().catch(() => {}); };
$('setQuality').onchange = (e) => store.set('quality', e.target.value);
$('setHaptics').onchange = (e) => { store.set('haptics', e.target.checked); buzz(12); };
$('setEditShots').onchange = (e) => store.set('editShots', e.target.checked);
$('setSmooth').onchange = (e) => { store.set('smooth', e.target.checked); VID.failed = false; };
$('setFps').onchange = (e) => store.set('fps', +e.target.value);
$('setStats').onchange = (e) => store.set('stats', e.target.checked);
$('setLock').onchange = async (e) => {
  const want = e.target.checked;
  const H = plugin('Host');
  try {
    const r = H ? await H.authenticate({ reason: want ? 'Confirm to turn the lock on' : 'Confirm to turn the lock off' }) : {};
    if (want && r && r.available === false) { e.target.checked = false; toast('Set up a screen lock on this phone first', 3500); return; }
    store.set('lock', want);
  } catch (_) { e.target.checked = !want; toast('Could not confirm — nothing changed'); }
};

/* app lock: ask for fingerprint / screen lock when the app is opened or brought back */
let hiddenAt = 0, unlocking = false;
async function unlock() {
  const H = plugin('Host');
  if (!H || unlocking) return;
  unlocking = true;
  try { await H.authenticate({ reason: 'Unlock PC Remote' }); $('lock').hidden = true; } catch (_) {}
  unlocking = false;
}
function lockNow() { if (store.get('lock', false) && plugin('Host')) { $('lock').hidden = false; unlock(); } }
$('unlockBtn').onclick = unlock;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') hiddenAt = Date.now();
  else if (hiddenAt && Date.now() - hiddenAt > 30000 && $('lock').hidden) lockNow();
});

/* first-run introduction */
function showIntro() {
  const track = $('introTrack'), dots = [...$('introDots').children];
  let page = 0;
  const sync = () => { dots.forEach((d, i) => d.classList.toggle('on', i === page)); $('introNext').textContent = page === dots.length - 1 ? 'Get started' : 'Continue'; };
  const done = () => { store.set('introduced', true); $('intro').hidden = true; };
  track.onscroll = () => { const p = Math.round(track.scrollLeft / track.clientWidth); if (p !== page) { page = p; sync(); } };
  $('introNext').onclick = () => { if (page >= dots.length - 1) done(); else track.scrollTo({ left: (page + 1) * track.clientWidth, behavior: 'smooth' }); };
  $('introSkip').onclick = done;
  $('intro').hidden = false; track.scrollLeft = 0; sync();
}

/* ═══════════════════════════ add device ═══════════════════════════ */

const codeInput = $('codeInput');
$$('#kindSeg button').forEach((b, i) => {
  b.onclick = () => { segSet($('kindSeg'), i); $('stepsPc').hidden = i !== 0; $('stepsAndroid').hidden = i !== 1; };
});
enterHooks.add = (from) => { if (from !== 'scan') { segSet($('kindSeg'), 0); $('stepsPc').hidden = false; $('stepsAndroid').hidden = true; codeInput.value = ''; $('pairBtn').disabled = true; $('pairErr').hidden = true; } };
codeInput.addEventListener('input', () => {
  const raw = codeInput.value;
  $('pairErr').hidden = true;
  if (/^pcremote:/i.test(raw.trim())) { $('pairBtn').disabled = !parsePairing(raw); return; }
  codeInput.value = formatCode(raw);
  $('pairBtn').disabled = normalizeCode(raw).length !== 16;
});
async function pairWith(text) {
  const p = parsePairing(text);
  const fail = (msg) => { $('pairErr').textContent = msg; $('pairErr').hidden = false; $('pairBtn').disabled = false; $('pairBtn').textContent = 'Connect'; return false; };
  if (!p) return fail('That code is not valid. It has 16 characters.');
  if (devices.some((d) => d.code === p.code)) return fail('This device is already in your list.');
  $('pairBtn').disabled = true; $('pairBtn').textContent = 'Looking for the device…'; $('pairErr').hidden = true;
  const cand = { id: 'd' + Date.now().toString(36), kind: p.kind, code: p.code, name: p.name, lan: p.lan, tunnel: '', rendezvous: p.rendezvous, lastSeen: Date.now() };
  try {
    const c = await connect(cand);
    c.on('approval', () => { $('pairBtn').textContent = 'Choose Yes on the PC…'; toast('PC Remote is asking on the PC — choose Yes there', 5000); });
    const hi = await sayHi(c, false);                // the PC asks now, while you are next to it
    if (hi.denied) { c.close(); return fail(hi.why === 'not allowed' ? 'The PC did not allow this phone. Try again and choose Yes on the PC.' : "Couldn't finish connecting. Try again."); }
    try { const r = await c.request({ t: 'info' }, null, 6000); if (r.kind) cand.kind = r.kind; } catch (_) {}
    if (c.pcName) cand.name = c.pcName;
    c.close();
  } catch (e) {
    return fail(e.badCode ? "The code doesn't match. Check it against the one shown on the device." : "Couldn't find the device. Make sure PC Remote is running on it and both are online.");
  }
  $('pairBtn').textContent = 'Connect';
  devices.push(cand); saveDevices();
  presence.set(cand.id, 'on');
  syncWatch();
  toast(`${cand.name || 'Device'} added`);
  history.back();
  return true;
}
$('pairBtn').onclick = () => pairWith(codeInput.value);
codeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !$('pairBtn').disabled) pairWith(codeInput.value); });

let scanStream = null, scanRaf = 0;
leaveHooks.scan = () => {
  cancelAnimationFrame(scanRaf);
  if (scanStream) { scanStream.getTracks().forEach((t) => t.stop()); scanStream = null; }
  $('scanVideo').srcObject = null;
};
$('scanClose').onclick = () => history.back();
$('scanBtn').onclick = async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('The camera is not available — type the code instead'); return; }
  try {
    if (!window.jsQR) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'vendor/jsQR.js'; s.onload = res; s.onerror = rej; document.head.append(s); });
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } }, audio: false });
  } catch (_) { toast('Could not open the camera — allow access or type the code', 4000); return; }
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
      setTimeout(() => pairWith(data), 80);
    }
  };
  scanRaf = requestAnimationFrame(tick);
};

/* ═══════════════════════════ this phone as a controlled device ═══════════════════════════ */

const MOCK_HOST = new URLSearchParams(location.search).has('mockhost');
const mockHost = { running: false, async requestSound() {}, async status() { return { accessibility: true, sound: false, soundPossible: true, running: this.running, code: 'K7QM-2XPA-9RTD-W4HN', name: 'Galaxy A54', lan: ['192.168.1.24:47700'], clients: 0 }; }, async start() { this.running = true; }, async stop() { this.running = false; }, async openAccessibility() {} };
const hostApi = () => plugin('Host') || (MOCK_HOST ? mockHost : null);
let hostTimer = 0, hostQrFor = '';
async function hostRefresh() {
  const H = hostApi();
  $('hostUnsupported').hidden = !!H;
  if (!H) return;
  let st;
  try { st = await H.status(); } catch (_) { return; }
  $('hostSetup').hidden = st.running;
  $('hostLive').hidden = !st.running;
  const acc = $('hostAccState'), run = $('hostRunState');
  const ss = $('hostSoundState');
  $('hostSound').hidden = st.soundPossible === false;
  ss.className = 'state ' + (st.sound ? 'ok' : '');
  ss.innerHTML = st.sound ? icon('check') + 'On' : 'Allow';
  const fs = $('hostFilesState');
  fs.className = 'state ' + (st.files ? 'ok' : '');
  fs.innerHTML = st.files ? icon('check') + 'On' : 'Allow';
  acc.className = 'state ' + (st.accessibility ? 'ok' : 'go');
  acc.innerHTML = st.accessibility ? icon('check') + 'On' : 'Turn on';
  run.className = 'state ' + (st.accessibility ? 'go' : '');
  run.textContent = 'Start';
  if (st.running) {
    const link = `pcremote://pair?k=android&c=${st.code}&n=${encodeURIComponent(st.name || 'Phone')}&h=${(st.lan || []).join(',')}`;
    if (hostQrFor !== link && window.qrcode) {
      hostQrFor = link;
      const q = window.qrcode(0, 'M'); q.addData(link); q.make();
      $('hostQr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    }
    $('hostCode').textContent = st.code;
    $('hostStatus').textContent = st.clients ? 'Your main phone is connected' : 'Waiting for your main phone';
    $('hostAddr').textContent = (st.lan || []).length ? 'On Wi-Fi at ' + st.lan[0] : 'Not connected to Wi-Fi';
  }
}
enterHooks.host = () => { hostQrFor = ''; hostRefresh(); clearInterval(hostTimer); hostTimer = setInterval(hostRefresh, 1500); };
leaveHooks.host = () => clearInterval(hostTimer);
$('hostAcc').onclick = async () => {
  const H = hostApi(); if (!H) return;
  const st = await H.status().catch(() => ({}));
  if (st.accessibility) { toast('Already on'); return; }
  const v = await sheet({ title: 'Allow control', text: 'In Accessibility settings open "Installed apps" (or "Downloaded apps"), choose PC Remote and switch it on.', options: [
    { label: 'Open Accessibility settings', value: 'open', icon: 'arrow' },
    { label: 'It says "Restricted setting"', value: 'restricted', icon: 'lock' }] });
  if (v === 'open') H.openAccessibility().catch(() => {});
  else if (v === 'restricted') {
    const ok = await sheet({ title: 'Unlock the restricted setting', text: 'Android blocks this for apps installed from a file until you allow it once:\n\n1. Tap "Open App info" below.\n2. Tap the ⋮ menu in the top-right corner.\n3. Choose "Allow restricted settings" and confirm.\n4. Come back here and tap "Allow control" again.\n\nNo ⋮ menu? First try to switch PC Remote on in Accessibility once, so the warning appears, then look again.', ok: 'Open App info', cancel: 'Close' });
    if (ok) H.openAppInfo().catch(() => {});
  }
};
$('hostSound').onclick = async () => {
  const H = hostApi(); if (!H) return;
  const st = await H.status().catch(() => ({}));
  if (st.sound) { toast('Already allowed'); return; }
  await H.requestSound().catch(() => toast('Sound was not allowed'));
  const after = await H.status().catch(() => ({}));
  if (after.sound && after.running) toast('Stop and start sharing once so the sound can be used', 4000);
  hostRefresh();
};
$('hostFiles').onclick = async () => {
  const H = hostApi(); if (!H) return;
  const st = await H.status().catch(() => ({}));
  if (st.files) { toast('Already allowed'); return; }
  H.requestFiles().catch(() => toast('Could not open the permission screen'));
};
$('hostStart').onclick = async () => {
  const H = hostApi(); if (!H) return;
  const st = await H.status().catch(() => ({}));
  if (!st.accessibility) { toast('Do step 1 first'); return; }
  try { await H.start(); hostRefresh(); } catch (e) { toast('Sharing was not started'); }
};
$('hostStop').onclick = async () => { const H = hostApi(); if (H) { await H.stop().catch(() => {}); hostRefresh(); } };
$('hostBattery').onclick = () => { const W = plugin('Watch'); W && W.batteryExemption().catch(() => {}); };

/* ═══════════════════════════ start ═══════════════════════════ */

history.replaceState({ view: 'home', depth: 0 }, '');
render('home');
syncWatch();
if (!store.get('introduced', false) && !devices.length) showIntro();
lockNow();
// Test hook for automated checks.
window.__pcr = { pairWith, go, state: () => ({ status, view: currentView, devices, S, caps, depth: navDepth }) };
