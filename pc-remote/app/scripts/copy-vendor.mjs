// Copies third-party browser libraries from node_modules into www/vendor.
import { cpSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(root, 'www', 'vendor'), { recursive: true });
cpSync(join(root, 'node_modules', 'jsqr', 'dist', 'jsQR.js'), join(root, 'www', 'vendor', 'jsQR.js'));
cpSync(join(root, 'node_modules', 'qrcode-generator', 'dist', 'qrcode.js'), join(root, 'www', 'vendor', 'qrcode.js'));
cpSync(join(root, 'node_modules', '@fontsource-variable', 'geist', 'files', 'geist-latin-wght-normal.woff2'), join(root, 'www', 'vendor', 'geist.woff2'));
cpSync(join(root, 'node_modules', '@fontsource-variable', 'geist-mono', 'files', 'geist-mono-latin-wght-normal.woff2'), join(root, 'www', 'vendor', 'geist-mono.woff2'));
console.log('vendor files copied');
