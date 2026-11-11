// Copies the rendering libraries from node_modules into www/vendor.
// Module files are renamed .mjs -> .js because Android's WebView asset server
// does not serve .mjs with a JavaScript MIME type.
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nm = join(root, 'node_modules');
const out = join(root, 'www', 'vendor');
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'pdfjs'), { recursive: true });
mkdirSync(join(out, 'gs'), { recursive: true });

const pdf = join(nm, 'pdfjs-dist');
const strip = (s) => s.replace(/\n\/\/# sourceMappingURL=.*$/m, '');
for (const [from, to] of [['pdf.min.mjs', 'pdf.min.js'], ['pdf.worker.min.mjs', 'pdf.worker.min.js']]) {
  writeFileSync(join(out, 'pdfjs', to), strip(readFileSync(join(pdf, 'legacy', 'build', from), 'utf8')));
}
for (const dir of ['cmaps', 'standard_fonts', 'wasm', 'iccs']) {
  cpSync(join(pdf, dir), join(out, 'pdfjs', dir), { recursive: true });
}
cpSync(join(pdf, 'LICENSE'), join(out, 'pdfjs', 'LICENSE'));

const gs = join(nm, '@jspawn', 'ghostscript-wasm');
for (const f of ['gs.js', 'gs.wasm', 'LICENSE']) cpSync(join(gs, f), join(out, 'gs', f));
console.log('vendor files copied to www/vendor');
