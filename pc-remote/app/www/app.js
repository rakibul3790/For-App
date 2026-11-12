import { connect, parsePairing, formatCode, normalizeCode, deriveKeys, fetchAnnounce, DEFAULT_RENDEZVOUS } from './conn.js';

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
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}
const buzz = (ms = 10) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };

// Bottom sheet. Resolves true/false, the chosen option's value, or the typed text.
function sheet({ title, text = '', ok = 'OK', cancel = 'Cancel', danger = false, options = null, input = null }) {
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
applyTheme(false);

/* ═══════════════════════════ navigation ═══════════════════════════ */

const VIEWS = ['home', 'add', 'scan', 'device', 'screen', 'files', 'clip', 'procs', 'term', 'settings', 'host'];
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
  const online = s === 'lan' || s === 'remote';
  el.className = 'status ' + (online ? 'on' : s === 'connecting' ? 'busy' : '');
  el.lastElementChild.textContent = { connecting: 'Connecting…', lan: 'Connected · Wi-Fi', remote: 'Connected · Internet', offline: 'Offline', badcode: 'Code changed', idle: '' }[s];
  $('online').hidden = !online;
  $('connecting').hidden = s !== 'connecting';
  $('offline').hidden = !(s === 'offline' || s === 'badcode');
  if (s === 'badcode') {
    $('offTitle').textContent = 'The pairing code changed';
    $('offText').textContent = 'A new code was generated on that device. Remove it here and add it again.';
  } else if (s === 'offline' && cur) {
    $('offTitle').textContent = "Can't reach " + (cur.name || 'this device');
    $('offText').textContent = (cur.kind === 'android'
      ? 'Make sure sharing is started on that phone and both phones are on the same Wi-Fi.'
      : 'It may be off or asleep, or not connected to the internet.') + (cur.lastSeen ? '\nLast seen ' + fmtAgo(cur.lastSeen) + '.' : '');
  }
}

function dropConn() {
  clearTimeout(retryTimer);
  if (conn) { const c = conn; conn = null; c.onclose = null; c.close(); }
  info = null; status = 'idle';
}

async function connectNow() {
  if (!cur || status === 'connecting' || conn) return;
  clearTimeout(retryTimer);
  const dev = cur;
  setStatus('connecting');
  try {
    const c = await connect(dev, () => saveDevices());
    if (cur !== dev || !['device'].includes(currentView)) { c.close(); status = 'idle'; return; }
    conn = c;
    if (c.pcName && !dev.renamed && c.pcName !== dev.name) { dev.name = c.pcName; saveDevices(); $('devName').textContent = dev.name; }
    presence.set(dev.id, 'on'); dev.lastSeen = Date.now(); saveDevices();
    c.onclose = () => {
      if (conn !== c) return;
      conn = null; info = null;
      if (currentView !== 'device' && VIEWS.indexOf(currentView) > 2 && currentView !== 'settings' && currentView !== 'host') {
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
    if (first) applyCaps();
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
  $$('#secTools [data-cap]').forEach((b) => { b.hidden = !caps.includes(b.dataset.cap); if (!b.hidden) tools++; });
  $('secTools').hidden = tools === 0;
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
  if (from === 'home') { info = null; caps = []; $('stats').innerHTML = ''; $('osLine').textContent = ''; const cv = $('thumb'); cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); $('heroBtn').classList.toggle('tall', isAndroid()); }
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
function qualityNow() {
  let q = store.get('quality', 'auto');
  if (q === 'auto') q = conn && conn.via === 'lan' ? (isAndroid() ? 'mid' : 'high') : 'mid';
  return (isAndroid() ? QUALITY_PHONE : QUALITY)[q] || QUALITY.mid;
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
    $('fps').textContent = `${Math.round((S.frames * 1000) / (now - S.fpsT))} fps · ${conn && conn.via === 'lan' ? 'Wi-Fi' : 'Internet'}`;
    S.frames = 0; S.fpsT = now;
  }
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
  $('modeBtn').innerHTML = icon(mode === 'touch' ? 'touch' : 'pad');
  if (announce) showHint(mode === 'touch' ? 'Touch: tap where you want to click. Hold for right-click, hold then drag to drag.' : 'Trackpad: slide to move the pointer, tap to click. Two fingers scroll.', 4200);
}
enterHooks.screen = () => {
  if (!conn) { history.back(); return; }
  const android = isAndroid();
  S.z = 1; S.fw = 0; S.frames = 0; S.fpsT = performance.now(); S.mods.clear(); syncMods();
  scr.width = scr.height = 0;
  $('scrLoading').hidden = false; $('fps').textContent = ''; $('hint').hidden = true;
  $('keysPanel').hidden = true; $('keysBtn').classList.remove('on');
  $$('#scrBar [data-pc]').forEach((b) => { b.hidden = android; });
  $$('#scrBar [data-android]').forEach((b) => { b.hidden = !android; });
  setMode(S.mode, false);
  conn.on('frame', onFrame);
  conn.on('cur', (m) => { S.cx = m.cx; S.cy = m.cy; placeCursor(); followCursor(); });
  requestStream();
  const key = android ? 'hintedPhone' : 'hinted';
  if (!store.get(key, false)) { store.set(key, true); setTimeout(() => (android ? showHint('Touch the picture exactly as you would touch that phone. Swipes are sent when you lift your finger.', 5000) : setMode(S.mode, true)), 700); }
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
const A = { strokes: new Map(), t0: 0, done: [] };
function androidDown(e, x, y) {
  if (A.strokes.size === 0) { A.t0 = performance.now(); A.done = []; }
  const dot = document.createElement('i');
  dot.className = 'trail'; dot.style.left = x + 'px'; dot.style.top = y + 'px';
  $('ripples').append(dot);
  A.strokes.set(e.pointerId, { pts: [toNorm(x, y)], px: [[x, y]], start: performance.now() - A.t0, moved: false, dot });
}
function androidMove(e, x, y) {
  const s = A.strokes.get(e.pointerId);
  if (!s) return;
  const [lx, ly] = s.px[s.px.length - 1];
  if (Math.hypot(x - lx, y - ly) < 6) return;
  if (Math.hypot(x - s.px[0][0], y - s.px[0][1]) > 10) s.moved = true;
  s.px.push([x, y]); s.pts.push(toNorm(x, y));
  s.dot.style.left = x + 'px'; s.dot.style.top = y + 'px';
}
function androidUp(e, cancelled) {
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

/* ── keyboard ── */

const SENT = '    ';              // filler so Backspace always has something to delete
let kbPrev = SENT, composing = false;
function kbReset() { kb.value = SENT; kbPrev = SENT; try { kb.setSelectionRange(SENT.length, SENT.length); } catch (_) {} }
function syncMods() { for (const b of $$('.k.mod')) b.classList.toggle('on', S.mods.has(b.dataset.mod)); }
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
  if (b && conn) { conn.send({ t: 'key', k: b.dataset.nav }); buzz(8); }
});
$('modeBtn').onclick = () => setMode(S.mode === 'touch' ? 'pad' : 'touch', true);
$('rclickBtn').onclick = () => { click('r'); buzz(18); };
$('moreBtn').onclick = async () => {
  const q = store.get('quality', 'auto');
  const opts = isAndroid()
    ? [{ label: 'Notifications', value: 'k:notifications', icon: 'bell' }, { label: 'Quick settings', value: 'k:quicksettings', icon: 'gear' }, { label: 'Lock screen', value: 'k:lock', icon: 'lock' }, { label: 'Wake screen', value: 'k:wake', icon: 'wake' }]
    : [{ label: 'Fit to screen', value: 'fit', icon: 'expand' }, { label: 'Double click', value: 'dbl', icon: 'cursor' }];
  const n = info && info.displays ? info.displays.length : 1;
  if (n > 1 && !isAndroid()) opts.unshift({ label: `Next monitor (${((S.display + 1) % n) + 1} of ${n})`, value: 'display', icon: 'pc' });
  opts.push({ label: 'Quality: Data saver', value: 'low', icon: 'bolt', selected: q === 'low' }, { label: 'Quality: Balanced', value: 'mid', icon: 'bolt', selected: q === 'mid' }, { label: 'Quality: Sharp', value: 'high', icon: 'bolt', selected: q === 'high' });
  const v = await sheet({ title: 'More', options: opts });
  if (!v) return;
  if (v.startsWith('k:')) conn && conn.send({ t: 'key', k: v.slice(2) });
  else if (v === 'fit') { S.z = 1; layout(); }
  else if (v === 'dbl') click('l', 2);
  else if (v === 'display') { S.display = (S.display + 1) % n; S.z = 1; requestStream(); }
  else { store.set('quality', v); $('setQuality').value = v; requestStream(); }
};

/* ═══════════════════════════ files ═══════════════════════════ */

let cwd = '';
const FS_ERR = { 'access denied': "You don't have permission to open this folder", 'not found': 'Not found' };
async function loadDir(path) {
  const list = $('fileList');
  list.innerHTML = '<div class="empty">Loading…</div>';
  let r;
  try { r = await rq({ t: 'ls', path }); } catch (e) { list.innerHTML = `<div class="empty">${FS_ERR[e.message] || 'Could not open this folder'}</div>`; return; }
  cwd = r.path;
  $('upBtn').disabled = !cwd;
  const crumbs = $('crumbs');
  crumbs.textContent = '';
  const addCrumb = (label, p) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => loadDir(p); crumbs.append(b); };
  addCrumb('This PC', '');
  if (cwd) {
    const win = cwd.includes('\\');
    let acc = '';
    cwd.split(win ? '\\' : '/').filter(Boolean).forEach((part, i) => {
      acc = win ? (i === 0 ? part + '\\' : acc + (acc.endsWith('\\') ? '' : '\\') + part) : acc + '/' + part;
      addCrumb(part, acc);
    });
  }
  crumbs.scrollLeft = 1e6;
  list.textContent = '';
  if (!r.entries.length) { list.innerHTML = '<div class="empty">This folder is empty</div>'; return; }
  r.entries.forEach((f, n) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'frow' + (f.kind === 'drive' ? ' drive' : f.dir ? ' dir' : '') + (n < 14 ? ' rise' : '');
    row.style.setProperty('--n', Math.min(n, 14) * 0.5);
    const ic = document.createElement('span'); ic.className = 'fi'; ic.innerHTML = icon(f.kind === 'drive' ? 'drive' : f.dir ? 'folder' : 'file');
    const mid = document.createElement('span');
    const name = document.createElement('b'); name.textContent = f.name;
    const sub = document.createElement('small');
    sub.textContent = f.kind === 'drive' ? 'Drive' : f.dir ? 'Folder' : new Date(f.mtime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    mid.append(name, sub);
    row.append(ic, mid);
    if (!f.dir) { const em = document.createElement('em'); em.textContent = fmtSize(f.size); row.append(em); }
    row.onclick = () => (f.dir ? loadDir(f.path) : askDownload(f));
    list.append(row);
  });
  list.scrollTop = 0;
}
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
  let target = null, parts = [], got = 0, first = true;
  try {
    const head = await rq({ t: 'dl', path: f.path });
    xferShow(f.name, 0, head.size);
    if (FS) {
      for (const directory of ['DOCUMENTS', 'DATA']) {      // public Documents first, app storage otherwise
        try { await FS.writeFile({ path: `PCRemote/${f.name}`, data: '', directory, recursive: true }); target = { path: `PCRemote/${f.name}`, directory }; break; } catch (_) {}
      }
      if (!target) throw new Error('storage');
    }
    await new Promise((resolve, reject) => {
      c.on('dl.chunk', async (m, payload) => {
        if (m.dl !== head.dl) return;
        try {
          if (m.err) throw new Error(m.err);
          if (xferCancelled) { c.send({ t: 'dl.ack', dl: head.dl, cancel: true }); throw new Error('cancelled'); }
          if (FS) { if (first) await FS.writeFile({ ...target, data: b64(payload) }); else await FS.appendFile({ ...target, data: b64(payload) }); first = false; }
          else parts.push(payload.slice());
          got += payload.byteLength;
          xferShow(f.name, got, head.size);
          if (m.last) resolve(); else c.send({ t: 'dl.ack', dl: head.dl });
        } catch (e) { reject(e); }
      });
      const prevClose = c.onclose;
      c.onclose = () => { reject(new Error('disconnected')); prevClose && prevClose(); };
    });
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
    toast(e.message === 'cancelled' ? 'Cancelled' : e.message === 'storage' ? 'No permission to save on this phone' : 'Download failed');
  } finally { c.on('dl.chunk', null); xferBusy = false; $('xfer').hidden = true; }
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
enterHooks.clip = clipLoad;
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
  try { await rq({ t: 'clip.set', text }); toast('Sent — paste it on the device'); clipLoad(); } catch (_) { toast('Could not send'); }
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
  applyTheme(false);
};
$('setNotify').onchange = (e) => { store.set('notify', e.target.checked); syncWatch(); };
$('setBattery').onclick = () => { const W = plugin('Watch'); W && W.batteryExemption().catch(() => {}); };
$('setQuality').onchange = (e) => store.set('quality', e.target.value);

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
const mockHost = { running: false, async status() { return { accessibility: true, running: this.running, code: 'K7QM-2XPA-9RTD-W4HN', name: 'Galaxy A54', lan: ['192.168.1.24:47700'], clients: 0 }; }, async start() { this.running = true; }, async stop() { this.running = false; }, async openAccessibility() {} };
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
  if (await sheet({ title: 'Allow control', text: 'On the next screen, open "Installed apps" (or "Downloaded apps"), choose PC Remote and switch it on.\n\nIf Android says the setting is restricted: open App info for PC Remote, tap the ⋮ menu and choose "Allow restricted settings", then try again.', ok: 'Open settings' })) H.openAccessibility().catch(() => {});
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
// Test hook for automated checks.
window.__pcr = { pairWith, go, state: () => ({ status, view: currentView, devices, S }) };
