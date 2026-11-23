// Pure terrain node mesh generation (runs in Web Workers, or on the main thread as fallback).
import { sample } from './terrain.js';
import { bodies } from './bodies.js';

export const N = 32;

const FACES = [
  [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
  [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
  [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
];
export function cubeToSphere(f, s, t, out) {
  const F = FACES[f];
  const x = F[0][0] + F[1][0] * s + F[2][0] * t;
  const y = F[0][1] + F[1][1] * s + F[2][1] * t;
  const z = F[0][2] + F[1][2] * s + F[2][2] * t;
  const x2 = x * x, y2 = y * y, z2 = z * z;
  out.x = x * Math.sqrt(1 - y2 / 2 - z2 / 2 + y2 * z2 / 3);
  out.y = y * Math.sqrt(1 - z2 / 2 - x2 / 2 + z2 * x2 / 3);
  out.z = z * Math.sqrt(1 - x2 / 2 - y2 / 2 + x2 * y2 / 3);
  return out;
}

export function genNode(bodyId, face, x0, y0, size) {
  const b = bodies[bodyId], R = b.R;
  const W = N + 1, B = N + 3;
  const worldSize = R * Math.PI / 2 * (size / 2);
  const grid = new Float64Array(B * B * 3);
  const cols = new Float32Array(W * W * 3);
  const extra = new Float32Array(W * W * 2);
  const out = { h: 0, r: 0, g: 0, b: 0, water: 0 };
  const d = { x: 0, y: 0, z: 0 };
  const detail = worldSize / N * 1.2;
  const isEarth = bodyId === 'earth';
  for (let j = -1; j <= N + 1; j++) for (let i = -1; i <= N + 1; i++) {
    const s = x0 + size * i / N, t = y0 + size * j / N;
    cubeToSphere(face, s, t, d);
    const edge = i < 0 || j < 0 || i > N || j > N;
    sample(b, d, detail, out);
    const h = out.water ? Math.max(out.h, 0) : out.h;
    const k = ((j + 1) * B + (i + 1)) * 3;
    grid[k] = d.x * (R + h); grid[k + 1] = d.y * (R + h); grid[k + 2] = d.z * (R + h);
    if (!edge) {
      const m = j * W + i;
      cols[m * 3] = out.r; cols[m * 3 + 1] = out.g; cols[m * 3 + 2] = out.b;
      extra[m * 2] = out.water;
      if (isEarth && !out.water) {
        const cn = Math.sin(d.x * 410) * Math.sin(d.y * 380 + 1.3) * Math.sin(d.z * 450 + 2.1);
        const lum = out.g > 0.05 && out.g < 0.32 && out.h < 1500 ? Math.max(0, cn - 0.55) * 4 : 0;
        extra[m * 2 + 1] = Math.min(1, lum);
      }
    }
  }
  const ci = ((N / 2 + 1) * B + (N / 2 + 1)) * 3;
  const cx = grid[ci], cy = grid[ci + 1], cz = grid[ci + 2];
  const nV = W * W + 4 * W;
  const pos = new Float32Array(nV * 3), nor = new Float32Array(nV * 3), col = new Float32Array(nV * 3), ext = new Float32Array(nV * 2), duv = new Float32Array(nV * 2);
  const faceM = R * Math.PI / 2;
  const P = 512;
  const u0 = Math.floor(((x0 + 1) / 2 * faceM) / P) * P, v0 = Math.floor(((y0 + 1) / 2 * faceM) / P) * P;
  let rad2 = 0;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const m = j * W + i;
    const k = ((j + 1) * B + (i + 1)) * 3;
    const px = grid[k] - cx, py = grid[k + 1] - cy, pz = grid[k + 2] - cz;
    pos[m * 3] = px; pos[m * 3 + 1] = py; pos[m * 3 + 2] = pz;
    rad2 = Math.max(rad2, px * px + py * py + pz * pz);
    const kl = k - 3, kr = k + 3, kd = k - B * 3, ku = k + B * 3;
    const ax = grid[kr] - grid[kl], ay = grid[kr + 1] - grid[kl + 1], az = grid[kr + 2] - grid[kl + 2];
    const bx = grid[ku] - grid[kd], by = grid[ku + 1] - grid[kd + 1], bz = grid[ku + 2] - grid[kd + 2];
    let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
    if (nx * grid[k] + ny * grid[k + 1] + nz * grid[k + 2] < 0) { nx = -nx; ny = -ny; nz = -nz; }
    const nl = Math.hypot(nx, ny, nz) || 1;
    nor[m * 3] = nx / nl; nor[m * 3 + 1] = ny / nl; nor[m * 3 + 2] = nz / nl;
    col[m * 3] = cols[m * 3]; col[m * 3 + 1] = cols[m * 3 + 1]; col[m * 3 + 2] = cols[m * 3 + 2];
    ext[m * 2] = extra[m * 2]; ext[m * 2 + 1] = extra[m * 2 + 1];
    const s = x0 + size * i / N, t = y0 + size * j / N;
    duv[m * 2] = (s + 1) / 2 * faceM - u0; duv[m * 2 + 1] = (t + 1) / 2 * faceM - v0;
  }
  // skirts (short: just enough to hide LOD cracks)
  const skirt = Math.min(worldSize * 0.012 + 4, 1500);
  const edges = [(k) => k, (k) => N * W + k, (k) => k * W, (k) => k * W + N];
  for (let e = 0; e < 4; e++) for (let k = 0; k <= N; k++) {
    const src = edges[e](k), dst = W * W + e * W + k;
    const sx = pos[src * 3] + cx, sy = pos[src * 3 + 1] + cy, sz = pos[src * 3 + 2] + cz;
    const l = Math.hypot(sx, sy, sz);
    const f = (l - skirt) / l;
    pos[dst * 3] = sx * f - cx; pos[dst * 3 + 1] = sy * f - cy; pos[dst * 3 + 2] = sz * f - cz;
    nor[dst * 3] = nor[src * 3]; nor[dst * 3 + 1] = nor[src * 3 + 1]; nor[dst * 3 + 2] = nor[src * 3 + 2];
    col[dst * 3] = col[src * 3]; col[dst * 3 + 1] = col[src * 3 + 1]; col[dst * 3 + 2] = col[src * 3 + 2];
    ext[dst * 2] = ext[src * 2]; ext[dst * 2 + 1] = ext[src * 2 + 1];
    duv[dst * 2] = duv[src * 2]; duv[dst * 2 + 1] = duv[src * 2 + 1];
  }
  return { pos, nor, col, ext, duv, center: [cx, cy, cz], radius: Math.sqrt(rad2) };
}
