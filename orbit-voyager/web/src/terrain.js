// Procedural terrain height + surface color for every landable body.
// sample(body, dir, detail, out) -> out.h (m), out.r/g/b (linear), out.water (0/1)
import { Noise, hash3, smoothstep, clamp, mix } from './noise.js';
import { LAUNCH_SITE_DIR } from './bodies.js';

const NZ = {
  earth: new Noise(11), moon: new Noise(23), mars: new Noise(37), mercury: new Noise(41),
  venus: new Noise(53), europa: new Noise(67), titan: new Noise(79),
};

const lin = (c) => Math.pow(c, 2.2);
function setCol(out, r, g, b) { out.r = lin(r); out.g = lin(g); out.b = lin(b); }

// octaves needed so the smallest feature (wavelength) stays above `detail` meters
function octFor(R, baseFreq, detail, maxOct = 14) {
  const lambda0 = R / baseFreq; // meters of first octave
  return clamp(Math.log2(lambda0 / Math.max(detail, 0.5)), 1, maxOct);
}

function craterField(p, R, detail, seed, list) {
  let h = 0;
  for (let o = 0; o < list.length; o++) {
    const L = list[o];
    const cell = R / L.f;
    if (cell * 0.35 < detail * 2) break; // too small to matter at this detail
    const x = p.x * L.f, y = p.y * L.f, z = p.z * L.f;
    const ci = Math.floor(x), cj = Math.floor(y), ck = Math.floor(z);
    const hh = hash3(ci, cj, ck, seed + o * 7);
    if (hh > L.p) continue;
    const cx = ci + 0.3 + 0.4 * hash3(ci, cj, ck, seed + 101 + o);
    const cy = cj + 0.3 + 0.4 * hash3(ci, cj, ck, seed + 211 + o);
    const cz = ck + 0.3 + 0.4 * hash3(ci, cj, ck, seed + 307 + o);
    const rr = 0.07 + 0.2 * hash3(ci, cj, ck, seed + 401 + o);
    const dx = x - cx, dy = y - cy, dz = z - cz;
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) / rr;
    if (d >= 1.7) continue;
    const diam = 2 * rr * cell;
    const depth = diam * L.k;
    const rim = depth * 0.28;
    let v;
    if (d < 1) v = Math.max(depth * (d * d - 1), -depth * 0.82) + rim * Math.pow(d, 6);
    else { const q = 1 - (d - 1) / 0.7; v = rim * q * q; }
    h += v;
  }
  return h;
}

const MOON_CRATERS = [
  { f: 3, p: 0.45, k: 0.06 }, { f: 8, p: 0.5, k: 0.08 }, { f: 21, p: 0.5, k: 0.1 }, { f: 55, p: 0.55, k: 0.13 },
  { f: 144, p: 0.55, k: 0.16 }, { f: 377, p: 0.6, k: 0.18 }, { f: 987, p: 0.6, k: 0.19 }, { f: 2584, p: 0.6, k: 0.2 },
  { f: 6765, p: 0.6, k: 0.2 }, { f: 17711, p: 0.55, k: 0.2 }, { f: 46368, p: 0.5, k: 0.2 },
];
const MARS_CRATERS = [
  { f: 4, p: 0.3, k: 0.05 }, { f: 11, p: 0.35, k: 0.07 }, { f: 29, p: 0.4, k: 0.09 }, { f: 76, p: 0.4, k: 0.11 },
  { f: 199, p: 0.4, k: 0.13 }, { f: 521, p: 0.35, k: 0.14 }, { f: 1364, p: 0.3, k: 0.15 }, { f: 3571, p: 0.3, k: 0.15 },
  { f: 9349, p: 0.25, k: 0.15 },
];
const EUROPA_CRATERS = [{ f: 30, p: 0.12, k: 0.05 }, { f: 120, p: 0.15, k: 0.08 }, { f: 480, p: 0.15, k: 0.1 }, { f: 1920, p: 0.12, k: 0.1 }];

// rocks / pebbles field color+height jitter at fine scale
function fine(nz, p, R, detail, amp, f0) {
  const oct = octFor(R, f0, detail, 6);
  if (oct <= 1.01) return 0;
  return nz.fbmF(p.x * f0, p.y * f0, p.z * f0, oct) * amp;
}

export function sample(b, p, detail, out) {
  const R = b.R;
  out.water = 0;
  switch (b.id) {
    case 'earth': return earth(b, p, detail, out);
    case 'moon': return moonLike(b, p, detail, out, NZ.moon, MOON_CRATERS, 1);
    case 'mercury': return moonLike(b, p, detail, out, NZ.mercury, MOON_CRATERS, 2);
    case 'mars': return mars(b, p, detail, out);
    case 'venus': return venus(b, p, detail, out);
    case 'europa': return europa(b, p, detail, out);
    case 'titan': return titan(b, p, detail, out);
    default: out.h = 0; setCol(out, 0.5, 0.5, 0.5); return out;
  }
}

const tmp = { h: 0, r: 0, g: 0, b: 0, water: 0 };
export function heightAt(b, p, detail = 1) { return sample(b, p, detail, tmp).h; }

// ---------------- Earth ----------------
function earth(b, p, detail, out) {
  const nz = NZ.earth, R = b.R;
  const sd = p.x * LAUNCH_SITE_DIR.x + p.y * LAUNCH_SITE_DIR.y + p.z * LAUNCH_SITE_DIR.z;
  const ang = Math.acos(clamp(sd, -1, 1)); // radians from launch site
  let cont = nz.fbmF(p.x * 1.4, p.y * 1.4, p.z * 1.4, Math.min(7, octFor(R, 1.4, detail, 7))) + 0.06;
  cont += 0.55 * Math.exp(-(ang * ang) / 0.03); // guarantee land around launch site
  let h;
  const coast = smoothstep(0.0, 0.25, cont);
  if (cont > 0) {
    const m = nz.ridged(p.x * 5 + 3, p.y * 5, p.z * 5, Math.min(8, octFor(R, 5, detail, 8)));
    const plain = smoothstep(0.02, 0.09, ang);
    h = cont * 1800 * (0.25 + 0.75 * plain) + m * m * 4200 * coast * plain + 60;
  } else h = cont * 5000 - 30;
  h += fine(nz, p, R, detail, 160, 220);
  // flat launch complex (~3 km)
  const flat = 1 - smoothstep(0.0035, 0.009, ang);
  if (flat > 0) h = mix(h, 18, flat);
  out.h = h;
  // ---- color
  const lat = Math.abs(p.y);
  if (h <= 0) {
    out.water = 1;
    const d = clamp(-h / 2500, 0, 1);
    setCol(out, mix(0.09, 0.02, d), mix(0.33, 0.07, d), mix(0.42, 0.2, d));
    return out;
  }
  const moist = nz.fbm(p.x * 2.6 + 9, p.y * 2.6, p.z * 2.6, 4) + (0.5 - Math.abs(lat - 0.0)) * 0.35 - (lat > 0.15 && lat < 0.45 ? 0.25 : 0);
  const v = nz.n3(p.x * 900, p.y * 900, p.z * 900) * 0.04 + nz.n3(p.x * 9000, p.y * 9000, p.z * 9000) * 0.03;
  let r, g, bl;
  if (moist < -0.12) { r = 0.76; g = 0.64; bl = 0.44; } // desert
  else if (moist < 0.05) { const t = smoothstep(-0.12, 0.05, moist); r = mix(0.6, 0.33, t); g = mix(0.58, 0.47, t); bl = mix(0.35, 0.2, t); } // savanna/grass
  else { const t = smoothstep(0.05, 0.4, moist); r = mix(0.26, 0.11, t); g = mix(0.42, 0.27, t); bl = mix(0.17, 0.1, t); } // forest
  // beaches
  const beach = 1 - smoothstep(4, 14, h);
  r = mix(r, 0.78, beach * 0.7); g = mix(g, 0.72, beach * 0.7); bl = mix(bl, 0.55, beach * 0.7);
  // rock & snow by altitude
  const rock = smoothstep(1800, 3000, h);
  r = mix(r, 0.42, rock); g = mix(g, 0.39, rock); bl = mix(bl, 0.36, rock);
  const snow = Math.max(smoothstep(3300, 4200, h + nz.n3(p.x * 80, p.y * 80, p.z * 80) * 400), smoothstep(0.82, 0.9, lat));
  r = mix(r, 0.93, snow); g = mix(g, 0.95, snow); bl = mix(bl, 0.98, snow);
  // launch complex concrete/grass area
  if (flat > 0.2) { const t = (flat - 0.2) / 0.8; r = mix(r, 0.3, t); g = mix(g, 0.42, t); bl = mix(bl, 0.2, t); }
  setCol(out, clamp(r + v, 0, 1), clamp(g + v, 0, 1), clamp(bl + v, 0, 1));
  return out;
}

// ---------------- Moon / Mercury ----------------
function moonLike(b, p, detail, out, nz, craters, kind) {
  const R = b.R;
  const mare = smoothstep(-0.05, -0.25, nz.fbm(p.x * 1.3, p.y * 1.3, p.z * 1.3, 4));
  let h = nz.fbmF(p.x * 2, p.y * 2, p.z * 2, Math.min(8, octFor(R, 2, detail, 8))) * 2200 * (1 - mare * 0.7) - mare * 900;
  h += craterField(p, R, detail, kind * 1000, craters) * (1 - mare * 0.5);
  h += fine(nz, p, R, detail, 25, 1500);
  out.h = h;
  const v = nz.n3(p.x * 400, p.y * 400, p.z * 400) * 0.05 + nz.n3(p.x * 5000, p.y * 5000, p.z * 5000) * 0.04;
  let g = mix(0.6, 0.33, mare) + v;
  // bright ray-like highlands near crater rims
  if (kind === 1) setCol(out, clamp(g, 0, 1), clamp(g * 0.99, 0, 1), clamp(g * 0.97, 0, 1));
  else setCol(out, clamp(g * 0.92 + 0.02, 0, 1), clamp(g * 0.85, 0, 1), clamp(g * 0.78, 0, 1));
  return out;
}

// ---------------- Mars ----------------
function mars(b, p, detail, out) {
  const nz = NZ.mars, R = b.R;
  let h = nz.fbmF(p.x * 1.6, p.y * 1.6, p.z * 1.6, Math.min(9, octFor(R, 1.6, detail, 9))) * 3500;
  const canyon = nz.ridged(p.x * 2.2 + 4, p.y * 2.2, p.z * 2.2, 4);
  h -= Math.pow(canyon, 6) * 4500 * smoothstep(0.4, 0.0, Math.abs(p.y));
  const volc = Math.max(0, 1 - Math.hypot(p.x - 0.7, p.y - 0.3, p.z + 0.64) / 0.25);
  h += volc * volc * 9000;
  h += craterField(p, R, detail, 3000, MARS_CRATERS);
  h += fine(nz, p, R, detail, 30, 1200);
  out.h = h;
  const dark = smoothstep(0.0, 0.3, nz.fbm(p.x * 2.4 + 7, p.y * 2.4, p.z * 2.4, 4));
  const v = nz.n3(p.x * 600, p.y * 600, p.z * 600) * 0.05 + nz.n3(p.x * 7000, p.y * 7000, p.z * 7000) * 0.04;
  let r = mix(0.74, 0.45, dark) + v, g = mix(0.42, 0.27, dark) + v * 0.7, bl = mix(0.24, 0.17, dark) + v * 0.5;
  const ice = smoothstep(0.86, 0.92, Math.abs(p.y) + nz.n3(p.x * 20, p.y * 20, p.z * 20) * 0.03);
  r = mix(r, 0.92, ice); g = mix(g, 0.9, ice); bl = mix(bl, 0.88, ice);
  setCol(out, clamp(r, 0, 1), clamp(g, 0, 1), clamp(bl, 0, 1));
  return out;
}

// ---------------- Venus ----------------
function venus(b, p, detail, out) {
  const nz = NZ.venus, R = b.R;
  let h = nz.fbmF(p.x * 1.8, p.y * 1.8, p.z * 1.8, Math.min(9, octFor(R, 1.8, detail, 9))) * 2500;
  h += nz.ridged(p.x * 6, p.y * 6, p.z * 6, Math.min(6, octFor(R, 6, detail, 6))) * 1500;
  h += fine(nz, p, R, detail, 25, 1500);
  out.h = h;
  const v = nz.n3(p.x * 500, p.y * 500, p.z * 500) * 0.06;
  const t = smoothstep(-1500, 2500, h);
  setCol(out, clamp(mix(0.45, 0.62, t) + v, 0, 1), clamp(mix(0.34, 0.46, t) + v, 0, 1), clamp(mix(0.2, 0.26, t) + v, 0, 1));
  return out;
}

// ---------------- Europa ----------------
function europa(b, p, detail, out) {
  const nz = NZ.europa, R = b.R;
  const lines = nz.ridged(p.x * 4, p.y * 4, p.z * 4, Math.min(7, octFor(R, 4, detail, 7)));
  let h = nz.fbmF(p.x * 3, p.y * 3, p.z * 3, Math.min(6, octFor(R, 3, detail, 6))) * 250 + Math.pow(lines, 8) * 220;
  h += craterField(p, R, detail, 5000, EUROPA_CRATERS);
  h += fine(nz, p, R, detail, 6, 2500);
  out.h = h;
  const l = Math.pow(lines, 5);
  const v = nz.n3(p.x * 800, p.y * 800, p.z * 800) * 0.04;
  setCol(out, clamp(mix(0.86, 0.6, l) + v, 0, 1), clamp(mix(0.84, 0.42, l) + v, 0, 1), clamp(mix(0.8, 0.3, l) + v, 0, 1));
  return out;
}

// ---------------- Titan ----------------
function titan(b, p, detail, out) {
  const nz = NZ.titan, R = b.R;
  let h = nz.fbmF(p.x * 1.7, p.y * 1.7, p.z * 1.7, Math.min(8, octFor(R, 1.7, detail, 8))) * 1600 + 150;
  const dunesMask = smoothstep(0.35, 0.1, Math.abs(p.y));
  const dn = nz.n3(p.x * 30, p.y * 30, p.z * 30) * 0.5;
  h += dunesMask * (Math.sin((p.x * 0.8 + p.z * 0.6) * R / 900 + dn * 6) * 0.5 + 0.5) * 70;
  h += fine(nz, p, R, detail, 12, 1500);
  out.h = h;
  if (h < 0) { out.water = 1; setCol(out, 0.08, 0.06, 0.05); return out; }
  const v = nz.n3(p.x * 500, p.y * 500, p.z * 500) * 0.04;
  const t = dunesMask;
  setCol(out, clamp(mix(0.42, 0.36, t) + v, 0, 1), clamp(mix(0.3, 0.24, t) + v, 0, 1), clamp(mix(0.18, 0.14, t) + v, 0, 1));
  return out;
}
