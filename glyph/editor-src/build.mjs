import { build } from 'esbuild';
import { copyFileSync, mkdirSync } from 'node:fs';

const out = '../app/src/main/assets/lib';
await build({
  entryPoints: ['cm-entry.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['chrome90'],
  outfile: `${out}/cm.js`,
  legalComments: 'none',
});

mkdirSync(`${out}/prettier`, { recursive: true });
copyFileSync('node_modules/prettier/standalone.js', `${out}/prettier/standalone.js`);
for (const p of ['babel', 'estree', 'typescript', 'postcss', 'html', 'markdown', 'yaml']) {
  copyFileSync(`node_modules/prettier/plugins/${p}.js`, `${out}/prettier/${p}.js`);
}
console.log('built');
