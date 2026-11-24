// Everything the Glyph UI needs from CodeMirror 6, exposed as window.CM.
import { EditorState, Compartment, EditorSelection, Text } from '@codemirror/state';
import {
  EditorView, keymap, lineNumbers, highlightActiveLineGutter, highlightSpecialChars, drawSelection,
  dropCursor, rectangularSelection, crosshairCursor, highlightActiveLine, highlightWhitespace, scrollPastEnd,
} from '@codemirror/view';
import {
  defaultKeymap, history, historyKeymap, indentWithTab, undo, redo, undoDepth, redoDepth, toggleComment,
  indentMore, indentLess, cursorCharLeft, cursorCharRight, cursorLineUp, cursorLineDown, cursorLineBoundaryBackward,
  cursorLineBoundaryForward, selectAll, copyLineDown, deleteLine, moveLineUp, moveLineDown, selectLine,
  cursorDocStart, cursorDocEnd, selectCharLeft, selectCharRight, selectLineUp, selectLineDown,
} from '@codemirror/commands';
import {
  indentOnInput, syntaxHighlighting, bracketMatching, foldGutter, foldKeymap, indentUnit, HighlightStyle,
  StreamLanguage, foldAll, unfoldAll, LanguageSupport,
} from '@codemirror/language';
import {
  search, SearchQuery, setSearchQuery, findNext, findPrevious, replaceNext, replaceAll, highlightSelectionMatches,
  getSearchQuery, selectMatches,
} from '@codemirror/search';
import { autocompletion, completionKeymap, closeBrackets, closeBracketsKeymap, insertBracket, completeAnyWord } from '@codemirror/autocomplete';
import { tags as t } from '@lezer/highlight';

import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { json } from '@codemirror/lang-json';
import { markdown } from '@codemirror/lang-markdown';
import { xml } from '@codemirror/lang-xml';
import { java } from '@codemirror/lang-java';
import { cpp } from '@codemirror/lang-cpp';
import { php } from '@codemirror/lang-php';
import { rust } from '@codemirror/lang-rust';
import { sql } from '@codemirror/lang-sql';
import { yaml } from '@codemirror/lang-yaml';
import { go } from '@codemirror/lang-go';
import { sass } from '@codemirror/lang-sass';
import { less } from '@codemirror/lang-less';
import { vue } from '@codemirror/lang-vue';

import { kotlin, csharp, scala, dart, objectiveC, c as clikeC, shader } from '@codemirror/legacy-modes/mode/clike';
import { shell } from '@codemirror/legacy-modes/mode/shell';
import { swift } from '@codemirror/legacy-modes/mode/swift';
import { ruby } from '@codemirror/legacy-modes/mode/ruby';
import { lua } from '@codemirror/legacy-modes/mode/lua';
import { perl } from '@codemirror/legacy-modes/mode/perl';
import { r } from '@codemirror/legacy-modes/mode/r';
import { dockerFile } from '@codemirror/legacy-modes/mode/dockerfile';
import { toml } from '@codemirror/legacy-modes/mode/toml';
import { properties } from '@codemirror/legacy-modes/mode/properties';
import { powerShell } from '@codemirror/legacy-modes/mode/powershell';
import { diff } from '@codemirror/legacy-modes/mode/diff';
import { groovy } from '@codemirror/legacy-modes/mode/groovy';
import { nginx } from '@codemirror/legacy-modes/mode/nginx';
import { haskell } from '@codemirror/legacy-modes/mode/haskell';
import { erlang } from '@codemirror/legacy-modes/mode/erlang';
import { clojure } from '@codemirror/legacy-modes/mode/clojure';
import { cmake } from '@codemirror/legacy-modes/mode/cmake';
import { protobuf } from '@codemirror/legacy-modes/mode/protobuf';
import { coffeeScript } from '@codemirror/legacy-modes/mode/coffeescript';
import { julia } from '@codemirror/legacy-modes/mode/julia';
import { octave } from '@codemirror/legacy-modes/mode/octave';
import { pascal } from '@codemirror/legacy-modes/mode/pascal';
import { fortran } from '@codemirror/legacy-modes/mode/fortran';
import { tcl } from '@codemirror/legacy-modes/mode/tcl';
import { vb } from '@codemirror/legacy-modes/mode/vb';
import { verilog } from '@codemirror/legacy-modes/mode/verilog';
import { vhdl } from '@codemirror/legacy-modes/mode/vhdl';
import { elm } from '@codemirror/legacy-modes/mode/elm';
import { crystal } from '@codemirror/legacy-modes/mode/crystal';
import { commonLisp } from '@codemirror/legacy-modes/mode/commonlisp';
import { scheme } from '@codemirror/legacy-modes/mode/scheme';
import { stex } from '@codemirror/legacy-modes/mode/stex';
import { gas } from '@codemirror/legacy-modes/mode/gas';
import { oCaml, fSharp } from '@codemirror/legacy-modes/mode/mllike';
import { http } from '@codemirror/legacy-modes/mode/http';
import { jinja2 } from '@codemirror/legacy-modes/mode/jinja2';
import { pug } from '@codemirror/legacy-modes/mode/pug';
import { stylus } from '@codemirror/legacy-modes/mode/stylus';
import { d } from '@codemirror/legacy-modes/mode/d';
import { haxe } from '@codemirror/legacy-modes/mode/haxe';
import { gherkin } from '@codemirror/legacy-modes/mode/gherkin';
import { nsis } from '@codemirror/legacy-modes/mode/nsis';
import { smalltalk } from '@codemirror/legacy-modes/mode/smalltalk';
import { mathematica } from '@codemirror/legacy-modes/mode/mathematica';
import { sas } from '@codemirror/legacy-modes/mode/sas';
import { z80 } from '@codemirror/legacy-modes/mode/z80';
import { wast } from '@codemirror/legacy-modes/mode/wast';
import { cobol } from '@codemirror/legacy-modes/mode/cobol';
import { puppet } from '@codemirror/legacy-modes/mode/puppet';
import { liveScript as livescript } from '@codemirror/legacy-modes/mode/livescript';
import { sparql } from '@codemirror/legacy-modes/mode/sparql';
import { velocity } from '@codemirror/legacy-modes/mode/velocity';

const S = (mode) => () => StreamLanguage.define(mode);

// id -> [display name, factory, line comment for toggles handled by CM itself]
const LANGS = {
  javascript: ['JavaScript', () => javascript()],
  jsx: ['JSX', () => javascript({ jsx: true })],
  typescript: ['TypeScript', () => javascript({ typescript: true })],
  tsx: ['TSX', () => javascript({ typescript: true, jsx: true })],
  json: ['JSON', () => json()],
  html: ['HTML', () => html()],
  vue: ['Vue', () => vue()],
  css: ['CSS', () => css()],
  scss: ['SCSS', () => sass()],
  sass: ['Sass', () => sass({ indented: true })],
  less: ['Less', () => less()],
  stylus: ['Stylus', S(stylus)],
  xml: ['XML', () => xml()],
  svg: ['SVG', () => xml()],
  markdown: ['Markdown', () => markdown()],
  python: ['Python', () => python()],
  java: ['Java', () => java()],
  kotlin: ['Kotlin', S(kotlin)],
  groovy: ['Groovy', S(groovy)],
  gradle: ['Gradle', S(groovy)],
  scala: ['Scala', S(scala)],
  c: ['C', () => cpp()],
  cpp: ['C++', () => cpp()],
  csharp: ['C#', S(csharp)],
  objectivec: ['Objective-C', S(objectiveC)],
  dart: ['Dart', S(dart)],
  swift: ['Swift', S(swift)],
  go: ['Go', () => go()],
  rust: ['Rust', () => rust()],
  php: ['PHP', () => php()],
  ruby: ['Ruby', S(ruby)],
  lua: ['Lua', S(lua)],
  perl: ['Perl', S(perl)],
  r: ['R', S(r)],
  julia: ['Julia', S(julia)],
  sql: ['SQL', () => sql()],
  shell: ['Shell', S(shell)],
  powershell: ['PowerShell', S(powerShell)],
  batch: ['Batch', S(shell)],
  yaml: ['YAML', () => yaml()],
  toml: ['TOML', S(toml)],
  ini: ['INI', S(properties)],
  properties: ['Properties', S(properties)],
  dockerfile: ['Dockerfile', S(dockerFile)],
  nginx: ['Nginx', S(nginx)],
  cmake: ['CMake', S(cmake)],
  makefile: ['Makefile', S(shell)],
  diff: ['Diff', S(diff)],
  protobuf: ['Protobuf', S(protobuf)],
  glsl: ['GLSL', S(shader)],
  haskell: ['Haskell', S(haskell)],
  erlang: ['Erlang', S(erlang)],
  elm: ['Elm', S(elm)],
  clojure: ['Clojure', S(clojure)],
  lisp: ['Common Lisp', S(commonLisp)],
  scheme: ['Scheme', S(scheme)],
  ocaml: ['OCaml', S(oCaml)],
  fsharp: ['F#', S(fSharp)],
  coffeescript: ['CoffeeScript', S(coffeeScript)],
  livescript: ['LiveScript', S(livescript)],
  crystal: ['Crystal', S(crystal)],
  d: ['D', S(d)],
  haxe: ['Haxe', S(haxe)],
  matlab: ['MATLAB / Octave', S(octave)],
  pascal: ['Pascal', S(pascal)],
  fortran: ['Fortran', S(fortran)],
  cobol: ['COBOL', S(cobol)],
  tcl: ['Tcl', S(tcl)],
  vb: ['Visual Basic', S(vb)],
  verilog: ['Verilog', S(verilog)],
  vhdl: ['VHDL', S(vhdl)],
  latex: ['LaTeX', S(stex)],
  asm: ['Assembly', S(gas)],
  z80: ['Z80 Assembly', S(z80)],
  wasm: ['WebAssembly text', S(wast)],
  http: ['HTTP', S(http)],
  jinja: ['Jinja / Twig', S(jinja2)],
  velocity: ['Velocity', S(velocity)],
  pug: ['Pug', S(pug)],
  gherkin: ['Gherkin', S(gherkin)],
  nsis: ['NSIS', S(nsis)],
  smalltalk: ['Smalltalk', S(smalltalk)],
  mathematica: ['Mathematica', S(mathematica)],
  sas: ['SAS', S(sas)],
  puppet: ['Puppet', S(puppet)],
  sparql: ['SPARQL', S(sparql)],
};

function langExtension(id) {
  const l = LANGS[id];
  if (!l) return [];
  try { return l[1](); } catch (e) { return []; }
}

const glyphHighlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword, t.definitionKeyword, t.modifier], color: 'var(--t-kw)' },
  { tag: [t.string, t.special(t.string), t.docString, t.character], color: 'var(--t-str)' },
  { tag: [t.number, t.integer, t.float, t.bool, t.null, t.atom, t.unit], color: 'var(--t-num)' },
  { tag: [t.comment, t.lineComment, t.blockComment, t.docComment], color: 'var(--t-com)', fontStyle: 'italic' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.function(t.definition(t.variableName)), t.macroName], color: 'var(--t-fn)' },
  { tag: [t.typeName, t.className, t.namespace, t.definition(t.typeName), t.standard(t.typeName)], color: 'var(--t-type)' },
  { tag: [t.standard(t.variableName), t.self, t.special(t.variableName), t.constant(t.variableName)], color: 'var(--t-built)' },
  { tag: [t.propertyName, t.attributeName, t.definition(t.propertyName)], color: 'var(--t-attr)' },
  { tag: [t.tagName], color: 'var(--t-tag)' },
  { tag: [t.heading], color: 'var(--t-tag)', fontWeight: '700' },
  { tag: [t.meta, t.annotation, t.processingInstruction, t.documentMeta], color: 'var(--t-meta)' },
  { tag: [t.regexp, t.escape, t.special(t.regexp), t.color], color: 'var(--t-re)' },
  { tag: [t.punctuation, t.bracket, t.separator, t.angleBracket, t.squareBracket, t.paren, t.brace], color: 'var(--dim)' },
  { tag: [t.link, t.url], color: 'var(--t-sym)', textDecoration: 'underline' },
  { tag: [t.labelName, t.special(t.name)], color: 'var(--t-sym)' },
  { tag: t.inserted, color: 'var(--t-add)' },
  { tag: t.deleted, color: 'var(--t-del)' },
  { tag: t.changed, color: 'var(--t-num)' },
  { tag: t.emphasis, fontStyle: 'italic' },
  { tag: t.strong, fontWeight: '700' },
  { tag: t.strikethrough, textDecoration: 'line-through' },
  { tag: t.invalid, color: 'var(--t-del)' },
]);

window.CM = {
  EditorState, Compartment, EditorSelection, Text, EditorView, keymap, lineNumbers, highlightActiveLineGutter,
  highlightSpecialChars, drawSelection, dropCursor, rectangularSelection, crosshairCursor, highlightActiveLine,
  highlightWhitespace, scrollPastEnd,
  defaultKeymap, history, historyKeymap, indentWithTab, undo, redo, undoDepth, redoDepth, toggleComment, indentMore,
  indentLess, cursorCharLeft, cursorCharRight, cursorLineUp, cursorLineDown, cursorLineBoundaryBackward,
  cursorLineBoundaryForward, selectAll, copyLineDown, deleteLine, moveLineUp, moveLineDown, selectLine, cursorDocStart,
  cursorDocEnd, selectCharLeft, selectCharRight, selectLineUp, selectLineDown,
  indentOnInput, syntaxHighlighting, bracketMatching, foldGutter, foldKeymap, indentUnit, foldAll, unfoldAll, LanguageSupport,
  search, SearchQuery, setSearchQuery, findNext, findPrevious, replaceNext, replaceAll, highlightSelectionMatches,
  getSearchQuery, selectMatches,
  autocompletion, completionKeymap, closeBrackets, closeBracketsKeymap, insertBracket, completeAnyWord,
  LANGS, langExtension, glyphHighlight,
};
