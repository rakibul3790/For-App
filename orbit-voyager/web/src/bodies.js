// Solar system at game scale: sizes ~1/10.6 of real, real surface gravity,
// orbital distances in real AU ratios (1 AU = 13.6 Gm). All orbits circular & coplanar.
import { V } from './orbit.js';

const AU = 1.36e10;
const KM = 1000;

// type: star | rocky | gas
// atmo: {h: top altitude, rho0, H: scale height, color:[r,g,b] scattering tint}
export const BODY_DEFS = [
  { id: 'sun', type: 'star', R: 65600 * KM, g: 274, parent: null, color: 0xfff1c8 },
  { id: 'mercury', type: 'rocky', R: 230 * KM, g: 3.7, parent: 'sun', a: 0.387 * AU, phase: 2.1, landable: true },
  { id: 'venus', type: 'rocky', R: 571 * KM, g: 8.87, parent: 'sun', a: 0.723 * AU, phase: 4.4, landable: true,
    atmo: { h: 110 * KM, rho0: 30, H: 9 * KM, color: [1.0, 0.82, 0.45], density: 1.6, opaqueClouds: true } },
  { id: 'earth', type: 'rocky', R: 600 * KM, g: 9.81, parent: 'sun', a: 1.0 * AU, phase: 0, landable: true,
    atmo: { h: 70 * KM, rho0: 1.225, H: 5.6 * KM, color: [0.3, 0.55, 1.0], density: 1.0 } },
  { id: 'moon', type: 'rocky', R: 164 * KM, g: 1.62, parent: 'earth', a: 36000 * KM, phase: 1.3, landable: true },
  { id: 'mars', type: 'rocky', R: 320 * KM, g: 3.72, parent: 'sun', a: 1.524 * AU, phase: 0.9, landable: true,
    atmo: { h: 45 * KM, rho0: 0.03, H: 6 * KM, color: [0.95, 0.62, 0.4], density: 0.35 } },
  { id: 'jupiter', type: 'gas', R: 6590 * KM, g: 24.8, parent: 'sun', a: 5.203 * AU, phase: 3.3,
    atmo: { h: 250 * KM, rho0: 0.2, H: 25 * KM, color: [0.85, 0.75, 0.6], density: 0.6 } },
  { id: 'europa', type: 'rocky', R: 147 * KM, g: 1.31, parent: 'jupiter', a: 63300 * KM, phase: 0.4, landable: true },
  { id: 'saturn', type: 'gas', R: 5490 * KM, g: 10.4, parent: 'sun', a: 9.537 * AU, phase: 5.2, rings: true,
    atmo: { h: 250 * KM, rho0: 0.2, H: 25 * KM, color: [0.9, 0.82, 0.62], density: 0.6 } },
  { id: 'titan', type: 'rocky', R: 243 * KM, g: 1.35, parent: 'saturn', a: 111400 * KM, phase: 2.6, landable: true,
    atmo: { h: 120 * KM, rho0: 5.3, H: 14 * KM, color: [1.0, 0.65, 0.25], density: 2.2, opaqueClouds: true } },
  { id: 'uranus', type: 'gas', R: 2390 * KM, g: 8.87, parent: 'sun', a: 19.19 * AU, phase: 1.7,
    atmo: { h: 150 * KM, rho0: 0.2, H: 20 * KM, color: [0.55, 0.85, 0.9], density: 0.6 } },
  { id: 'neptune', type: 'gas', R: 2320 * KM, g: 11.15, parent: 'sun', a: 30.07 * AU, phase: 4.0,
    atmo: { h: 150 * KM, rho0: 0.2, H: 20 * KM, color: [0.35, 0.5, 1.0], density: 0.6 } },
];

export const bodies = {};
export const bodyList = [];

for (const d of BODY_DEFS) {
  const b = { ...d, children: [] };
  b.mu = b.g * b.R * b.R;
  bodies[b.id] = b;
  bodyList.push(b);
}
for (const b of bodyList) {
  if (b.parent) {
    b.parentBody = bodies[b.parent];
    b.parentBody.children.push(b);
    b.n = Math.sqrt(b.parentBody.mu / (b.a * b.a * b.a)); // mean motion
    b.period = 2 * Math.PI / b.n;
    b.soi = b.a * Math.pow(b.mu / b.parentBody.mu, 0.4);
    b.vOrb = Math.sqrt(b.parentBody.mu / b.a);
  } else {
    b.soi = 1e14;
  }
}

// position of body relative to its parent at time t
export function relPos(b, t) {
  const th = b.phase + b.n * t;
  return { x: b.a * Math.cos(th), y: 0, z: -b.a * Math.sin(th) };
}
export function relVel(b, t) {
  const th = b.phase + b.n * t;
  const s = b.a * b.n;
  return { x: -s * Math.sin(th), y: 0, z: -s * Math.cos(th) };
}
// absolute (heliocentric) position
export function absPos(b, t) {
  let p = { x: 0, y: 0, z: 0 };
  while (b && b.parentBody) { const r = relPos(b, t); p.x += r.x; p.y += r.y; p.z += r.z; b = b.parentBody; }
  return p;
}
export function absVel(b, t) {
  let p = { x: 0, y: 0, z: 0 };
  while (b && b.parentBody) { const r = relVel(b, t); p.x += r.x; p.y += r.y; p.z += r.z; b = b.parentBody; }
  return p;
}
// position of body `b` relative to body `ref` (any two bodies)
export function posRelTo(b, ref, t) { return V.sub(absPos(b, t), absPos(ref, t)); }

// path from root down to body
export function chain(b) { const c = []; while (b) { c.unshift(b); b = b.parentBody; } return c; }

// Surface gravity check / helpers
export function atmoDensity(b, alt) {
  if (!b.atmo || alt > b.atmo.h) return 0;
  return b.atmo.rho0 * Math.exp(-Math.max(alt, 0) / b.atmo.H);
}

export function lowOrbitAlt(b) {
  if (b.type === 'gas') return b.R * 0.25;
  if (b.atmo) return b.atmo.h + Math.max(10000, b.R * 0.02);
  return Math.max(12000, b.R * 0.07);
}

// launch site faces the Sun in the morning sky (Earth starts at +X from the Sun)
export const LAUNCH_SITE_DIR = V.norm({ x: -0.8, y: 0.0, z: 0.6 });
