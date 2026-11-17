// Copies the native overrides in native/android over the Capacitor-generated android/ project
// and adds the androidx.biometric dependency. Safe to run repeatedly.
import { cpSync, existsSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const src = join(root, 'native', 'android');
const dst = join(root, 'android');
if (!existsSync(dst)) throw new Error('Run `npx cap add android` first');

// The old Capacitor launcher foreground would conflict with ours; mipmap PNGs stay for API < 26.
cpSync(src, dst, { recursive: true, force: true });

const gradle = join(dst, 'app', 'build.gradle');
let g = readFileSync(gradle, 'utf8');
if (!g.includes('androidx.biometric:biometric')) {
  g = g.replace(/dependencies\s*\{/, 'dependencies {\n    implementation "androidx.biometric:biometric:1.1.0"');
  writeFileSync(gradle, g);
}

// Remove leftover splash images (we launch on plain black).
for (const d of readdirSync(join(dst, 'app/src/main/res'))) {
  const p = join(dst, 'app/src/main/res', d, 'splash.png');
  if (existsSync(p) && d !== 'drawable') rmSync(p);
}
console.log('✔ Android project patched (stealth activity, private browser, biometric)');
