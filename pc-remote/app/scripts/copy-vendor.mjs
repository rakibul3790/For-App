// Copies third-party browser libraries from node_modules into www/vendor.
import { cpSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(root, 'www', 'vendor'), { recursive: true });
cpSync(join(root, 'node_modules', 'jsqr', 'dist', 'jsQR.js'), join(root, 'www', 'vendor', 'jsQR.js'));
console.log('vendor files copied');
