'use strict';
/* Glyph — mobile code editor UI. Engine: CodeMirror 6 (window.CM, built from editor-src/). */

const $ = (s) => document.querySelector(s);
const N = window.Native || null;

/* ================================================================== settings */
const DEFAULTS = {
  theme: 'ink', fs: 13, wrap: false, gutter: true, tabSize: 4, softTabs: true,
  autocomplete: true, autoClose: true, autoSave: false, whitespace: false,
};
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
  js: 'javascript', mjs: 'javascript', cjs: 'javascript', jsx: 'jsx', ts: 'typescript', mts: 'typescript', cts: 'typescript', tsx: 'tsx',
  json: 'json', jsonc: 'json', json5: 'json', webmanifest: 'json', map: 'json', geojson: 'json', ipynb: 'json', babelrc: 'json', eslintrc: 'json', prettierrc: 'json',
  html: 'html', htm: 'html', xhtml: 'html', svelte: 'html', astro: 'html', vue: 'vue',
  css: 'css', scss: 'scss', sass: 'sass', less: 'less', styl: 'stylus',
  xml: 'xml', plist: 'xml', xsd: 'xml', xsl: 'xml', xaml: 'xml', csproj: 'xml', rss: 'xml', atom: 'xml', kml: 'xml', gpx: 'xml', svg: 'svg',
  md: 'markdown', markdown: 'markdown', mdx: 'markdown',
  py: 'python', pyw: 'python', pyi: 'python', java: 'java', kt: 'kotlin', kts: 'kotlin', groovy: 'groovy', gradle: 'gradle', scala: 'scala', sc: 'scala',
  c: 'c', h: 'c', cpp: 'cpp', cc: 'cpp', cxx: 'cpp', hpp: 'cpp', hh: 'cpp', hxx: 'cpp', ino: 'cpp', cs: 'csharp', m: 'objectivec', mm: 'objectivec',
  dart: 'dart', swift: 'swift', go: 'go', rs: 'rust', php: 'php', rb: 'ruby', lua: 'lua', pl: 'perl', pm: 'perl', r: 'r', jl: 'julia', sql: 'sql',
  sh: 'shell', bash: 'shell', zsh: 'shell', fish: 'shell', ksh: 'shell', env: 'shell', bashrc: 'shell', zshrc: 'shell', profile: 'shell',
  gitignore: 'shell', gitattributes: 'shell', dockerignore: 'shell', ps1: 'powershell', psm1: 'powershell', psd1: 'powershell', bat: 'batch', cmd: 'batch',
  yml: 'yaml', yaml: 'yaml', toml: 'toml', ini: 'ini', cfg: 'ini', conf: 'ini', editorconfig: 'ini', npmrc: 'ini', properties: 'properties',
  dockerfile: 'dockerfile', nginx: 'nginx', cmake: 'cmake', mk: 'makefile', diff: 'diff', patch: 'diff', proto: 'protobuf',
  glsl: 'glsl', vert: 'glsl', frag: 'glsl', shader: 'glsl', hs: 'haskell', erl: 'erlang', elm: 'elm', clj: 'clojure', cljs: 'clojure', edn: 'clojure',
  lisp: 'lisp', el: 'lisp', scm: 'scheme', ss: 'scheme', ml: 'ocaml', mli: 'ocaml', fs: 'fsharp', fsx: 'fsharp', coffee: 'coffeescript', ls: 'livescript',
  cr: 'crystal', d: 'd', hx: 'haxe', pas: 'pascal', f90: 'fortran', f95: 'fortran', for: 'fortran', cob: 'cobol', cbl: 'cobol', tcl: 'tcl',
  vb: 'vb', vbs: 'vb', bas: 'vb', v: 'verilog', sv: 'verilog', vhd: 'vhdl', vhdl: 'vhdl', tex: 'latex', sty: 'latex', cls: 'latex',
  asm: 'asm', s: 'asm', wat: 'wasm', wast: 'wasm', http: 'http', j2: 'jinja', jinja: 'jinja', twig: 'jinja', njk: 'jinja', vm: 'velocity',
  pug: 'pug', jade: 'pug', feature: 'gherkin', nsi: 'nsis', st: 'smalltalk', wl: 'mathematica', sas: 'sas', pp: 'puppet', rq: 'sparql', sparql: 'sparql',
  txt: null, text: null, log: null, csv: null, tsv: null, srt: null, vtt: null, out: null,
};
const SPECIAL = {
  dockerfile: 'dockerfile', makefile: 'makefile', gnumakefile: 'makefile', 'cmakelists.txt': 'cmake', gemfile: 'ruby', rakefile: 'ruby',
  podfile: 'ruby', vagrantfile: 'ruby', gradlew: 'shell', '.env': 'shell', procfile: 'shell', jenkinsfile: 'groovy', '.bashrc': 'shell', '.zshrc': 'shell',
};
const PREVIEW = { html: 'html', htm: 'html', xhtml: 'html', md: 'md', markdown: 'md', mdx: 'md', svg: 'svg' };
const PRETTIER = {
  javascript: 'babel', jsx: 'babel', typescript: 'typescript', tsx: 'typescript', json: 'json', css: 'css', scss: 'scss', less: 'less',
  html: 'html', vue: 'vue', markdown: 'markdown', yaml: 'yaml',
};
const TAG_COLORS = ['#ff8a5b', '#e9b96e', '#c5d38a', '#8fc7b8', '#9cc4c9', '#c79bc4', '#e0a7a0', '#7cc4ff'];

function extOf(name) {
  const base = (name || '').toLowerCase().split('/').pop();
  if (!base.includes('.')) return '';
  return base.split('.').pop();
}
function langName(id) { return id && CM.LANGS[id] ? CM.LANGS[id][0] : 'Plain text'; }
function detectLang(name, text) {
  const base = (name || '').toLowerCase().split('/').pop();
  if (SPECIAL[base] !== undefined) return SPECIAL[base];
  const ext = extOf(name);
  if (ext && EXT[ext] !== undefined) return EXT[ext];
  const head = (text || '').slice(0, 400);
  const first = head.split('\n')[0];
  if (first.startsWith('#!')) {
    if (/python/.test(first)) return 'python';
    if (/node|deno|bun/.test(first)) return 'javascript';
    if (/ruby/.test(first)) return 'ruby';
    if (/perl/.test(first)) return 'perl';
    if (/php/.test(first)) return 'php';
    return 'shell';
  }
  if (/^\s*(<!doctype html|<html)/i.test(head)) return 'html';
  if (/^\s*<svg/i.test(head)) return 'svg';
  if (/^\s*<\?xml/i.test(head)) return 'xml';
  if (/^\s*[[{]/.test(head) && text.length < 4e6) { try { JSON.parse(text); return 'json'; } catch (e) { /* not json */ } }
  if (/^\s*(import |export |const |let |function |\/\/)/m.test(head)) return 'javascript';
  if (/^\s*(def |class |import |from \S+ import )/m.test(head)) return 'python';
  return null;
}
function tagFor(name) {
  const ext = extOf(name);
  const label = (ext || (name || '?').replace(/^\./, '')).slice(0, 4).toUpperCase() || 'TXT';
  let h = 0;
  for (const ch of label) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { label, color: TAG_COLORS[h % TAG_COLORS.length] };
}

/* ================================================================== helpers */
const esc = (s) => String(s).replace(/[&<>]/g, (c) => (c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;'));
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
function fmtSize(b) {
  if (!(b >= 0)) return '';
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(b < 10240 ? 1 : 0) + ' KB';
  return (b / 1048576).toFixed(1) + ' MB';
}
function fmtAgo(t) {
  if (!t) return '';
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
function toast(msg, ms) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), ms || 2000);
}
function vibrate(ms) { try { navigator.vibrate && navigator.vibrate(ms || 8); } catch (e) { /* none */ } }
function longPress(el, onLong, onTap) {
  let timer = 0; let fired = false; let sx = 0; let sy = 0;
  el.addEventListener('pointerdown', (e) => {
    fired = false; sx = e.clientX; sy = e.clientY;
    timer = setTimeout(() => { fired = true; vibrate(12); onLong(); }, 480);
  });
  el.addEventListener('pointermove', (e) => { if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 12) clearTimeout(timer); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => el.addEventListener(ev, () => clearTimeout(timer)));
  el.addEventListener('click', () => { if (!fired) onTap(); });
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

/* ================================================================== screens */
let screen = 'home';
let editorReturn = 'home';
function show(name) {
  screen = name;
  for (const id of ['home', 'explorer', 'viewer']) $('#' + id).classList.toggle('hidden', id !== name);
  if (name === 'home') renderHome();
}

/* ================================================================== theme / settings */
function applySettings() {
  document.body.dataset.theme = S.theme;
  document.documentElement.style.setProperty('--fs', S.fs + 'px');
  const t = THEMES[S.theme] || THEMES.ink;
  if (N) N.setBars(t.bg, t.light);
  $('#btnWrap').classList.toggle('on', !!S.wrap);
  if (view) {
    view.dispatch({ effects: reconfigureAll(curTab()) });
    view.requestMeasure();
  }
}

/* ================================================================== editor engine */
const C = {};
['gutter', 'wrap', 'tabs', 'lang', 'edit', 'auto', 'brackets', 'ws', 'theme'].forEach((k) => { C[k] = new CM.Compartment(); });

function gutterExt() {
  if (!S.gutter) return [];
  return [
    CM.lineNumbers(),
    CM.foldGutter({ markerDOM: (open) => { const s = document.createElement('span'); s.className = 'fold-mk'; s.textContent = open ? '▾' : '▸'; return s; } }),
    CM.highlightActiveLineGutter(),
  ];
}
function editExt(editing) {
  return editing
    ? [CM.EditorView.editable.of(true), CM.EditorState.readOnly.of(false), CM.drawSelection(), CM.dropCursor(), CM.highlightActiveLine()]
    : [CM.EditorView.editable.of(false), CM.EditorState.readOnly.of(true)];
}
function tabsExt() {
  return [CM.indentUnit.of(S.softTabs ? ' '.repeat(S.tabSize) : '\t'), CM.EditorState.tabSize.of(S.tabSize)];
}
function autoExt() {
  return S.autocomplete ? CM.autocompletion({ activateOnTyping: true, maxRenderedOptions: 40, icons: true }) : [];
}
function themeExt() {
  const dark = !(THEMES[S.theme] || THEMES.ink).light;
  return CM.EditorView.theme({
    '&': { height: '100%', fontSize: 'var(--fs)', color: 'var(--t-var)', backgroundColor: 'var(--bg)' },
    '.cm-scroller': { fontFamily: 'var(--mono)', lineHeight: '1.62', overscrollBehavior: 'contain' },
    '.cm-content': { caretColor: 'var(--accent)', padding: '10px 0 0', fontVariantLigatures: 'none' },
    '.cm-line': { padding: '0 24px 0 10px' },
    '.cm-gutters': { backgroundColor: 'var(--bg)', color: 'var(--faint)', border: 'none', borderRight: '1px solid var(--line)' },
    '.cm-lineNumbers .cm-gutterElement': { padding: '0 4px 0 12px', fontSize: '.88em', minWidth: '3ch' },
    '.cm-foldGutter .cm-gutterElement': { padding: '0 4px 0 2px', color: 'var(--faint)' },
    '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--accent)' },
    '.cm-activeLine': { backgroundColor: 'var(--sel)' },
    '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--accent)', borderLeftWidth: '2px' },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': { backgroundColor: 'var(--selbg) !important' },
    '.cm-selectionMatch': { backgroundColor: 'var(--hit2)' },
    '.cm-searchMatch': { backgroundColor: 'var(--hit)', borderRadius: '2px' },
    '.cm-searchMatch.cm-searchMatch-selected': { backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' },
    '.cm-searchMatch-selected *': { color: 'var(--accent-fg) !important' },
    '&.cm-focused .cm-matchingBracket': { backgroundColor: 'var(--hit2)', outline: '1px solid var(--faint)' },
    '&.cm-focused .cm-nonmatchingBracket': { backgroundColor: 'transparent', outline: '1px solid var(--t-del)' },
    '.cm-foldPlaceholder': { backgroundColor: 'var(--bg3)', border: '1px solid var(--line)', color: 'var(--dim)', padding: '0 6px', borderRadius: '3px', margin: '0 4px' },
    '.cm-tooltip': { backgroundColor: 'var(--bg2)', border: '1px solid var(--line)', borderRadius: '6px', color: 'var(--fg)', overflow: 'hidden' },
    '.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--mono)', maxHeight: '38vh', fontSize: '13px' },
    '.cm-tooltip-autocomplete > ul > li': { padding: '7px 12px 7px 6px !important', lineHeight: '1.35' },
    '.cm-tooltip-autocomplete > ul > li[aria-selected]': { backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' },
    '.cm-completionDetail': { color: 'var(--dim)', fontStyle: 'normal', marginLeft: '10px' },
    '.cm-completionMatchedText': { textDecoration: 'none', fontWeight: '700' },
    '.cm-specialChar': { color: 'var(--t-del)' },
    '.cm-highlightSpace': { backgroundImage: 'radial-gradient(circle at 50% 55%, var(--faint) 12%, transparent 6%)' },
    '.cm-highlightTab': { backgroundImage: 'none', boxShadow: 'inset 0 -1px 0 var(--line)' },
  }, { dark });
}

function baseExtensions(tab) {
  return [
    C.gutter.of(gutterExt()),
    CM.highlightSpecialChars(),
    CM.history(),
    CM.EditorState.allowMultipleSelections.of(true),
    CM.indentOnInput(),
    CM.syntaxHighlighting(CM.glyphHighlight),
    CM.bracketMatching(),
    C.brackets.of(S.autoClose ? CM.closeBrackets() : []),
    C.auto.of(autoExt()),
    // words already in the file are always offered, on top of each language's own suggestions
    CM.EditorState.languageData.of(() => [{ autocomplete: CM.completeAnyWord }]),
    CM.highlightSelectionMatches(),
    CM.search({ top: true }),
    CM.keymap.of([
      { key: 'Mod-s', preventDefault: true, run: () => { save(curTab()); return true; } },
      { key: 'Mod-f', preventDefault: true, run: () => { openFind(); return true; } },
      { key: 'Mod-/', run: CM.toggleComment },
      ...CM.closeBracketsKeymap, ...CM.defaultKeymap, ...CM.historyKeymap, ...CM.foldKeymap, ...CM.completionKeymap, CM.indentWithTab,
    ]),
    C.wrap.of(S.wrap ? CM.EditorView.lineWrapping : []),
    C.tabs.of(tabsExt()),
    C.lang.of(CM.langExtension(tab.lang)),
    C.edit.of(editExt(tab.editing)),
    C.ws.of(S.whitespace ? CM.highlightWhitespace() : []),
    C.theme.of(themeExt()),
    CM.scrollPastEnd(),
    CM.EditorView.updateListener.of(onUpdate),
    CM.EditorView.contentAttributes.of({ autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }),
  ];
}

function reconfigureAll(tab) {
  if (!tab) return [];
  return [
    C.gutter.reconfigure(gutterExt()),
    C.wrap.reconfigure(S.wrap ? CM.EditorView.lineWrapping : []),
    C.tabs.reconfigure(tabsExt()),
    C.lang.reconfigure(CM.langExtension(tab.lang)),
    C.edit.reconfigure(editExt(tab.editing)),
    C.auto.reconfigure(autoExt()),
    C.brackets.reconfigure(S.autoClose ? CM.closeBrackets() : []),
    C.ws.reconfigure(S.whitespace ? CM.highlightWhitespace() : []),
    C.theme.reconfigure(themeExt()),
  ];
}

let view = null;
function ensureView(state) {
  if (!view) {
    view = new CM.EditorView({ state, parent: $('#cm') });
    view.scrollDOM.addEventListener('scroll', () => { if (!thumbDragging) placeThumb(); }, { passive: true });
    bindPinch(view.scrollDOM);
  } else {
    view.setState(state);
  }
}

/* ================================================================== tabs */
const tabs = [];
let active = -1;
let tabSeq = 0;
const curTab = () => tabs[active] || null;

function makeTab(o) {
  const text = (o.text || '').replace(/\r\n?/g, '\n');
  const tab = {
    key: ++tabSeq,
    name: o.name || 'untitled.txt',
    uri: o.uri || '',
    recentId: o.recentId || '',
    entry: o.entry || {},
    lang: o.lang !== undefined ? o.lang : detectLang(o.name, text),
    editing: !!o.editing,
    external: !!o.external,
    writable: !!o.writable,
    readonlyReason: o.readonlyReason || '',
    eol: /\r\n/.test((o.text || '').slice(0, 20000)) ? 'CRLF' : 'LF',
    mode: 'code',
    dirty: false,
    scroll: 0,
    saved: null,
    state: null,
  };
  tab.previewKind = PREVIEW[extOf(tab.name)] || null;
  tab.state = CM.EditorState.create({ doc: text, extensions: baseExtensions(tab) });
  tab.saved = tab.state.doc;
  return tab;
}

function openTab(tab, fromScreen) {
  if (screen !== 'viewer') editorReturn = fromScreen || screen;
  stashActive();
  tabs.push(tab);
  activate(tabs.length - 1, true);
  show('viewer');
}

function stashActive() {
  const t = curTab();
  if (t && view) { t.state = view.state; t.scroll = view.scrollDOM.scrollTop; }
}

function activate(i, fresh) {
  if (i !== active) stashActive();
  active = i;
  const t = curTab();
  closeFind(true);
  const st = t.state.update({ effects: reconfigureAll(t) }).state;
  ensureView(st);
  t.state = view.state;
  requestAnimationFrame(() => { view.scrollDOM.scrollTop = fresh ? 0 : t.scroll; placeThumb(); });
  setMode(t.mode || 'code', true);
  renderTabs();
  renderChrome();
}

function renderTabs() {
  const nav = $('#tabs');
  nav.classList.toggle('hidden', tabs.length < 2);
  if (tabs.length < 2) return;
  nav.innerHTML = tabs.map((t, i) =>
    `<div class="tab${i === active ? ' on' : ''}" data-i="${i}">${t.dirty ? '<span class="td"></span>' : ''}<span class="tn">${esc(t.name)}</span><button class="tx" data-x="${i}" aria-label="Close"><svg><use href="#i-x"/></svg></button></div>`
  ).join('');
  const on = nav.querySelector('.tab.on');
  if (on) on.scrollIntoView({ inline: 'nearest', block: 'nearest' });
}

function findOpenTab(uri, recentId) {
  return tabs.findIndex((t) => (uri && t.uri === uri) || (recentId && t.recentId === recentId));
}

function closeTab(i, force) {
  const t = tabs[i];
  if (!t) return;
  if (t.dirty && !force) {
    if (i !== active) activate(i);
    openSheet(
      `<div class="sh-title">Unsaved changes in ${esc(t.name)}</div>
       <button class="sh-item" data-a="save">Save</button>
       <button class="sh-item danger" data-a="discard">Discard changes</button>
       <button class="sh-item" data-a="cancel">Keep editing</button>`,
      async (a) => {
        closeSheet();
        if (a === 'save') { if (await save(t)) closeTab(tabs.indexOf(t), true); }
        if (a === 'discard') closeTab(tabs.indexOf(t), true);
      }
    );
    return;
  }
  stashActive();
  const wasActive = i === active;
  tabs.splice(i, 1);
  if (!tabs.length) {
    active = -1;
    if (view) view.setState(CM.EditorState.create({ doc: '' }));
    $('#preview').srcdoc = '';
    show(editorReturn === 'explorer' && EX.tree ? 'explorer' : 'home');
    return;
  }
  const next = wasActive ? Math.min(i, tabs.length - 1) : (i < active ? active - 1 : active);
  active = -1;
  activate(next);
}

/* ================================================================== editor chrome */
function renderChrome() {
  const t = curTab();
  if (!t) return;
  $('#vName').textContent = t.name;
  $('#vDirty').classList.toggle('hidden', !t.dirty);
  $('#viewer').classList.toggle('writing', t.editing);
  const pe = $('#btnEdit');
  pe.classList.toggle('on', t.editing);
  pe.innerHTML = t.editing ? '<svg><use href="#i-check"/></svg>' : '<svg><use href="#i-pen"/></svg><span>Edit</span>';
  pe.classList.toggle('round', t.editing);
  pe.setAttribute('aria-label', t.editing ? 'Done editing' : 'Edit');
  pe.classList.toggle('hidden', !!t.entry.binary && !t.shownAnyway);
  $('#btnSave').classList.toggle('hidden', !t.editing && !t.dirty);
  $('#btnSave').classList.toggle('unsaved', t.dirty);
  $('#readBar').classList.toggle('hidden', t.editing);
  $('#keyBar').classList.toggle('hidden', !t.editing);
  $('#modeSwitch').classList.toggle('hidden', !t.previewKind || t.editing);
  const n = $('#notice');
  if (t.entry.binary && !t.shownAnyway) {
    n.innerHTML = '<b>Binary file</b>This doesn\'t look like text or code, so it may show as gibberish.<br><button id="showAnyway">Show it anyway</button>';
    n.classList.remove('hidden');
    $('#showAnyway').onclick = () => {
      t.shownAnyway = true;
      // eslint-disable-next-line no-control-regex
      const txt = (t.rawBinary || '').replace(/[\x00-\x08\x0e-\x1f]/g, '·');
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: txt } });
      t.saved = view.state.doc; t.dirty = false;
      renderChrome();
    };
  } else if (t.readonlyReason) {
    n.innerHTML = `<b>Read-only</b>${esc(t.readonlyReason)}`;
    n.classList.remove('hidden');
  } else n.classList.add('hidden');
  updateMeta();
}

let metaRaf = 0;
function updateMeta() {
  cancelAnimationFrame(metaRaf);
  metaRaf = requestAnimationFrame(() => {
    const t = curTab();
    if (!t || !view) return;
    const st = view.state;
    const parts = [`<em>${esc(langName(t.lang))}</em>`];
    if (t.editing) {
      const pos = st.selection.main.head;
      const line = st.doc.lineAt(pos);
      parts.push(`Ln ${line.number}:${pos - line.from + 1}`);
      const sel = st.selection.main;
      if (!sel.empty) parts.push(`${Math.abs(sel.to - sel.from)} sel`);
      else parts.push(st.doc.lines.toLocaleString() + ' lines');
    } else {
      parts.push(st.doc.lines.toLocaleString() + (st.doc.lines === 1 ? ' line' : ' lines'));
      parts.push(fmtSize(t.entry.size != null && !t.dirty ? t.entry.size : st.doc.length));
    }
    $('#vMeta').innerHTML = parts.join(' · ');
  });
}

let dirtyTimer = 0;
function onUpdate(u) {
  const t = curTab();
  if (!t) return;
  if (u.docChanged) {
    clearTimeout(dirtyTimer);
    const check = () => {
      const was = t.dirty;
      t.dirty = !view.state.doc.eq(t.saved);
      if (was !== t.dirty) { renderTabs(); renderChrome(); }
    };
    if (u.state.doc.length > 300000) dirtyTimer = setTimeout(check, 500); else check();
    if (t.mode === 'preview') schedulePreview();
  }
  if (u.docChanged || u.selectionSet) updateMeta();
  if (u.geometryChanged || u.docChanged) placeThumb();
  if (findOpen() && (u.docChanged || u.selectionSet)) scheduleCount();
}

function setEditing(on) {
  const t = curTab();
  if (!t) return;
  if (on && t.readonlyReason) { toast(t.readonlyReason, 2800); return; }
  if (on && t.entry.binary && !t.shownAnyway) return;
  t.editing = on;
  if (on && t.mode === 'preview') setMode('code', true);
  view.dispatch({ effects: C.edit.reconfigure(editExt(on)) });
  renderChrome();
  if (on) {
    // put the caret where the person was reading
    const top = view.lineBlockAtHeight(view.scrollDOM.scrollTop + 40);
    const sel = view.state.selection.main;
    const visible = sel.head >= top.from && sel.head <= view.viewport.to;
    if (!visible) view.dispatch({ selection: { anchor: top.from } });
    setTimeout(() => view.focus(), 30);
    toast('Writing mode on');
  } else {
    view.contentDOM.blur();
    if (t.dirty) toast('Still unsaved — tap the save icon to keep your changes', 2600);
  }
}

/* ================================================================== saving */
let saveAsWaiter = null;

async function save(tab, silent) {
  tab = tab || curTab();
  if (!tab) return false;
  const doc = tab === curTab() ? view.state.doc : tab.state.doc;
  const text = doc.toString();
  if (tab.uri && N) {
    const err = N.writeUri(tab.uri, text, tab.recentId || '');
    if (!err) { markSaved(tab, doc); if (!silent) toast('Saved'); return true; }
    if (silent) return false;
    toast(tab.writable ? `Couldn't write the original (${err}). Choose where to save.` : 'The app that shared this file only allows reading. Choose where to save your copy.', 3200);
  } else if (silent) return false;
  return saveAs(tab);
}

function saveAs(tab) {
  tab = tab || curTab();
  if (!N) { toast('Saving works in the app'); return Promise.resolve(false); }
  const doc = tab === curTab() ? view.state.doc : tab.state.doc;
  return new Promise((resolve) => {
    saveAsWaiter = { tab, doc, resolve };
    N.saveAs(tab.name, doc.toString());
    setTimeout(() => { if (saveAsWaiter && saveAsWaiter.tab === tab) { /* picker still open */ } }, 0);
  });
}

function markSaved(tab, doc) {
  tab.saved = doc;
  const cur = tab === curTab() ? view.state.doc : tab.state.doc;
  tab.dirty = !cur.eq(doc);
  tab.entry.size = doc.length;
  renderTabs();
  if (tab === curTab()) renderChrome();
}

/* ================================================================== opening */
function openDoc(p, opts) {
  opts = opts || {};
  if (!p || !p.ok) { toast((p && p.error) || 'Could not open the file', 3000); return; }
  const e = p.entry || { name: 'untitled' };
  const idx = findOpenTab(e.uri, e.id);
  if (idx >= 0) {
    const t = tabs[idx];
    if (!t.dirty) {
      // refresh with the latest content
      const st = CM.EditorState.create({ doc: (p.text || '').replace(/\r\n?/g, '\n'), extensions: baseExtensions(t) });
      t.state = st; t.saved = st.doc; t.entry = e;
      if (idx === active) { active = -1; }
    }
    if (screen !== 'viewer') editorReturn = opts.from || screen;
    activate(idx, true);
    show('viewer');
    return;
  }
  let reason = '';
  if (e.truncated) reason = `This file is bigger than 12 MB, so only the first part is shown. Editing is off so the file can't be cut short.`;
  const tab = makeTab({
    name: e.name, text: e.binary ? '' : p.text, uri: e.uri || '', recentId: e.id || '', entry: e,
    external: !!p.external, writable: !!e.writable, readonlyReason: reason, editing: !!opts.editing,
    lang: e.forceLang !== undefined ? e.forceLang : undefined,
  });
  if (e.binary) tab.rawBinary = p.text || '';
  openTab(tab, opts.from);
}

/* ================================================================== find & replace */
const F = { caseSensitive: false, wholeWord: false, regexp: false, replace: false };
const findOpen = () => !$('#findBar').classList.contains('hidden');

function openFind(withReplace) {
  const t = curTab();
  if (!t) return;
  if (t.mode !== 'code') setMode('code');
  $('#findBar').classList.remove('hidden');
  if (withReplace) setReplace(true);
  const inp = $('#findInput');
  const sel = view.state.selection.main;
  if (!sel.empty && sel.to - sel.from < 200) inp.value = view.state.sliceDoc(sel.from, sel.to);
  inp.focus();
  inp.select();
  applyQuery();
}
function closeFind(silent) {
  if (!findOpen()) return;
  $('#findBar').classList.add('hidden');
  setReplace(false);
  if (view) view.dispatch({ effects: CM.setSearchQuery.of(new CM.SearchQuery({ search: '' })) });
  $('#findCount').textContent = '';
  if (!silent) $('#findInput').blur();
}
function setReplace(on) {
  F.replace = on;
  $('#replRow').classList.toggle('hidden', !on);
  $('#findRepl').classList.toggle('on', on);
}
function currentQuery() {
  return new CM.SearchQuery({
    search: $('#findInput').value, caseSensitive: F.caseSensitive, wholeWord: F.wholeWord, regexp: F.regexp,
    replace: $('#replInput').value,
  });
}
function applyQuery() {
  if (!view) return;
  view.dispatch({ effects: CM.setSearchQuery.of(currentQuery()) });
  scheduleCount();
}
let countTimer = 0;
function scheduleCount() { clearTimeout(countTimer); countTimer = setTimeout(updateCount, 80); }
function updateCount() {
  const q = currentQuery();
  const c = $('#findCount');
  if (!q.search) { c.textContent = ''; return; }
  if (!q.valid) { c.textContent = 'bad regex'; return; }
  const cur = q.getCursor(view.state);
  const sel = view.state.selection.main;
  let n = 0; let at = 0;
  for (let r = cur.next(); !r.done; r = cur.next()) {
    n++;
    if (r.value.from === sel.from && r.value.to === sel.to) at = n;
    if (n >= 9999) break;
  }
  c.textContent = n ? (at ? `${at}/${n}` : `${n}`) + (n >= 9999 ? '+' : '') : 'none';
}
function findStep(dir) {
  if (!$('#findInput').value) return;
  applyQuery();
  (dir < 0 ? CM.findPrevious : CM.findNext)(view);
  scheduleCount();
}
function doReplace(all) {
  const t = curTab();
  if (!t.editing) { setEditing(true); if (!t.editing) return; }
  applyQuery();
  if (all) {
    const q = currentQuery();
    let n = 0;
    if (q.valid) { const c = q.getCursor(view.state); for (let r = c.next(); !r.done; r = c.next()) n++; }
    if (!n) { toast('Nothing to replace'); return; }
    CM.replaceAll(view);
    toast(`Replaced ${n.toLocaleString()}`);
  } else CM.replaceNext(view);
  scheduleCount();
}

/* ================================================================== preview */
function setMode(mode, quiet) {
  const t = curTab();
  if (!t) return;
  if (mode === 'preview' && !t.previewKind) mode = 'code';
  t.mode = mode;
  document.querySelectorAll('#modeSwitch button').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
  const pv = $('#preview');
  const isPv = mode === 'preview';
  pv.classList.toggle('hidden', !isPv);
  document.querySelectorAll('.bar-tools .bar-btn').forEach((b) => { b.style.visibility = isPv ? 'hidden' : ''; });
  if (isPv) { closeFind(); renderPreview(); } else if (!quiet || pv.srcdoc) pv.srcdoc = '';
  placeThumb();
}
let pvTimer = 0;
function schedulePreview() { clearTimeout(pvTimer); pvTimer = setTimeout(renderPreview, 600); }

function previewCss() {
  const cs = getComputedStyle(document.body);
  const v = (k) => cs.getPropertyValue(k).trim();
  const o = location.origin;
  return `
  @font-face{font-family:Plex;src:url(${o}/assets/fonts/sans-400.woff2)}
  @font-face{font-family:Plex;font-weight:600;src:url(${o}/assets/fonts/sans-600.woff2)}
  @font-face{font-family:Mono;src:url(${o}/assets/fonts/mono-400.woff2)}
  html{background:${v('--bg')};color:${v('--fg')}}
  body{font:16px/1.7 Plex,system-ui,sans-serif;margin:0 auto;padding:22px 20px 60px;max-width:760px;word-wrap:break-word}
  body>:first-child{margin-top:0}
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
  ul,ol{padding-left:1.4em} li{margin:.25em 0}`;
}
function renderPreview() {
  const t = curTab();
  if (!t || t.mode !== 'preview') return;
  const text = view.state.doc.toString();
  const pv = $('#preview');
  pv.classList.remove('md');
  if (t.previewKind === 'html') {
    pv.setAttribute('sandbox', 'allow-scripts allow-forms allow-pointer-lock allow-modals');
    pv.srcdoc = text;
  } else if (t.previewKind === 'md') {
    pv.classList.add('md');
    pv.setAttribute('sandbox', 'allow-same-origin');
    let body;
    try { body = window.marked ? marked.parse(text, { gfm: true }) : '<pre>' + esc(text) + '</pre>'; } catch (e) { body = '<pre>' + esc(text) + '</pre>'; }
    body = body.replace(/<script[\s\S]*?<\/script>/gi, '');
    pv.srcdoc = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>${previewCss()}</style><body>${body}</body>`;
  } else if (t.previewKind === 'svg') {
    pv.setAttribute('sandbox', '');
    pv.srcdoc = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><style>
      html,body{margin:0;height:100%}
      body{display:grid;place-items:center;background-color:#fff;background-image:linear-gradient(45deg,#e9e9e9 25%,transparent 25%,transparent 75%,#e9e9e9 75%),linear-gradient(45deg,#e9e9e9 25%,transparent 25%,transparent 75%,#e9e9e9 75%);background-size:20px 20px;background-position:0 0,10px 10px}
      .wrap{width:92vw;height:88vh;display:grid;place-items:center}.wrap svg{width:100%;height:100%;display:block}
    </style><div class="wrap">${text.replace(/<\?xml[^>]*>/, '').replace(/<!DOCTYPE[^>]*>/i, '')}</div>`;
  }
}

/* ================================================================== formatting */
function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('load ' + src));
    document.head.appendChild(s);
  });
}
let prettierReady = null;
function loadPrettier() {
  if (!prettierReady) {
    prettierReady = loadScript('lib/prettier/standalone.js')
      .then(() => Promise.all(['babel', 'estree', 'typescript', 'postcss', 'html', 'markdown', 'yaml'].map((p) => loadScript(`lib/prettier/${p}.js`))));
  }
  return prettierReady;
}
async function formatDocument() {
  const t = curTab();
  if (!t) return;
  const parser = PRETTIER[t.lang];
  if (!parser) { toast(`Formatting isn't available for ${langName(t.lang)}`); return; }
  if (!t.editing) { setEditing(true); if (!t.editing) return; }
  progress(true);
  try {
    await loadPrettier();
    const src = view.state.doc.toString();
    const out = await prettier.format(src, {
      parser, plugins: Object.values(window.prettierPlugins || {}), tabWidth: S.tabSize, useTabs: !S.softTabs, printWidth: 100,
    });
    if (out !== src) {
      const head = Math.min(view.state.selection.main.head, out.length);
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: out }, selection: { anchor: head }, userEvent: 'format' });
      toast('Formatted');
    } else toast('Already tidy');
  } catch (e) {
    const msg = String(e && e.message || e).split('\n')[0];
    toast('Can\'t format: ' + msg.slice(0, 120), 3600);
  }
  progress(false);
}
function progress(on) { $('#progress').classList.toggle('on', on); }

/* ================================================================== keys bar */
const KEYS = [
  ['undo', '↶', 'ac'], ['redo', '↷', 'ac'], ['sep'],
  ['tab', '⇥', 'w'], ['outdent', '⇤', 'w'], ['sep'],
  ['left', '←'], ['up', '↑'], ['down', '↓'], ['right', '→'], ['home', 'Home', 'w'], ['end', 'End', 'w'], ['sep'],
  ['{'], ['}'], ['('], [')'], ['['], [']'], ['<'], ['>'], [';'], [':'], ['"'], ["'"], ['='], ['/'], ['\\'], ['|'], ['&'], ['!'], ['?'],
  ['_'], ['-'], ['+'], ['*'], ['#'], ['$'], ['%'], ['`'], ['~'], ['@'], ['^'], [','], ['.'], ['sep'],
  ['comment', '//', 'w'], ['dupe', 'Dup', 'w'], ['delline', 'Del ln', 'w'], ['lineup', 'Ln ↑', 'w'], ['linedown', 'Ln ↓', 'w'], ['selall', 'All', 'w'],
];
const REPEATABLE = new Set(['left', 'right', 'up', 'down', 'undo', 'redo']);
function buildKeys() {
  const bar = $('#keyBar');
  bar.innerHTML = KEYS.map((k) => (k[0] === 'sep' ? '<span class="key-sep"></span>'
    : `<button class="key ${k[2] || ''}" data-k="${escAttr(k[0])}">${esc(k[1] || k[0])}</button>`)).join('');
  bar.addEventListener('mousedown', (e) => e.preventDefault());
  let rep = 0; let repeated = false; let downX = 0;
  bar.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.key');
    if (!b || !REPEATABLE.has(b.dataset.k)) return;
    repeated = false; downX = e.clientX;
    clearTimeout(rep);
    rep = setTimeout(function tick() { repeated = true; keyAction(b.dataset.k); rep = setTimeout(tick, 55); }, 420);
  });
  bar.addEventListener('pointermove', (e) => { if (Math.abs(e.clientX - downX) > 10) clearTimeout(rep); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => bar.addEventListener(ev, () => clearTimeout(rep)));
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('.key');
    if (!b) return;
    if (repeated) { repeated = false; return; }
    keyAction(b.dataset.k);
  });
}
function keyAction(k) {
  if (!view) return;
  const v = view;
  const cmd = {
    undo: CM.undo, redo: CM.redo, left: CM.cursorCharLeft, right: CM.cursorCharRight, up: CM.cursorLineUp, down: CM.cursorLineDown,
    home: CM.cursorLineBoundaryBackward, end: CM.cursorLineBoundaryForward, outdent: CM.indentLess, comment: CM.toggleComment,
    dupe: CM.copyLineDown, delline: CM.deleteLine, lineup: CM.moveLineUp, linedown: CM.moveLineDown, selall: CM.selectAll,
  }[k];
  if (cmd) cmd(v);
  else if (k === 'tab') {
    const sel = v.state.selection.main;
    if (!sel.empty && v.state.doc.lineAt(sel.from).number !== v.state.doc.lineAt(sel.to).number) CM.indentMore(v);
    else {
      const unit = S.softTabs ? ' '.repeat(S.tabSize) : '\t';
      v.dispatch(v.state.replaceSelection(unit), { scrollIntoView: true, userEvent: 'input' });
    }
  } else {
    const tr = S.autoClose && '([{\'"`'.includes(k) ? CM.insertBracket(v.state, k) : null;
    if (tr) v.dispatch(tr);
    else v.dispatch(v.state.replaceSelection(k), { scrollIntoView: true, userEvent: 'input.type' });
  }
  if (!v.hasFocus) v.focus();
}

/* ================================================================== sheets */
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
function promptSheet(title, value, okLabel, onOk, hint) {
  openSheet(
    `<div class="sh-title">${esc(title)}</div><div class="sh-row">
      <input id="promptIn" class="sh-input" value="${escAttr(value || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">
      ${hint ? `<div class="sh-hint">${hint}</div>` : ''}
      <div class="sh-actions"><button data-a="cancel">Cancel</button><button class="go" data-a="ok">${esc(okLabel)}</button></div>
    </div>`,
    (a) => {
      if (a === 'cancel') { closeSheet(); return; }
      const v = $('#promptIn').value.trim();
      if (!v) return;
      closeSheet();
      onOk(v);
    }
  );
  const inp = $('#promptIn');
  setTimeout(() => {
    inp.focus();
    const dot = inp.value.lastIndexOf('.');
    inp.setSelectionRange(0, dot > 0 ? dot : inp.value.length);
  }, 80);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') sheetHandler && sheetHandler('ok'); });
}

function moreMenu() {
  const t = curTab();
  if (!t) return;
  const canFormat = !!PRETTIER[t.lang];
  const isJson = t.lang === 'json';
  const items = [];
  items.push(['goto', 'Go to line', view.state.doc.lines.toLocaleString() + ' lines']);
  items.push(['replace', 'Find & replace', '']);
  items.push(['lang', 'Language', langName(t.lang)]);
  if (canFormat) items.push(['format', 'Format document', isJson ? 'pretty JSON' : 'Prettier']);
  items.push(['comment', 'Toggle comment', 'selected lines']);
  items.push(['fold', 'Fold all', '']);
  items.push(['unfold', 'Unfold all', '']);
  const html =
    `<div class="sh-title">${esc(t.name)}</div>` +
    items.map(([a, l, h]) => `<button class="sh-item" data-a="${a}">${esc(l)}<small>${esc(h)}</small></button>`).join('') +
    '<div class="sh-sep"></div>' +
    `<button class="sh-item" data-a="save">Save<small>${t.uri ? (t.writable ? 'to original file' : 'choose where') : 'choose where'}</small></button>` +
    '<button class="sh-item" data-a="saveas">Save as…</button>' +
    '<button class="sh-item" data-a="rename">Rename tab</button>' +
    '<button class="sh-item" data-a="copy">Copy all</button>' +
    '<button class="sh-item" data-a="share">Share file</button>' +
    '<button class="sh-item" data-a="info">File info</button>' +
    '<button class="sh-item" data-a="settings">Editor settings</button>' +
    '<div class="sh-sep"></div>' +
    '<button class="sh-item danger" data-a="close">Close file</button>';
  openSheet(html, (a) => {
    if (a === 'goto') return gotoSheet();
    if (a === 'lang') return langSheet();
    if (a === 'settings') return settingsSheet();
    if (a === 'info') return infoSheet();
    if (a === 'rename') return promptSheet('Name', t.name, 'Rename', (v) => {
      t.name = v; t.previewKind = PREVIEW[extOf(v)] || null;
      const nl = detectLang(v, ''); if (nl !== undefined && nl !== null) { t.lang = nl; view.dispatch({ effects: C.lang.reconfigure(CM.langExtension(nl)) }); }
      renderTabs(); renderChrome();
    }, 'Changes the name used for language detection and "Save as". To rename the real file, use the project folder.');
    closeSheet();
    if (a === 'replace') openFind(true);
    if (a === 'format') formatDocument();
    if (a === 'comment') { if (!t.editing) setEditing(true); if (t.editing) CM.toggleComment(view); }
    if (a === 'fold') CM.foldAll(view);
    if (a === 'unfold') CM.unfoldAll(view);
    if (a === 'save') save(t);
    if (a === 'saveas') saveAs(t);
    if (a === 'copy') copyAll();
    if (a === 'share') N ? N.share(t.name, view.state.doc.toString()) : toast('Share works in the app');
    if (a === 'close') closeTab(active);
  });
}

function gotoSheet() {
  const lines = view.state.doc.lines;
  openSheet(
    `<div class="sh-title">Go to line</div><div class="sh-row">
      <input id="gotoInput" class="sh-input" type="number" inputmode="numeric" min="1" max="${lines}" placeholder="1 – ${lines}">
      <div class="sh-actions"><button data-a="top">Top</button><button data-a="end">End</button><button class="go" data-a="go">Go</button></div>
    </div>`,
    (a) => {
      const n = a === 'top' ? 1 : a === 'end' ? lines : parseInt($('#gotoInput').value, 10);
      if (!n) return;
      closeSheet();
      goToLine(n);
    }
  );
  const inp = $('#gotoInput');
  setTimeout(() => inp.focus(), 60);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') sheetHandler && sheetHandler('go'); });
}
function goToLine(n) {
  const line = view.state.doc.line(Math.max(1, Math.min(view.state.doc.lines, n)));
  view.dispatch({ selection: { anchor: line.from }, effects: CM.EditorView.scrollIntoView(line.from, { y: 'center' }) });
  if (curTab().editing) view.focus();
}

function langSheet() {
  const t = curTab();
  const list0 = Object.keys(CM.LANGS).map((id) => ({ id, name: CM.LANGS[id][0] })).sort((a, b) => a.name.localeCompare(b.name));
  const render = (q) => {
    const ql = q.toLowerCase();
    const list = [{ id: '', name: 'Plain text' }].concat(list0).filter((x) => !ql || x.name.toLowerCase().includes(ql) || x.id.includes(ql));
    $('#langList').innerHTML = list.map((x) => `<button class="sh-item${(x.id || null) === (t.lang || null) ? ' on' : ''}" data-a="${escAttr(x.id || '__plain')}">${esc(x.name)}<small>${esc(x.id)}</small></button>`).join('');
  };
  openSheet(
    '<div class="sh-title">Highlight as</div><div class="sh-row" style="padding-bottom:6px"><input id="langQ" class="sh-input" placeholder="Search languages" autocomplete="off" autocapitalize="off"></div><div id="langList" class="lang-list"></div>',
    (a) => {
      closeSheet();
      t.lang = a === '__plain' ? null : a;
      view.dispatch({ effects: C.lang.reconfigure(CM.langExtension(t.lang)) });
      updateMeta();
    }
  );
  render('');
  $('#langQ').addEventListener('input', (e) => render(e.target.value));
}

function infoSheet() {
  const t = curTab();
  const e = t.entry;
  const doc = view.state.doc;
  const rows = [
    ['Name', t.name], ['Language', langName(t.lang)], ['Lines', doc.lines.toLocaleString()], ['Characters', doc.length.toLocaleString()],
    ['Size on disk', e.size != null ? fmtSize(e.size) : '—'], ['Encoding', e.encoding || 'UTF-8'], ['Line endings', t.eol],
    ['Type', e.mime || '—'], ['Opened from', sourceLabel(e.source) || (t.uri ? 'Storage' : 'New file')],
    ['Saving', t.uri ? (t.writable ? 'Writes to the original file' : 'Read-only source — saves a copy') : 'Not saved yet'],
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
  const tog = (k, label) => `<button class="toggle${S[k] ? ' on' : ''}" data-a="t:${k}">${label}<i></i></button>`;
  const ver = N ? N.version() : 'web';
  openSheet(
    `<div class="sh-title">Look</div>
     <div class="sh-row"><div class="swatches">${Object.keys(THEMES).map(swatch).join('')}</div></div>
     <div class="sh-row"><div class="sh-label">Text size <span id="fsVal">${S.fs}px</span></div><input id="fsRange" type="range" min="9" max="24" step="1" value="${S.fs}"></div>
     ${tog('wrap', 'Wrap long lines')}
     ${tog('gutter', 'Line numbers &amp; folding')}
     ${tog('whitespace', 'Show spaces and tabs')}
     <div class="sh-sep"></div>
     <div class="sh-title" style="padding-top:10px">Writing</div>
     <div class="sh-row"><div class="sh-label">Tab size</div><div class="seg-row">${[2, 4, 8].map((n) => `<button class="${S.tabSize === n ? 'on' : ''}" data-a="tab:${n}">${n}</button>`).join('')}</div></div>
     ${tog('softTabs', 'Indent with spaces')}
     ${tog('autocomplete', 'Suggestions while typing')}
     ${tog('autoClose', 'Auto-close brackets &amp; quotes')}
     ${tog('autoSave', 'Auto-save when leaving the app')}
     <div class="sh-sep"></div>
     <div class="sh-title" style="padding-top:10px;text-transform:none;letter-spacing:.02em">Glyph ${esc(ver)} · pinch the code to zoom</div>`,
    (a) => {
      if (a.startsWith('theme:')) S.theme = a.slice(6);
      else if (a.startsWith('tab:')) S.tabSize = +a.slice(4);
      else if (a.startsWith('t:')) { const k = a.slice(2); S[k] = !S[k]; }
      persist();
      applySettings();
      const t = curTab();
      if (t && t.mode === 'preview' && t.previewKind === 'md') renderPreview();
      const top = $('#sheetPanel').scrollTop;
      settingsSheet();
      $('#sheetPanel').scrollTop = top;
    }
  );
  $('#fsRange').addEventListener('input', (e) => { S.fs = +e.target.value; $('#fsVal').textContent = S.fs + 'px'; applySettings(); });
  $('#fsRange').addEventListener('change', persist);
}

function newFileSheet(inFolder) {
  promptSheet(inFolder ? 'New file in ' + EX.stack[EX.stack.length - 1].name : 'New file', 'untitled.js', 'Create', (name) => {
    if (inFolder) return exCreate(name, false);
    const tab = makeTab({ name, text: '', editing: true });
    openTab(tab);
    setTimeout(() => view.focus(), 80);
  }, 'The extension picks the language — e.g. <b>index.html</b>, <b>main.py</b>, <b>app.kt</b>.');
}

function copyAll() {
  const text = view.state.doc.toString();
  if (N) N.copy(text); else if (navigator.clipboard) navigator.clipboard.writeText(text);
  toast(`Copied ${view.state.doc.lines.toLocaleString()} lines`);
}

function setFs(fs) {
  S.fs = Math.max(8, Math.min(28, Math.round(fs * 2) / 2));
  document.documentElement.style.setProperty('--fs', S.fs + 'px');
  if (view) view.requestMeasure();
  placeThumb();
}

/* ================================================================== fast-scroll thumb + pinch */
let thumbDragging = false;
function placeThumb() {
  const th = $('#thumb');
  const t = curTab();
  if (!view || !t) { th.classList.add('hidden'); return; }
  const sc = view.scrollDOM;
  const show = t.mode === 'code' && view.state.doc.lines > 200 && screen === 'viewer';
  th.classList.toggle('hidden', !show);
  if (!show) return;
  const max = sc.scrollHeight - sc.clientHeight;
  const track = sc.clientHeight - th.offsetHeight;
  th.style.transform = `translateY(${max > 0 ? (sc.scrollTop / max) * track : 0}px)`;
}
function bindThumb() {
  const th = $('#thumb');
  let startY = 0; let startTop = 0;
  th.addEventListener('pointerdown', (e) => {
    thumbDragging = true;
    th.setPointerCapture(e.pointerId);
    th.classList.add('drag');
    startY = e.clientY;
    const m = /translateY\(([\d.]+)px\)/.exec(th.style.transform);
    startTop = m ? +m[1] : 0;
    e.preventDefault();
  });
  th.addEventListener('pointermove', (e) => {
    if (!thumbDragging) return;
    const sc = view.scrollDOM;
    const track = sc.clientHeight - th.offsetHeight;
    const y = Math.max(0, Math.min(track, startTop + e.clientY - startY));
    const frac = track > 0 ? y / track : 0;
    const lines = view.state.doc.lines;
    const ln = Math.min(lines, Math.max(1, Math.round(frac * (lines - 1)) + 1));
    $('#thumbLabel').textContent = ln.toLocaleString();
    th.style.transform = `translateY(${y}px)`;
    const block = view.lineBlockAt(view.state.doc.line(ln).from);
    sc.scrollTop = block.top - sc.clientHeight * frac;
  });
  const end = () => { thumbDragging = false; th.classList.remove('drag'); };
  th.addEventListener('pointerup', end);
  th.addEventListener('pointercancel', end);
}
function bindPinch(el) {
  let d0 = 0; let fs0 = 0; let raf = 0;
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  el.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { d0 = dist(e.touches); fs0 = S.fs; } }, { passive: true });
  el.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 2 || !d0) return;
    e.preventDefault();
    const f = dist(e.touches) / d0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => setFs(fs0 * f));
  }, { passive: false });
  el.addEventListener('touchend', (e) => { if (d0 && e.touches.length < 2) { d0 = 0; persist(); } }, { passive: true });
}

/* ================================================================== home */
let recents = [];
function renderHome() {
  // resume
  const rb = $('#resumeBar');
  rb.classList.toggle('hidden', !tabs.length);
  if (tabs.length) {
    const dirty = tabs.filter((t) => t.dirty).length;
    $('#resumeText').textContent = tabs.map((t) => t.name).join(', ') + (dirty ? `  ·  ${dirty} unsaved` : '');
  }
  // folders
  let folders = [];
  if (N) { try { folders = JSON.parse(N.folders()); } catch (e) { folders = []; } }
  $('#folderSec').classList.toggle('hidden', !folders.length);
  $('#folderCount').textContent = folders.length ? String(folders.length).padStart(2, '0') : '';
  const fl = $('#folderList');
  fl.innerHTML = '';
  folders.forEach((f, i) => {
    const li = document.createElement('li');
    li.className = 'r-item';
    li.style.animationDelay = Math.min(i, 10) * 25 + 'ms';
    li.innerHTML = `<span class="r-idx">${String(i + 1).padStart(2, '0')}</span><span class="r-tag fold"><svg><use href="#i-folder"/></svg></span>` +
      `<span class="r-name"><b>${esc(f.name)}</b><small>${esc(['project folder', fmtAgo(f.time)].filter(Boolean).join(' · '))}</small></span><span class="r-go"><svg><use href="#i-arrow"/></svg></span>`;
    longPress(li, () => openSheet(
      `<div class="sh-title">${esc(f.name)}</div><button class="sh-item" data-a="open">Open</button><button class="sh-item danger" data-a="remove">Remove from list</button>`,
      (a) => { closeSheet(); if (a === 'open') openFolder(f); if (a === 'remove') { N.removeFolder(f.uri); renderHome(); } }
    ), () => openFolder(f));
    fl.appendChild(li);
  });
  // recents
  if (N) { try { recents = JSON.parse(N.recents()); } catch (e) { recents = []; } }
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
      '<span class="r-go"><svg><use href="#i-arrow"/></svg></span>';
    longPress(li, () => openSheet(
      `<div class="sh-title">${esc(r.name)}</div><button class="sh-item" data-a="open">Open</button><button class="sh-item" data-a="edit">Open in writing mode</button><button class="sh-item danger" data-a="remove">Remove from recent</button>`,
      (a) => {
        closeSheet();
        if (a === 'open' || a === 'edit') openRecent(r.id, a === 'edit');
        if (a === 'remove') { N && N.removeRecent(r.id); renderHome(); }
      }
    ), () => openRecent(r.id));
    list.appendChild(li);
  });
}
function openRecent(id, edit) {
  if (!N) return;
  try { openDoc(JSON.parse(N.openRecent(id)), { from: 'home', editing: edit }); } catch (e) { toast('Could not open that file'); }
}
function pasteFromClipboard() {
  const text = N ? N.clipboard() : '';
  if (!text || !text.trim()) { toast('Clipboard is empty'); return; }
  const lang = detectLang('', text);
  const extByLang = { javascript: 'js', python: 'py', json: 'json', html: 'html', svg: 'svg', xml: 'xml', shell: 'sh' };
  const name = 'clipboard.' + (extByLang[lang] || 'txt');
  let entry = { name, size: text.length, source: 'clipboard' };
  try { entry = JSON.parse(N.keepText(name, text)); } catch (e) { /* keep local entry */ }
  const tab = makeTab({ name, text, recentId: entry.id || '', entry, lang });
  openTab(tab, 'home');
}

/* ================================================================== explorer */
const EX = { tree: null, stack: [], items: [] };
function openFolder(f) {
  EX.tree = f;
  EX.stack = [{ id: '', name: f.name }];
  if (N) N.touchFolder(f.uri);
  show('explorer');
  exLoad();
}
function exLoad() {
  const top = EX.stack[EX.stack.length - 1];
  $('#exName').textContent = top.name;
  $('#exPath').textContent = EX.stack.length > 1 ? EX.stack.map((s) => s.name).join(' / ') : 'project folder';
  $('#exProgress').classList.add('on');
  setTimeout(() => {
    let res;
    try { res = JSON.parse(N.listDir(EX.tree.uri, top.id)); } catch (e) { res = { ok: false, error: 'Could not read the folder' }; }
    $('#exProgress').classList.remove('on');
    if (!res.ok) { $('#exList').innerHTML = `<div class="ex-empty">${esc(res.error)}</div>`; return; }
    if (!top.id) top.id = res.docId;
    EX.items = res.items.sort((a, b) => (b.dir - a.dir) || a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    exRender();
  }, 10);
}
function exRender() {
  const list = $('#exList');
  if (!EX.items.length) { list.innerHTML = '<div class="ex-empty">This folder is empty. Tap + to create a file.</div>'; return; }
  list.innerHTML = '';
  EX.items.forEach((it) => {
    const row = document.createElement('div');
    row.className = 'ex-item';
    const tag = tagFor(it.name);
    const icon = it.dir ? '<span class="ex-ic d"><svg><use href="#i-folder"/></svg></span>'
      : `<span class="ex-ic"><span class="r-tag" style="--tc:${tag.color}">${esc(tag.label)}</span></span>`;
    const meta = it.dir ? 'folder' : [fmtSize(it.size), fmtAgo(it.mtime)].filter(Boolean).join(' · ');
    row.innerHTML = `${icon}<span class="ex-nm"><b>${esc(it.name)}</b><small>${esc(meta)}</small></span><span class="ex-go">${it.dir ? '<svg><use href="#i-arrow"/></svg>' : ''}</span>`;
    longPress(row, () => exItemMenu(it), () => exOpen(it));
    list.appendChild(row);
  });
}
function exOpen(it, edit) {
  if (it.dir) { EX.stack.push({ id: it.id, name: it.name }); exLoad(); return; }
  let p;
  try { p = JSON.parse(N.openUri(it.uri)); } catch (e) { p = { ok: false, error: 'Could not open' }; }
  openDoc(p, { from: 'explorer', editing: edit });
}
function exItemMenu(it) {
  openSheet(
    `<div class="sh-title">${esc(it.name)}</div>
     <button class="sh-item" data-a="open">Open</button>
     ${it.dir ? '' : '<button class="sh-item" data-a="edit">Open in writing mode</button>'}
     <button class="sh-item" data-a="rename">Rename</button>
     <button class="sh-item danger" data-a="delete">Delete</button>`,
    (a) => {
      if (a === 'rename') return promptSheet('Rename', it.name, 'Rename', (name) => {
        const r = JSON.parse(N.renameDoc(it.uri, name));
        if (!r.ok) return toast(r.error, 3000);
        const ti = findOpenTab(it.uri, '');
        if (ti >= 0) { tabs[ti].uri = r.uri; tabs[ti].name = name; renderTabs(); }
        exLoad();
      });
      if (a === 'delete') return openSheet(
        `<div class="sh-title">Delete ${esc(it.name)}${it.dir ? ' and everything inside it' : ''}?</div><button class="sh-item danger" data-a="yes">Delete</button><button class="sh-item" data-a="no">Cancel</button>`,
        (b) => {
          closeSheet();
          if (b !== 'yes') return;
          const r = JSON.parse(N.deleteDoc(it.uri));
          if (!r.ok) return toast(r.error, 3000);
          toast('Deleted');
          exLoad();
        }
      );
      closeSheet();
      if (a === 'open') exOpen(it);
      if (a === 'edit') exOpen(it, true);
    }
  );
}
function exCreate(name, isDir) {
  const top = EX.stack[EX.stack.length - 1];
  const r = JSON.parse(N.createDoc(EX.tree.uri, top.id, name, isDir));
  if (!r.ok) { toast(r.error, 3000); return; }
  exLoad();
  if (!isDir) {
    let p;
    try { p = JSON.parse(N.openUri(r.uri)); } catch (e) { p = null; }
    if (p && p.ok) openDoc(p, { from: 'explorer', editing: true });
  }
}
function exBack() {
  if (EX.stack.length > 1) { EX.stack.pop(); exLoad(); return true; }
  show('home');
  return true;
}

/* ================================================================== app api (called by Android) */
window.App = {
  onNativeFile() {
    if (!N) return;
    const p = N.takePending();
    if (!p) return;
    try { openDoc(JSON.parse(p), { from: screen === 'viewer' ? editorReturn : screen }); } catch (e) { toast('Could not read the file'); }
  },
  onFolderPicked(json) {
    try { openFolder(JSON.parse(json)); } catch (e) { toast('Could not open the folder'); }
  },
  onSavedAs(json) {
    const w = saveAsWaiter;
    saveAsWaiter = null;
    let r;
    try { r = JSON.parse(json); } catch (e) { r = { ok: false, error: 'Save failed' }; }
    if (!r.ok) { toast(r.error || 'Save failed', 3000); if (w) w.resolve(false); return; }
    if (w) {
      const t = w.tab;
      t.uri = r.entry.uri; t.recentId = r.entry.id; t.writable = true; t.readonlyReason = '';
      t.name = r.entry.name; t.entry = r.entry; t.previewKind = PREVIEW[extOf(t.name)] || null;
      markSaved(t, w.doc);
      toast('Saved as ' + t.name);
      w.resolve(true);
    }
  },
  back() {
    if (!$('#sheet').classList.contains('hidden')) { closeSheet(); return true; }
    if (screen === 'viewer') {
      if (findOpen()) { closeFind(); return true; }
      const t = curTab();
      if (t && t.mode === 'preview') { setMode('code'); return true; }
      if (t && t.editing) { setEditing(false); return true; }
      if (t && t.external && tabs.length === 1 && !t.dirty) return false;
      leaveEditor();
      return true;
    }
    if (screen === 'explorer') return exBack();
    return false;
  },
};

function leaveEditor() {
  stashActive();
  closeFind(true);
  $('#preview').srcdoc = '';
  show(editorReturn === 'explorer' && EX.tree ? 'explorer' : 'home');
}

/* ================================================================== wiring */
function bind() {
  $('#btnOpen').onclick = () => (N ? N.pickFile() : toast('File picker works in the app'));
  $('#btnNew').onclick = () => newFileSheet(false);
  $('#btnFolder').onclick = () => (N ? N.pickFolder() : toast('Folders work in the app'));
  $('#btnPaste').onclick = pasteFromClipboard;
  $('#btnSettings').onclick = settingsSheet;
  $('#resumeBar').onclick = () => { if (tabs.length) { editorReturn = 'home'; activate(Math.max(0, active)); show('viewer'); } };
  $('#btnClear').onclick = () => openSheet(
    '<div class="sh-title">Clear recent files?</div><button class="sh-item danger" data-a="yes">Clear all</button><button class="sh-item" data-a="no">Cancel</button>',
    (a) => { closeSheet(); if (a === 'yes') { N && N.clearRecents(); renderHome(); } }
  );

  $('#exBack').onclick = exBack;
  $('#exRefresh').onclick = exLoad;
  $('#exAdd').onclick = () => openSheet(
    '<div class="sh-title">Create</div><button class="sh-item" data-a="file">New file</button><button class="sh-item" data-a="dir">New folder</button>',
    (a) => {
      if (a === 'file') newFileSheet(true);
      if (a === 'dir') promptSheet('New folder', 'new-folder', 'Create', (n) => exCreate(n, true));
    }
  );

  $('#btnBack').onclick = () => {
    const t = curTab();
    if (t && t.mode === 'preview') { setMode('code'); return; }
    leaveEditor();
  };
  $('#btnEdit').onclick = () => { const t = curTab(); if (t) setEditing(!t.editing); };
  $('#btnSave').onclick = () => save(curTab());
  $('#btnFind').onclick = () => (findOpen() ? closeFind() : openFind());
  $('#btnMore').onclick = moreMenu;
  $('#btnCopy').onclick = copyAll;
  $('#btnWrap').onclick = () => { S.wrap = !S.wrap; persist(); applySettings(); };
  $('#btnSmaller').onclick = () => { setFs(S.fs - 1); persist(); };
  $('#btnBigger').onclick = () => { setFs(S.fs + 1); persist(); };
  document.querySelectorAll('#modeSwitch button').forEach((b) => { b.onclick = () => setMode(b.dataset.mode); });

  $('#tabs').addEventListener('click', (e) => {
    const x = e.target.closest('[data-x]');
    if (x) { closeTab(+x.dataset.x); return; }
    const tb = e.target.closest('.tab');
    if (tb && +tb.dataset.i !== active) activate(+tb.dataset.i);
  });

  let ft = 0;
  $('#findInput').addEventListener('input', () => { clearTimeout(ft); ft = setTimeout(() => { applyQuery(); const q = currentQuery(); if (q.search && q.valid) CM.findNext(view); scheduleCount(); }, 160); });
  $('#findInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); findStep(e.shiftKey ? -1 : 1); } });
  $('#replInput').addEventListener('input', applyQuery);
  $('#findNext').onclick = () => findStep(1);
  $('#findPrev').onclick = () => findStep(-1);
  $('#findClose').onclick = () => closeFind();
  $('#findRepl').onclick = () => { setReplace(!F.replace); if (F.replace) { if (!curTab().editing) setEditing(true); $('#replInput').focus(); } };
  $('#replOne').onclick = () => doReplace(false);
  $('#replAll').onclick = () => doReplace(true);
  [['optCase', 'caseSensitive'], ['optWord', 'wholeWord'], ['optRegex', 'regexp']].forEach(([id, k]) => {
    $('#' + id).onclick = () => { F[k] = !F[k]; $('#' + id).classList.toggle('on', F[k]); applyQuery(); };
  });
  ['#findBar', '#tabs'].forEach((s) => $(s).addEventListener('mousedown', (e) => { if (e.target.tagName !== 'INPUT') e.preventDefault(); }));

  $('#sheet').addEventListener('click', (e) => {
    if (e.target.classList.contains('sheet-bg')) { closeSheet(); return; }
    const b = e.target.closest('[data-a]');
    if (b && sheetHandler) sheetHandler(b.dataset.a);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'hidden' || !S.autoSave) return;
    stashActive();
    for (const t of tabs) if (t.dirty && t.uri && t.writable) save(t, true);
  });

  buildKeys();
  bindThumb();
  window.addEventListener('resize', () => requestAnimationFrame(placeThumb));
}

applySettings();
bind();
renderHome();
if (N) {
  N.ready();
  App.onNativeFile();
}
