import * as esbuild from 'esbuild';
import fs from 'fs';
const out = process.argv[2] || 'web/js/game.js';
const w = await esbuild.build({ entryPoints: ['src/worker.js'], bundle: true, format: 'iife', minify: true, target: ['chrome80'], write: false });
const workerSrc = w.outputFiles[0].text;
await esbuild.build({ define: { __WORKER_SRC__: JSON.stringify(workerSrc) }, entryPoints: ['src/main.js'], bundle: true, format: 'iife', minify: true, target: ['chrome80'], outfile: out, legalComments: 'none' });
console.log('built', out, (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
