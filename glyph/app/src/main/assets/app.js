'use strict';

const $ = (s) => document.querySelector(s);
const N = window.Native || null;

/* ================================================================== settings */
const DEFAULTS = { theme: 'ink', fs: 13, wrap: false, gutter: true };
const S = Object.assign({}, DEFAULTS, readJSON('glyph.settings', {}));
function readJSON(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
function persist() { try { localStorage.setItem('glyph.settings', JSON.stringify(S)); } catch (e) { /* storage off */ } }

const THEMES = {
  ink: { label: 'Ink', bg: '#141311', light: false, sw: ['#141311', '#ff8a5b', '#c5d38a', '#ece6d8'] },
  paper: { label: 'Paper', bg: '#f3efe5', light: true, sw: ['#f3efe5', '#b23a0e', '#4b6810', '#1c1b18'] },
  graphite: { label: 'Graphite', bg: '#0f1113', light: false, sw: ['#0f1113', '#ff7aa8', '#a6e3a1', '#d9dee3'] },
};

/* ================================================================== languages */
const EXT = {
  js: 'javascript', mjs: 'javascript', cjs: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript', mts: 'typescript', cts: 'typescript',
  py: 'python', pyw: 'python', pyi: 'python', rb: 'ruby', php: 'php', java: 'java', kt: 'kotlin', kts: 'kotlin', gradle: 'gradle', groovy: 'groovy',
  swift: 'swift', go: 'go', rs: 'rust', c: 'c', h: 'c', cpp: 'cpp', cc: 'cpp', cxx: 'cpp', hpp: 'cpp', hh: 'cpp', hxx: 'cpp', ino: 'arduino',
  cs: 'csharp', m: 'objectivec', mm: 'objectivec', dart: 'dart', scala: 'scala', sc: 'scala', lua: 'lua', pl: 'perl', pm: 'perl', r: 'r',
  sh: 'bash', bash: 'bash', zsh: 'bash', fish: 'bash', ksh: 'bash', env: 'bash', ps1: 'powershell', psm1: 'powershell', psd1: 'powershell',
  bat: 'dos', cmd: 'dos', html: 'xml', htm: 'xml', xhtml: 'xml', xml: 'xml', svg: 'xml', plist: 'xml', xsd: 'xml', xsl: 'xml', xaml: 'xml',
  csproj: 'xml', vue: 'xml', svelte: 'xml', astro: 'xml', css: 'css', scss: 'scss', sass: 'scss', less: 'less', styl: 'stylus',
  json: 'json', jsonc: 'json', json5: 'json', webmanifest: 'json', map: 'json', geojson: 'json', ipynb: 'json', lock: 'json',
  yml: 'yaml', yaml: 'yaml', toml: 'ini', ini: 'ini', cfg: 'ini', conf: 'ini', editorconfig: 'ini', properties: 'properties',
  md: 'markdown', markdown: 'markdown', mdx: 'markdown', sql: 'sql', graphql: 'graphql', gql: 'graphql', dockerfile: 'dockerfile',
  makefile: 'makefile', mk: 'makefile', cmake: 'cmake', tex: 'latex', ex: 'elixir', exs: 'elixir', erl: 'erlang', hs: 'haskell',
  clj: 'clojure', cljs: 'clojure', fs: 'fsharp', ml: 'ocaml', jl: 'julia', nim: 'nim', cr: 'crystal', elm: 'elm', vim: 'vim',
  asm: 'x86asm', s: 'x86asm', glsl: 'glsl', vert: 'glsl', frag: 'glsl', shader: 'glsl', proto: 'protobuf', diff: 'diff', patch: 'diff',
  nginx: 'nginx', htaccess: 'apache', twig: 'twig', hbs: 'handlebars', handlebars: 'handlebars', erb: 'erb', haml: 'haml', http: 'http',
  smali: 'smali', tcl: 'tcl', v: 'verilog', sv: 'verilog', vhd: 'vhdl', vhdl: 'vhdl', pas: 'delphi', nix: 'nix', gcode: 'gcode', ahk: 'autohotkey',
  coffee: 'coffeescript', tf: 'ini', hcl: 'ini', gitignore: 'bash', gitattributes: 'bash', npmrc: 'ini', bashrc: 'bash', zshrc: 'bash', profile: 'bash',
  txt: null, text: null, log: null, csv: null, tsv: null, srt: null, vtt: null, out: null, me: null,
};
const SPECIAL = {
  dockerfile: 'dockerfile', makefile: 'makefile', gnumakefile: 'makefile', 'cmakelists.txt': 'cmake', gemfile: 'ruby', rakefile: 'ruby',
  podfile: 'ruby', vagrantfile: 'ruby', gradlew: 'bash', '.bashrc': 'bash', '.zshrc': 'bash', '.env': 'bash', procfile: 'bash',
  jenkinsfile: 'groovy', 'build.gradle': 'gradle', 'go.mod': 'go', 'cargo.lock': 'ini', 'package-lock.json': 'json',
};
const PREVIEW = { html: 'html', htm: 'html', xhtml: 'html', md: 'md', markdown: 'md', mdx: 'md', svg: 'svg' };
const NICE_NAME = { html: 'HTML', htm: 'HTML', xhtml: 'XHTML', xml: 'XML', svg: 'SVG', vue: 'Vue', svelte: 'Svelte', plist: 'Property list', toml: 'TOML', env: 'Env', jsx: 'JSX', tsx: 'TSX' };
function niceName(name) {
  const ext = extOf(V.entry ? V.entry.name : '');
  return (NICE_NAME[ext] && (V.forced == null)) ? NICE_NAME[ext] : name;
}
const TAG_COLORS = ['#ff8a5b', '#e9b96e', '#c5d38a', '#8fc7b8', '#9cc4c9', '#c79bc4', '#e0a7a0', '#7cc4ff'];

function extOf(name) {
  const base = (name || '').toLowerCase().split('/').pop();
  if (!base.includes('.')) return '';
  return base.split('.').pop();
}
function detectLang(name, text) {
  const base = (name || '').toLowerCase().split('/').pop();
  if (SPECIAL[base] !== undefined) return SPECIAL[base];
  const ext = extOf(name);
  if (ext && EXT[ext] !== undefined) return EXT[ext];
  if (ext && window.hljs && hljs.getLanguage(ext)) return ext;
  const head = text.slice(0, 400);
  const first = head.split('\n')[0];
  if (first.startsWith('#!')) {
    if (/python/.test(first)) return 'python';
    if (/node|deno|bun/.test(first)) return 'javascript';
    if (/ruby/.test(first)) return 'ruby';
    if (/perl/.test(first)) return 'perl';
    if (/php/.test(first)) return 'php';
    return 'bash';
  }
  if (/^\s*(<\?xml|<!doctype html|<html|<svg)/i.test(head)) return 'xml';
  if (/^\s*[[{]/.test(head) && text.length < 4e6) { try { JSON.parse(text); return 'json'; } catch (e) { /* not json */ } }
  return 'auto';
}
function tagFor(name) {
  const ext = extOf(name);
  const label = (ext || (name || '?').replace(/^\./, '')).slice(0, 4).toUpperCase() || 'TXT';
  let h = 0;
  for (const ch of label) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { label, color: TAG_COLORS[h % TAG_COLORS.length] };
}

/* ================================================================== helpers */
const esc = (s) => s.replace(/[&<>]/g, (c) => (c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;'));
const escAttr = (s) => esc(String(s)).replace(/"/g, '&quot;');
function fmtSize(b) {
  if (!(b >= 0)) return '';
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(b < 10240 ? 1 : 0) + ' KB';
  return (b / 1048576).toFixed(1) + ' MB';
}
function fmtAgo(t) {
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + 'm ago';
  if (s < 86400) return Math.floor(s / 3600) + 'h ago';
  if (s < 86400 * 7) return Math.floor(s / 86400) + 'd ago';
  return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}
function sourceLabel(src) {
  if (!src) return '';
  const s = src.toLowerCase();
  if (s.includes('chrome')) return 'Chrome';
  if (s.includes('downloads')) return 'Downloads';
  if (s.includes('myfiles') || s.includes('sec.android')) return 'My Files';
  if (s.includes('externalstorage')) return 'Storage';
  if (s.includes('apps.docs') || s.includes('drive')) return 'Drive';
  if (s.includes('.gm')) return 'Gmail';
  if (s.includes('whatsapp')) return 'WhatsApp';
  if (s.includes('telegram')) return 'Telegram';
  if (s === 'clipboard') return 'Clipboard';
  if (s === 'shared') return 'Shared';
  if (s === 'file') return 'Storage';
  const parts = s.split('.').filter((p) => !['com', 'android', 'app', 'apps', 'provider', 'fileprovider', 'files', 'documents', 'org', 'net'].includes(p));
  const p = parts[0] || '';
  return p ? p[0].toUpperCase() + p.slice(1) : '';
}
let toastTimer = 0;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 1900);
}
function vibrate(ms) { try { navigator.vibrate && navigator.vibrate(ms || 8); } catch (e) { /* none */ } }

/* ================================================================== theme */
function applySettings() {
  document.body.dataset.theme = S.theme;
  document.documentElement.style.setProperty('--fs', S.fs + 'px');
  const t = THEMES[S.theme] || THEMES.ink;
  if (N) N.setBars(t.bg, t.light);
  document.body.classList.toggle('wrap', !!S.wrap);
  document.body.classList.toggle('nogutter', !S.gutter);
  $('#btnWrap').classList.toggle('on', !!S.wrap);
}

/* ================================================================== home */
let recents = [];
function loadRecents() {
  if (N) { try { recents = JSON.parse(N.recents()); } catch (e) { recents = []; } }
  else recents = readJSON('glyph.demoRecents', []);
}
function renderRecents() {
  loadRecents();
  const list = $('#recentList');
  list.innerHTML = '';
  $('#recentEmpty').classList.toggle('hidden', recents.length > 0);
  $('#btnClear').classList.toggle('hidden', recents.length === 0);
  $('#recentCount').textContent = recents.length ? String(recents.length).padStart(2, '0') : '';
  recents.forEach((r, i) => {
    const tag = tagFor(r.name);
    const li = document.createElement('li');
    li.className = 'r-item';
    li.style.animationDelay = Math.min(i, 10) * 25 + 'ms';
    const meta = [fmtSize(r.size), fmtAgo(r.time), sourceLabel(r.source)].filter(Boolean).join(' · ');
    li.innerHTML =
      `<span class="r-idx">${String(i + 1).padStart(2, '0')}</span>` +
      `<span class="r-tag" style="--tc:${tag.color}">${esc(tag.label)}</span>` +
      `<span class="r-name"><b>${esc(r.name)}</b><small>${esc(meta)}</small></span>` +
      `<span class="r-go"><svg><use href="#i-arrow"/></svg></span>`;
    let pressTimer = 0;
    let longPressed = false;
    li.addEventListener('pointerdown', () => {
      longPressed = false;
      pressTimer = setTimeout(() => { longPressed = true; vibrate(12); recentMenu(r); }, 480);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => li.addEventListener(ev, () => clearTimeout(pressTimer)));
    li.addEventListener('click', () => { if (!longPressed) openRecent(r.id); });
    li.addEventListener('contextmenu', (e) => e.preventDefault());
    list.appendChild(li);
  });
}
function openRecent(id) {
  if (!N) {
    const d = readJSON('glyph.demoFile.' + id, null);
    if (d) openDoc({ ok: true, entry: d.entry, text: d.text, external: false });
    return;
  }
  try { openDoc(JSON.parse(N.openRecent(id))); } catch (e) { toast('Could not open that file'); }
}
function recentMenu(r) {
  openSheet(
    `<div class="sh-title">${esc(r.name)}</div>` +
    `<button class="sh-item" data-a="open">Open</button>` +
    `<button class="sh-item danger" data-a="remove">Remove from recent</button>`,
    (a) => {
      closeSheet();
      if (a === 'open') openRecent(r.id);
      if (a === 'remove') { N && N.removeRecent(r.id); renderRecents(); }
    }
  );
}
function pasteFromClipboard() {
  const text = N ? N.clipboard() : '';
  if (!text || !text.trim()) { toast('Clipboard is empty'); return; }
  const lang = detectLang('', text);
  const extByLang = { javascript: 'js', typescript: 'ts', python: 'py', json: 'json', xml: 'html', bash: 'sh' };
  const name = 'clipboard' + (extByLang[lang] ? '.' + extByLang[lang] : '.txt');
  let entry;
  try { entry = JSON.parse(N.keepText(name, text)); } catch (e) { entry = { id: '', name, size: text.length, source: 'clipboard' }; }
  if (lang === null || /\.txt$/.test(name)) entry.forceAuto = true;
  openDoc({ ok: true, entry, text, external: false });
}

/* ================================================================== viewer state */
const V = {
  entry: null, raw: '', text: '', lines: [], html: null, lang: null, langName: 'Plain text', forced: null,
  job: 0, mode: 'code', formatted: false, external: false, chunks: [], eol: 'LF', previewKind: null,
  hits: [], byLine: new Map(), hitIdx: -1, query: '', caseSens: false, selLine: -1,
};
const CH = 300;
let io = null;
let worker = null;

function show(screen) {
  $('#home').classList.toggle('hidden', screen !== 'home');
  $('#viewer').classList.toggle('hidden', screen !== 'viewer');
}

function openDoc(p) {
  if (!p || !p.ok) { toast((p && p.error) || 'Could not open the file'); return; }
  closeSheet();
  closeFind(true);
  V.entry = p.entry || { name: 'untitled' };
  V.external = !!p.external;
  V.forced = null;
  V.formatted = false;
  V.mode = 'code';
  V.selLine = -1;
  V.raw = p.text || '';
  V.eol = /\r\n/.test(V.raw.slice(0, 20000)) ? 'CRLF' : 'LF';
  const ext = extOf(V.entry.name);
  V.previewKind = PREVIEW[ext] || null;
  $('#vName').textContent = V.entry.name;
  $('#preview').classList.add('hidden');
  $('#preview').srcdoc = '';
  $('#modeSwitch').classList.toggle('hidden', !V.previewKind);
  setModeButtons();
  show('viewer');

  const notice = $('#notice');
  notice.classList.add('hidden');
  if (V.entry.binary) {
    notice.innerHTML = '<b>Binary file</b>This doesn\'t look like text or code, so it may show as gibberish.<br><button id="showAnyway">Show it anyway</button>';
    notice.classList.remove('hidden');
    $('#code').innerHTML = '';
    $('#thumb').classList.add('hidden');
    $('#showAnyway').onclick = () => {
      notice.classList.add('hidden');
      // eslint-disable-next-line no-control-regex
      setText(V.raw.replace(/[\x00-\x08\x0e-\x1f]/g, '·'), null);
    };
    updateMeta();
    return;
  }
  if (V.entry.truncated) {
    notice.innerHTML = `<b>Large file</b>Showing the first ${fmtSize(12 * 1024 * 1024)} of ${fmtSize(V.entry.size)}.`;
    notice.classList.remove('hidden');
  }
  let lang = V.entry.forceAuto ? 'auto' : detectLang(V.entry.name, V.raw);
  setText(V.raw, lang);
  $('#codeWrap').scrollTop = 0;
  $('#codeWrap').scrollLeft = 0;
}

function setText(text, lang) {
  V.text = text.replace(/\r\n?/g, '\n');
  V.lines = V.text.split('\n');
  if (V.lines.length > 1 && V.lines[V.lines.length - 1] === '') V.lines.pop();
  V.html = null;
  V.lang = lang;
  V.langName = lang && lang !== 'auto' && window.hljs && hljs.getLanguage(lang) ? niceName(hljs.getLanguage(lang).name) : (lang === 'auto' ? 'Detecting…' : 'Plain text');
  buildCode();
  updateMeta();
  highlight();
  if (V.query) runFind(V.query, true);
}

function updateMeta() {
  const parts = [];
  if (V.entry.binary && !V.lines.length) parts.push('Binary');
  else parts.push(`<em>${esc(V.langName)}</em>`, V.lines.length.toLocaleString() + (V.lines.length === 1 ? ' line' : ' lines'));
  parts.push(fmtSize(V.entry.size));
  if (V.formatted) parts.push('formatted');
  $('#vMeta').innerHTML = parts.filter(Boolean).join(' · ');
}

function progress(on) { $('#progress').classList.toggle('on', on); }

/* ------------------------------------------------------------------ rendering */
function lineHeightPx() { return S.fs * 1.62; }

function buildCode() {
  const code = $('#code');
  code.innerHTML = '';
  if (io) io.disconnect();
  io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting && !en.target.dataset.f) fill(en.target);
  }, { root: $('#codeWrap'), rootMargin: '1600px 400px' });
  const n = V.lines.length;
  code.style.setProperty('--gw', String(n).length + 'ch');
  V.chunks = [];
  const lh = lineHeightPx();
  for (let s = 0; s < n; s += CH) {
    const d = document.createElement('div');
    d.className = 'ch';
    d.dataset.s = s;
    d.style.height = Math.min(CH, n - s) * lh + 'px';
    code.appendChild(d);
    V.chunks.push(d);
    io.observe(d);
  }
  if (V.chunks.length) fill(V.chunks[0]);
  $('#thumb').classList.toggle('hidden', n < 200);
  requestAnimationFrame(placeThumb);
}

function lineHtml(i) {
  return V.html ? V.html[i] : esc(V.lines[i]);
}

function fill(d) {
  const s = +d.dataset.s;
  const e = Math.min(s + CH, V.lines.length);
  const parts = [];
  for (let i = s; i < e; i++) {
    parts.push(`<div class="l${i === V.selLine ? ' sel' : ''}" data-n="${i}"><i>${i + 1}</i><b>${lineHtml(i)}</b></div>`);
  }
  d.innerHTML = parts.join('');
  d.style.height = '';
  d.dataset.f = '1';
  if (V.query && V.hits.length) markChunk(d);
}

function refillAll() {
  for (const d of V.chunks) if (d.dataset.f) fill(d);
}

function resizePlaceholders() {
  const lh = lineHeightPx();
  for (const d of V.chunks) {
    if (!d.dataset.f) d.style.height = Math.min(CH, V.lines.length - +d.dataset.s) * lh + 'px';
  }
}

function lineEl(i) {
  const d = V.chunks[Math.floor(i / CH)];
  if (!d) return null;
  if (!d.dataset.f) fill(d);
  return d.children[i - +d.dataset.s] || null;
}

function goToLine(n, flash) {
  const i = Math.max(0, Math.min(V.lines.length - 1, n - 1));
  const el = lineEl(i);
  if (!el) return;
  el.scrollIntoView({ block: 'center', inline: 'nearest' });
  requestAnimationFrame(() => {
    const el2 = lineEl(i);
    if (el2) el2.scrollIntoView({ block: 'center', inline: 'nearest' });
    if (flash && el2) { el2.classList.remove('flash'); void el2.offsetWidth; el2.classList.add('flash'); }
  });
}

/* ------------------------------------------------------------------ highlighting */
function splitLines(html) {
  const out = []; const stack = []; const re = /<span class="[^"]*">|<\/span>|\n/g;
  let cur = ''; let last = 0; let m;
  while ((m = re.exec(html))) {
    cur += html.slice(last, m.index); last = re.lastIndex;
    const t = m[0];
    if (t === '\n') { cur += '</span>'.repeat(stack.length); out.push(cur); cur = stack.join(''); }
    else if (t === '</span>') { stack.pop(); cur += t; }
    else { stack.push(t); cur += t; }
  }
  cur += html.slice(last); out.push(cur);
  return out;
}

function getWorker() {
  if (worker === false) return null;
  if (!worker) {
    try { worker = new Worker('worker.js'); worker.onmessage = (e) => onHighlighted(e.data); worker.onerror = () => { worker = false; }; }
    catch (e) { worker = false; return null; }
  }
  return worker;
}

function highlight() {
  const job = ++V.job;
  const lang = V.forced || V.lang;
  if (!lang || V.text.length > 3e6 || !window.hljs) { progress(false); if (lang === 'auto') { V.langName = 'Plain text'; updateMeta(); } return; }
  progress(true);
  const msg = { id: job, text: V.text, lang: lang === 'auto' ? null : lang, auto: lang === 'auto' };
  const w = getWorker();
  if (w) { w.postMessage(msg); return; }
  // No worker available: highlight here for files that won't stall the screen.
  setTimeout(() => {
    if (job !== V.job) return;
    if (V.text.length > 400000) { onHighlighted({ id: job, lines: null }); return; }
    try {
      let language = msg.lang; let r;
      if (language) r = hljs.highlight(V.text, { language, ignoreIllegals: true });
      else { r = hljs.highlightAuto(V.text.slice(0, 24000)); language = r.relevance >= 6 ? r.language : null; r = language ? hljs.highlight(V.text, { language, ignoreIllegals: true }) : null; }
      onHighlighted({ id: job, language, name: language ? hljs.getLanguage(language).name : null, lines: r ? splitLines(r.value) : null });
    } catch (e) { onHighlighted({ id: job, lines: null }); }
  }, 30);
}

function onHighlighted(d) {
  if (d.id !== V.job) return;
  progress(false);
  if (!d.lines) {
    if ((V.forced || V.lang) === 'auto') V.langName = 'Plain text';
    updateMeta();
    return;
  }
  V.html = d.lines.length >= V.lines.length ? d.lines.slice(0, V.lines.length) : null;
  if (d.name) V.langName = niceName(d.name);
  if (d.language && (V.forced || V.lang) === 'auto') V.lang = d.language;
  updateMeta();
  if (V.html) refillAll();
}

/* ------------------------------------------------------------------ find */
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function openFind() {
  if (V.mode !== 'code') setMode('code');
  $('#findBar').classList.remove('hidden');
  const inp = $('#findInput');
  inp.focus();
  inp.select();
}
function closeFind(silent) {
  $('#findBar').classList.add('hidden');
  if (V.query) { V.query = ''; V.hits = []; V.byLine = new Map(); V.hitIdx = -1; if (!silent) refillAll(); }
  $('#findInput').value = '';
  $('#findCount').textContent = '';
  $('#findInput').blur();
}

function runFind(q, keepPos) {
  V.query = q;
  V.hits = [];
  V.byLine = new Map();
  V.hitIdx = -1;
  if (q) {
    const re = new RegExp(escRe(q), V.caseSens ? 'g' : 'gi');
    outer: for (let i = 0; i < V.lines.length; i++) {
      const L = V.lines[i];
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(L))) {
        const h = { line: i, start: m.index, len: m[0].length, k: V.hits.length };
        V.hits.push(h);
        if (!V.byLine.has(i)) V.byLine.set(i, []);
        V.byLine.get(i).push(h);
        if (V.hits.length >= 50000) break outer;
      }
    }
  }
  refillAll();
  if (V.hits.length) {
    // jump to first hit at or below the top of the screen
    const top = topVisibleLine();
    let k = V.hits.findIndex((h) => h.line >= top);
    if (k < 0) k = 0;
    gotoHit(keepPos ? k : k);
  }
  updateCount();
}

function topVisibleLine() {
  const wrap = $('#codeWrap');
  const r = wrap.getBoundingClientRect();
  const el = document.elementFromPoint(r.left + r.width / 2, r.top + 20);
  const l = el && el.closest && el.closest('.l');
  return l ? +l.dataset.n : 0;
}

function updateCount() {
  const c = $('#findCount');
  if (!V.query) c.textContent = '';
  else if (!V.hits.length) c.textContent = 'none';
  else c.textContent = `${V.hitIdx + 1}/${V.hits.length >= 50000 ? '50k+' : V.hits.length}`;
}

function markChunk(d) {
  for (const el of d.children) {
    const hits = V.byLine.get(+el.dataset.n);
    if (hits) markLine(el.lastElementChild, hits);
  }
}

function markLine(b, hits) {
  const nodes = [];
  const tw = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
  let off = 0;
  let n;
  while ((n = tw.nextNode())) { nodes.push({ n, s: off, len: n.nodeValue.length }); off += n.nodeValue.length; }
  for (let h = hits.length - 1; h >= 0; h--) {
    const hs = hits[h].start;
    const he = hs + hits[h].len;
    for (let j = nodes.length - 1; j >= 0; j--) {
      const nd = nodes[j];
      const ns = nd.s;
      const ne = nd.s + nd.len;
      if (ne <= hs || ns >= he) continue;
      const a = Math.max(hs, ns) - ns;
      const z = Math.min(he, ne) - ns;
      let node = nd.n;
      if (z < node.nodeValue.length) node.splitText(z);
      const mid = a > 0 ? node.splitText(a) : node;
      const mk = document.createElement('mark');
      mk.className = 'hit' + (hits[h].k === V.hitIdx ? ' now' : '');
      mk.dataset.k = hits[h].k;
      mid.parentNode.insertBefore(mk, mid);
      mk.appendChild(mid);
    }
  }
}

function gotoHit(k) {
  if (!V.hits.length) return;
  k = (k + V.hits.length) % V.hits.length;
  const prev = document.querySelectorAll('mark.hit.now');
  prev.forEach((m) => m.classList.remove('now'));
  V.hitIdx = k;
  const h = V.hits[k];
  const el = lineEl(h.line);
  if (el) {
    const marks = el.querySelectorAll(`mark[data-k="${k}"]`);
    marks.forEach((m) => m.classList.add('now'));
    (marks[0] || el).scrollIntoView({ block: 'center', inline: 'nearest' });
  }
  updateCount();
}

/* ------------------------------------------------------------------ preview */
function setModeButtons() {
  document.querySelectorAll('#modeSwitch button').forEach((b) => b.classList.toggle('on', b.dataset.mode === V.mode));
}

function setMode(mode) {
  V.mode = mode;
  setModeButtons();
  const pv = $('#preview');
  const isPreview = mode === 'preview';
  pv.classList.toggle('hidden', !isPreview);
  $('#codeWrap').classList.toggle('hidden', isPreview);
  $('#thumb').classList.toggle('hidden', isPreview || V.lines.length < 200);
  document.querySelectorAll('.bar-tools .bar-btn').forEach((b) => { b.style.visibility = isPreview ? 'hidden' : ''; });
  if (isPreview) {
    closeFind();
    renderPreview();
  } else {
    pv.srcdoc = '';
  }
}

function previewCss() {
  const cs = getComputedStyle(document.body);
  const v = (k) => cs.getPropertyValue(k).trim();
  return `
  @font-face{font-family:Plex;src:url(${location.origin}/assets/fonts/sans-400.woff2)}
  @font-face{font-family:Plex;font-weight:600;src:url(${location.origin}/assets/fonts/sans-600.woff2)}
  @font-face{font-family:Mono;src:url(${location.origin}/assets/fonts/mono-400.woff2)}
  html{background:${v('--bg')};color:${v('--fg')}}
  body{font:16px/1.7 Plex,system-ui,sans-serif;margin:0 auto;padding:22px 20px 60px;max-width:760px;word-wrap:break-word}
  h1,h2,h3,h4{line-height:1.2;letter-spacing:-.02em;margin:1.6em 0 .6em}
  h1{font-size:1.9em} h2{font-size:1.45em;padding-bottom:.3em;border-bottom:1px solid ${v('--line')}} h3{font-size:1.2em}
  a{color:${v('--accent')}}
  code{font:.86em Mono,monospace;background:${v('--bg2')};padding:.15em .4em;border-radius:3px}
  pre{background:${v('--bg2')};padding:14px 16px;border-radius:5px;overflow:auto;border:1px solid ${v('--line')}}
  pre code{background:none;padding:0;font-size:.82em;line-height:1.6}
  blockquote{margin:1em 0;padding:.2em 1em;border-left:2px solid ${v('--accent')};color:${v('--dim')}}
  table{border-collapse:collapse;display:block;overflow:auto;max-width:100%}
  th,td{border:1px solid ${v('--line')};padding:6px 12px} th{background:${v('--bg2')};text-align:left}
  img{max-width:100%} hr{border:0;border-top:1px solid ${v('--line')};margin:2em 0}
  body>:first-child{margin-top:0}
  ul,ol{padding-left:1.4em} li{margin:.25em 0} input[type=checkbox]{accent-color:${v('--accent')}}`;
}

function renderPreview() {
  const pv = $('#preview');
  pv.classList.remove('md');
  if (V.previewKind === 'html') {
    pv.setAttribute('sandbox', 'allow-scripts allow-forms allow-pointer-lock');
    pv.srcdoc = V.text;
  } else if (V.previewKind === 'md') {
    pv.classList.add('md');
    pv.setAttribute('sandbox', 'allow-same-origin');
    let body;
    try { body = window.marked ? marked.parse(V.text, { gfm: true, breaks: false }) : '<pre>' + esc(V.text) + '</pre>'; }
    catch (e) { body = '<pre>' + esc(V.text) + '</pre>'; }
    body = body.replace(/<script[\s\S]*?<\/script>/gi, '');
    pv.srcdoc = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>${previewCss()}</style><body>${body}</body>`;
  } else if (V.previewKind === 'svg') {
    pv.setAttribute('sandbox', '');
    pv.srcdoc = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>
      html,body{margin:0;height:100%}
      body{display:grid;place-items:center;background-color:#fff;background-image:linear-gradient(45deg,#e9e9e9 25%,transparent 25%,transparent 75%,#e9e9e9 75%),linear-gradient(45deg,#e9e9e9 25%,transparent 25%,transparent 75%,#e9e9e9 75%);background-size:20px 20px;background-position:0 0,10px 10px}
      svg{max-width:92vw;max-height:88vh;width:auto;height:auto;display:block}
      .wrap{width:92vw;height:88vh;display:grid;place-items:center}.wrap svg{width:100%;height:100%}
    </style><div class="wrap">${V.text.replace(/<\?xml[^>]*>/, '').replace(/<!DOCTYPE[^>]*>/i, '')}</div>`;
  }
}

/* ------------------------------------------------------------------ sheets */
let sheetHandler = null;
function openSheet(html, onAction) {
  $('#sheetPanel').innerHTML = html;
  sheetHandler = onAction;
  $('#sheet').classList.remove('hidden');
}
function closeSheet() {
  $('#sheet').classList.add('hidden');
  sheetHandler = null;
}

function moreMenu() {
  const isJson = (V.lang === 'json' || V.forced === 'json');
  const items = [
    ['goto', 'Go to line', V.lines.length.toLocaleString() + ' lines'],
    ['lang', 'Language', V.langName],
  ];
  if (isJson) items.push(['format', V.formatted ? 'Show original JSON' : 'Format JSON', V.formatted ? 'as received' : 'pretty print']);
  items.push(['gutter', S.gutter ? 'Hide line numbers' : 'Show line numbers', '']);
  items.push(['theme', 'Theme', THEMES[S.theme].label]);
  const html =
    '<div class="sh-title">File</div>' +
    items.map(([a, l, h]) => `<button class="sh-item" data-a="${a}">${esc(l)}<small>${esc(h)}</small></button>`).join('') +
    '<div class="sh-sep"></div>' +
    '<button class="sh-item" data-a="copy">Copy all</button>' +
    '<button class="sh-item" data-a="share">Share file</button>' +
    '<button class="sh-item" data-a="save">Save a copy<small>to any folder</small></button>' +
    '<button class="sh-item" data-a="info">File info</button>';
  openSheet(html, (a) => {
    if (a === 'goto') return gotoSheet();
    if (a === 'lang') return langSheet();
    if (a === 'theme') return settingsSheet();
    closeSheet();
    if (a === 'format') toggleFormat();
    if (a === 'gutter') { S.gutter = !S.gutter; persist(); applySettings(); }
    if (a === 'copy') copyAll();
    if (a === 'share') N ? N.share(V.entry.name, V.text) : toast('Share works in the app');
    if (a === 'save') N ? N.saveAs(V.entry.name, V.text) : toast('Save works in the app');
    if (a === 'info') infoSheet();
  });
}

function gotoSheet() {
  openSheet(
    `<div class="sh-title">Go to line</div><div class="sh-row">
      <input id="gotoInput" class="sh-input" type="number" inputmode="numeric" min="1" max="${V.lines.length}" placeholder="1 – ${V.lines.length}">
      <div class="sh-actions"><button data-a="top">Top</button><button data-a="end">End</button><button class="go" data-a="go">Go</button></div>
    </div>`,
    (a) => {
      const n = a === 'top' ? 1 : a === 'end' ? V.lines.length : parseInt($('#gotoInput').value, 10);
      if (!n) return;
      closeSheet();
      selectLine(Math.min(n, V.lines.length) - 1, false);
      goToLine(n, true);
    }
  );
  const inp = $('#gotoInput');
  setTimeout(() => inp.focus(), 60);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') sheetHandler && sheetHandler('go'); });
}

function langSheet() {
  const names = (window.hljs ? hljs.listLanguages() : [])
    .map((id) => ({ id, name: hljs.getLanguage(id).name || id }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const cur = V.forced || V.lang;
  const render = (q) => {
    const ql = q.toLowerCase();
    const list = [{ id: '__plain', name: 'Plain text' }, { id: 'auto', name: 'Detect automatically' }].concat(names)
      .filter((x) => !ql || x.name.toLowerCase().includes(ql) || x.id.includes(ql));
    $('#langList').innerHTML = list.map((x) => `<button class="sh-item${(x.id === cur || (x.id === '__plain' && !cur)) ? ' on' : ''}" data-a="${escAttr(x.id)}">${esc(x.name)}<small>${esc(x.id.startsWith('__') ? '' : x.id)}</small></button>`).join('');
  };
  openSheet(
    `<div class="sh-title">Highlight as</div><div class="sh-row" style="padding-bottom:6px"><input id="langQ" class="sh-input" placeholder="Search languages" autocomplete="off" autocapitalize="off"></div><div id="langList" class="lang-list"></div>`,
    (a) => {
      closeSheet();
      V.forced = a === '__plain' ? null : a;
      V.lang = a === '__plain' ? null : a;
      V.html = null;
      V.langName = a === '__plain' ? 'Plain text' : a === 'auto' ? 'Detecting…' : (hljs.getLanguage(a) ? hljs.getLanguage(a).name : a);
      refillAll();
      updateMeta();
      highlight();
    }
  );
  render('');
  $('#langQ').addEventListener('input', (e) => render(e.target.value));
}

function infoSheet() {
  const e = V.entry;
  const rows = [
    ['Name', e.name], ['Language', V.langName], ['Lines', V.lines.length.toLocaleString()],
    ['Characters', V.text.length.toLocaleString()], ['Size', fmtSize(e.size)], ['Encoding', e.encoding || 'UTF-8'],
    ['Line endings', V.eol], ['Type', e.mime || '—'], ['Opened from', sourceLabel(e.source) || '—'],
  ];
  openSheet(`<div class="sh-title">File info</div><dl class="info">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(String(v))}</dd>`).join('')}</dl>`, () => {});
}

function settingsSheet() {
  const swatch = (k) => {
    const t = THEMES[k];
    return `<button class="swatch${S.theme === k ? ' on' : ''}" data-a="theme:${k}" style="background:${t.sw[0]};color:${t.sw[3]}">
      <span class="sw-code"><span style="color:${t.sw[1]}">fun</span> <span style="color:${t.sw[3]}">a</span>()<br><span style="color:${t.sw[2]}">"ok"</span></span>
      <span class="sw-name">${t.label}</span></button>`;
  };
  const ver = N ? N.version() : 'web';
  openSheet(
    `<div class="sh-title">Look</div>
     <div class="sh-row"><div class="swatches">${Object.keys(THEMES).map(swatch).join('')}</div></div>
     <div class="sh-row"><div class="sh-label">Text size <span id="fsVal">${S.fs}px</span></div><input id="fsRange" type="range" min="9" max="24" step="1" value="${S.fs}"></div>
     <button class="toggle${S.wrap ? ' on' : ''}" data-a="wrap">Wrap long lines<i></i></button>
     <button class="toggle${S.gutter ? ' on' : ''}" data-a="gutter">Line numbers<i></i></button>
     <div class="sh-sep"></div>
     <div class="sh-title" style="padding-top:10px;text-transform:none;letter-spacing:.02em">Glyph ${esc(ver)} · pinch the code to zoom · tap a line number to mark it</div>`,
    (a) => {
      if (a.startsWith('theme:')) { S.theme = a.slice(6); }
      if (a === 'wrap') S.wrap = !S.wrap;
      if (a === 'gutter') S.gutter = !S.gutter;
      persist();
      applySettings();
      if (V.mode === 'preview' && V.previewKind === 'md') renderPreview();
      settingsSheet();
    }
  );
  $('#fsRange').addEventListener('input', (e) => {
    S.fs = +e.target.value;
    $('#fsVal').textContent = S.fs + 'px';
    applySettings();
    resizePlaceholders();
  });
  $('#fsRange').addEventListener('change', persist);
}

/* ------------------------------------------------------------------ actions */
function copyAll() {
  if (N) N.copy(V.text);
  else if (navigator.clipboard) navigator.clipboard.writeText(V.text);
  toast(`Copied ${V.lines.length.toLocaleString()} lines`);
}

function toggleFormat() {
  if (V.formatted) {
    V.formatted = false;
    setText(V.raw, 'json');
    return;
  }
  try {
    const pretty = JSON.stringify(JSON.parse(V.raw), null, 2);
    V.formatted = true;
    setText(pretty, 'json');
  } catch (e) {
    toast('This JSON has an error and can\'t be formatted');
  }
}

function selectLine(i, toggle) {
  const prev = V.selLine;
  V.selLine = toggle && prev === i ? -1 : i;
  if (prev >= 0) { const p = lineEl(prev); if (p) p.classList.remove('sel'); }
  if (V.selLine >= 0) { const el = lineEl(V.selLine); if (el) el.classList.add('sel'); }
}

function setFs(fs) {
  S.fs = Math.max(8, Math.min(28, Math.round(fs * 2) / 2));
  applySettings();
  resizePlaceholders();
  placeThumb();
}

/* ------------------------------------------------------------------ fast-scroll thumb */
function placeThumb() {
  const wrap = $('#codeWrap');
  const th = $('#thumb');
  if (th.classList.contains('hidden')) return;
  const max = wrap.scrollHeight - wrap.clientHeight;
  const track = wrap.clientHeight - th.offsetHeight;
  th.style.transform = `translateY(${max > 0 ? (wrap.scrollTop / max) * track : 0}px)`;
}
function bindThumb() {
  const th = $('#thumb');
  const wrap = $('#codeWrap');
  let dragging = false;
  let startY = 0;
  let startTop = 0;
  th.addEventListener('pointerdown', (e) => {
    dragging = true;
    th.setPointerCapture(e.pointerId);
    th.classList.add('drag');
    startY = e.clientY;
    const m = /translateY\(([\d.]+)px\)/.exec(th.style.transform);
    startTop = m ? +m[1] : 0;
    e.preventDefault();
  });
  th.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const track = wrap.clientHeight - th.offsetHeight;
    const y = Math.max(0, Math.min(track, startTop + e.clientY - startY));
    const frac = track > 0 ? y / track : 0;
    const line = Math.min(V.lines.length, Math.max(1, Math.round(frac * (V.lines.length - 1)) + 1));
    $('#thumbLabel').textContent = line.toLocaleString();
    th.style.transform = `translateY(${y}px)`;
    // land exactly on the line so wrapped / lazy chunks stay in step
    const i = line - 1;
    const el = lineEl(i);
    if (el) wrap.scrollTop = el.offsetTop - wrap.clientHeight * frac;
  });
  const end = () => { dragging = false; th.classList.remove('drag'); };
  th.addEventListener('pointerup', end);
  th.addEventListener('pointercancel', end);
  wrap.addEventListener('scroll', () => { if (!dragging) placeThumb(); }, { passive: true });
}

/* ------------------------------------------------------------------ pinch zoom */
function bindPinch() {
  const wrap = $('#codeWrap');
  let d0 = 0;
  let fs0 = 0;
  let raf = 0;
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  wrap.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { d0 = dist(e.touches); fs0 = S.fs; } }, { passive: true });
  wrap.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 2 || !d0) return;
    e.preventDefault();
    const f = dist(e.touches) / d0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => setFs(fs0 * f));
  }, { passive: false });
  wrap.addEventListener('touchend', (e) => { if (d0 && e.touches.length < 2) { d0 = 0; persist(); } }, { passive: true });
}

/* ================================================================== app api (called by Android) */
window.App = {
  onNativeFile() {
    if (!N) return;
    const p = N.takePending();
    if (!p) return;
    try { openDoc(JSON.parse(p)); } catch (e) { toast('Could not read the file'); }
    renderRecents();
  },
  back() {
    if (!$('#sheet').classList.contains('hidden')) { closeSheet(); return true; }
    if (!$('#findBar').classList.contains('hidden')) { closeFind(); return true; }
    if (!$('#viewer').classList.contains('hidden')) {
      if (V.mode === 'preview') { setMode('code'); return true; }
      if (V.external) return false;
      goHome();
      return true;
    }
    return false;
  },
};

function goHome() {
  closeFind(true);
  V.job++;
  progress(false);
  $('#preview').srcdoc = '';
  show('home');
  renderRecents();
  $('#code').innerHTML = '';
  V.lines = []; V.html = null; V.text = ''; V.raw = '';
}

/* ================================================================== wiring */
function bind() {
  $('#btnOpen').onclick = () => (N ? N.pickFile() : toast('File picker works in the app'));
  $('#btnPaste').onclick = pasteFromClipboard;
  $('#btnSettings').onclick = settingsSheet;
  $('#btnClear').onclick = () => openSheet(
    '<div class="sh-title">Clear recent files?</div><button class="sh-item danger" data-a="yes">Clear all</button><button class="sh-item" data-a="no">Cancel</button>',
    (a) => { closeSheet(); if (a === 'yes') { N && N.clearRecents(); renderRecents(); } }
  );

  $('#btnBack').onclick = () => {
    if (V.mode === 'preview') { setMode('code'); return; }
    V.external = false;
    goHome();
  };
  $('#btnFind').onclick = () => ($('#findBar').classList.contains('hidden') ? openFind() : closeFind());
  $('#btnMore').onclick = moreMenu;
  $('#btnCopy').onclick = copyAll;
  $('#btnWrap').onclick = () => { S.wrap = !S.wrap; persist(); applySettings(); resizePlaceholders(); };
  $('#btnSmaller').onclick = () => { setFs(S.fs - 1); persist(); };
  $('#btnBigger').onclick = () => { setFs(S.fs + 1); persist(); };
  document.querySelectorAll('#modeSwitch button').forEach((b) => { b.onclick = () => setMode(b.dataset.mode); });

  let ft = 0;
  $('#findInput').addEventListener('input', (e) => { clearTimeout(ft); const q = e.target.value; ft = setTimeout(() => runFind(q), 160); });
  $('#findInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); gotoHit(V.hitIdx + (e.shiftKey ? -1 : 1)); } });
  $('#findNext').onclick = () => gotoHit(V.hitIdx + 1);
  $('#findPrev').onclick = () => gotoHit(V.hitIdx - 1);
  $('#findClose').onclick = () => closeFind();
  $('#findCase').onclick = () => { V.caseSens = !V.caseSens; $('#findCase').classList.toggle('on', V.caseSens); runFind(V.query); };

  $('#code').addEventListener('click', (e) => {
    const i = e.target.closest('.l > i');
    if (i) { selectLine(+i.parentNode.dataset.n, true); vibrate(6); }
  });

  $('#sheet').addEventListener('click', (e) => {
    if (e.target.classList.contains('sheet-bg')) { closeSheet(); return; }
    const b = e.target.closest('[data-a]');
    if (b && sheetHandler) sheetHandler(b.dataset.a);
  });

  bindThumb();
  bindPinch();
  window.addEventListener('resize', () => requestAnimationFrame(placeThumb));
}

applySettings();
bind();
renderRecents();
if (N) {
  N.ready();
  App.onNativeFile();
}
