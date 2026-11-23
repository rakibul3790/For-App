// Orbital mechanics in double precision. Vectors are plain {x,y,z} objects.
// Convention: Y is "up" (ecliptic normal); prograde orbits have angular momentum +Y.

export const V = {
  v: (x = 0, y = 0, z = 0) => ({ x, y, z }),
  copy: (a) => ({ x: a.x, y: a.y, z: a.z }),
  set: (o, a) => { o.x = a.x; o.y = a.y; o.z = a.z; return o; },
  add: (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }),
  sub: (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }),
  scale: (a, s) => ({ x: a.x * s, y: a.y * s, z: a.z * s }),
  addScaled: (a, b, s) => ({ x: a.x + b.x * s, y: a.y + b.y * s, z: a.z + b.z * s }),
  dot: (a, b) => a.x * b.x + a.y * b.y + a.z * b.z,
  cross: (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x }),
  len: (a) => Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z),
  len2: (a) => a.x * a.x + a.y * a.y + a.z * a.z,
  norm: (a) => { const l = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z) || 1; return { x: a.x / l, y: a.y / l, z: a.z / l }; },
  dist: (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z),
  lerp: (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t }),
  // rotate vector around +Y by angle (in the prograde sense)
  rotY: (a, ang) => {
    // prograde sense: angle theta where pos=(cos,0,-sin)
    const c = Math.cos(ang), s = Math.sin(ang);
    return { x: a.x * c + a.z * s, y: a.y, z: -a.x * s + a.z * c };
  },
};

// angle of a vector in XZ plane, increasing in prograde direction
export const angleXZ = (a) => Math.atan2(-a.z, a.x);
export const wrapPi = (a) => { a = (a + Math.PI) % (2 * Math.PI); if (a < 0) a += 2 * Math.PI; return a - Math.PI; };
export const wrap2Pi = (a) => { a %= 2 * Math.PI; return a < 0 ? a + 2 * Math.PI : a; };

function stumpff(psi) {
  let c2, c3;
  if (psi > 1e-6) {
    const sp = Math.sqrt(psi);
    c2 = (1 - Math.cos(sp)) / psi;
    c3 = (sp - Math.sin(sp)) / (sp * psi);
  } else if (psi < -1e-6) {
    const sp = Math.sqrt(-psi);
    c2 = (1 - Math.cosh(sp)) / psi;
    c3 = (Math.sinh(sp) - sp) / Math.sqrt(-psi * psi * psi);
  } else {
    c2 = 0.5 - psi / 24 + psi * psi / 720;
    c3 = 1 / 6 - psi / 120 + psi * psi / 5040;
  }
  return [c2, c3];
}

// Kepler propagation via anomalies (robust); falls back to universal variables near parabolic/radial.
export function kepler(r0, v0, dt, mu) {
  if (dt === 0) return { r: V.copy(r0), v: V.copy(v0) };
  const rn = V.len(r0);
  const h = V.cross(r0, v0);
  const hn = V.len(h);
  const vn2 = V.len2(v0);
  if (hn < 1e-6 * rn * Math.sqrt(vn2 + 1e-9)) return keplerU(r0, v0, dt, mu);
  const ev = V.sub(V.scale(V.cross(v0, h), 1 / mu), V.scale(r0, 1 / rn));
  const e = V.len(ev);
  if (Math.abs(e - 1) < 1e-5) return keplerU(r0, v0, dt, mu);
  const p = hn * hn / mu;
  const hh = V.scale(h, 1 / hn);
  let P, Q;
  if (e > 1e-10) { P = V.scale(ev, 1 / e); } else { P = V.scale(r0, 1 / rn); }
  Q = V.cross(hh, P);
  const nu0 = Math.atan2(V.dot(Q, r0), V.dot(P, r0));
  let nu;
  if (e < 1) {
    const a = p / (1 - e * e);
    const n = Math.sqrt(mu / (a * a * a));
    const E0 = 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(nu0 / 2), Math.sqrt(1 + e) * Math.cos(nu0 / 2));
    const M0 = E0 - e * Math.sin(E0);
    let M = (M0 + n * dt) % (2 * Math.PI);
    if (M > Math.PI) M -= 2 * Math.PI; else if (M < -Math.PI) M += 2 * Math.PI;
    let E = e < 0.8 ? M : (M >= 0 ? Math.PI : -Math.PI);
    for (let i = 0; i < 60; i++) {
      const f = E - e * Math.sin(E) - M;
      const d = f / (1 - e * Math.cos(E));
      E -= d;
      if (Math.abs(d) < 1e-13) break;
    }
    nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
  } else {
    const a = p / (1 - e * e); // negative
    const n = Math.sqrt(mu / (-a * a * a));
    const F0 = 2 * Math.atanh(Math.max(-0.999999999999, Math.min(0.999999999999, Math.sqrt((e - 1) / (e + 1)) * Math.tan(nu0 / 2))));
    const M0 = e * Math.sinh(F0) - F0;
    const M = M0 + n * dt;
    let F = Math.abs(M) < 6 * e ? Math.asinh(M / e) : Math.sign(M) * Math.log(2 * Math.abs(M) / e + 1.8);
    for (let i = 0; i < 80; i++) {
      const f = e * Math.sinh(F) - F - M;
      let d = f / (e * Math.cosh(F) - 1);
      if (d > 1) d = 1; else if (d < -1) d = -1;
      F -= d;
      if (Math.abs(d) < 1e-13 * Math.max(1, Math.abs(F))) break;
    }
    nu = 2 * Math.atan(Math.sqrt((e + 1) / (e - 1)) * Math.tanh(F / 2));
  }
  const cn = Math.cos(nu), sn = Math.sin(nu);
  const r = p / (1 + e * cn);
  const k = Math.sqrt(mu / p);
  return {
    r: V.add(V.scale(P, r * cn), V.scale(Q, r * sn)),
    v: V.add(V.scale(P, -k * sn), V.scale(Q, k * (e + cn))),
  };
}

// Universal-variable Kepler propagation. Returns {r, v}.
export function keplerU(r0, v0, dt, mu) {
  if (dt === 0) return { r: V.copy(r0), v: V.copy(v0) };
  const r0n = V.len(r0), v0n2 = V.len2(v0);
  const sqmu = Math.sqrt(mu);
  const rdv = V.dot(r0, v0);
  const alpha = 2 / r0n - v0n2 / mu;
  // reduce dt for closed orbits
  if (alpha > 1e-12) {
    const a = 1 / alpha;
    const P = 2 * Math.PI * Math.sqrt(a * a * a / mu);
    if (Math.abs(dt) > P) dt = dt % P;
  }
  let chi;
  if (alpha > 1e-12) chi = sqmu * dt * alpha;
  else if (alpha < -1e-12) {
    const a = 1 / alpha;
    const sg = Math.sign(dt);
    const arg = (-2 * mu * alpha * dt) / (rdv + sg * Math.sqrt(-mu * a) * (1 - r0n * alpha));
    chi = sg * Math.sqrt(-a) * Math.log(Math.max(arg, 1e-12));
    if (!isFinite(chi)) chi = sg * Math.sqrt(-a);
  } else {
    const h = V.cross(r0, v0);
    const p = V.len2(h) / mu;
    const s = 0.5 * Math.atan(1 / (3 * Math.sqrt(mu / (p * p * p)) * dt));
    const w = Math.atan(Math.cbrt(Math.tan(s)));
    chi = Math.sqrt(p) * 2 / Math.tan(2 * w);
  }
  let r = r0n, psi = 0, c2 = 0.5, c3 = 1 / 6;
  for (let i = 0; i < 60; i++) {
    psi = chi * chi * alpha;
    [c2, c3] = stumpff(psi);
    r = chi * chi * c2 + (rdv / sqmu) * chi * (1 - psi * c3) + r0n * (1 - psi * c2);
    const F = sqmu * dt - chi * chi * chi * c3 - (rdv / sqmu) * chi * chi * c2 - r0n * chi * (1 - psi * c3);
    let d = F / r;
    // damp huge steps (hyperbolic robustness)
    if (Math.abs(d) > Math.abs(chi) + 1e3 && i > 0) d = Math.sign(d) * (Math.abs(chi) + 1e3);
    chi += d;
    if (Math.abs(d) < 1e-9 * Math.max(1, Math.abs(chi))) break;
  }
  psi = chi * chi * alpha;
  [c2, c3] = stumpff(psi);
  r = chi * chi * c2 + (rdv / sqmu) * chi * (1 - psi * c3) + r0n * (1 - psi * c2);
  const f = 1 - (chi * chi / r0n) * c2;
  const g = dt - (chi * chi * chi / sqmu) * c3;
  const gd = 1 - (chi * chi / r) * c2;
  const fd = (sqmu / (r * r0n)) * chi * (psi * c3 - 1);
  return {
    r: { x: f * r0.x + g * v0.x, y: f * r0.y + g * v0.y, z: f * r0.z + g * v0.z },
    v: { x: fd * r0.x + gd * v0.x, y: fd * r0.y + gd * v0.y, z: fd * r0.z + gd * v0.z },
  };
}

// Lambert problem (universal variables, bisection). normal = reference orbit normal for prograde.
// Returns {v1, v2} or null.
export function lambert(r1, r2, tof, mu, normal = { x: 0, y: 1, z: 0 }) {
  const r1n = V.len(r1), r2n = V.len(r2);
  const cosd = Math.max(-1, Math.min(1, V.dot(r1, r2) / (r1n * r2n)));
  const cr = V.cross(r1, r2);
  const tm = V.dot(cr, normal) >= 0 ? 1 : -1;
  const A = tm * Math.sqrt(r1n * r2n * (1 + cosd));
  if (Math.abs(A) < 1e-9 || tof <= 0) return null;
  const sqmu = Math.sqrt(mu);
  let psi = 0, lo = -4 * Math.PI, hi = 4 * Math.PI * Math.PI;
  let c2 = 0.5, c3 = 1 / 6, y = 0;
  for (let i = 0; i < 300; i++) {
    y = r1n + r2n + A * (psi * c3 - 1) / Math.sqrt(c2);
    if (A > 0 && y < 0) {
      // move psi up until y>0
      let k = 0;
      while (y < 0 && k < 200) { psi += 0.1; [c2, c3] = stumpff(psi); y = r1n + r2n + A * (psi * c3 - 1) / Math.sqrt(c2); k++; }
      lo = psi;
    }
    const chi = Math.sqrt(y / c2);
    const dt = (chi * chi * chi * c3 + A * Math.sqrt(y)) / sqmu;
    if (Math.abs(dt - tof) < 1e-7 * tof) break;
    if (dt <= tof) lo = psi; else hi = psi;
    psi = 0.5 * (lo + hi);
    [c2, c3] = stumpff(psi);
  }
  if (!(y > 0)) return null;
  const f = 1 - y / r1n, g = A * Math.sqrt(y / mu), gd = 1 - y / r2n;
  if (!isFinite(g) || Math.abs(g) < 1e-12) return null;
  const v1 = V.scale(V.sub(r2, V.scale(r1, f)), 1 / g);
  const v2 = V.scale(V.sub(V.scale(r2, gd), r1), 1 / g);
  if (!isFinite(v1.x) || !isFinite(v2.x)) return null;
  return { v1, v2 };
}

// Orbital elements summary from state vector.
export function elements(r, v, mu) {
  const rn = V.len(r), vn2 = V.len2(v);
  const h = V.cross(r, v);
  const hn = V.len(h);
  const ev = V.sub(V.scale(V.cross(v, h), 1 / mu), V.scale(r, 1 / rn));
  const e = V.len(ev);
  const energy = vn2 / 2 - mu / rn;
  const a = Math.abs(energy) > 1e-12 ? -mu / (2 * energy) : Infinity;
  const p = hn * hn / mu;
  const rp = p / (1 + e);
  const ra = e < 1 ? 2 * a - rp : Infinity;
  // true anomaly
  let nu;
  if (e > 1e-9) {
    nu = Math.acos(Math.max(-1, Math.min(1, V.dot(ev, r) / (e * rn))));
    if (V.dot(r, v) < 0) nu = 2 * Math.PI - nu;
  } else {
    nu = 0;
  }
  let period = Infinity, tPe = Infinity, tAp = Infinity;
  if (e < 1 && a > 0) {
    period = 2 * Math.PI * Math.sqrt(a * a * a / mu);
    const E = 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(nu / 2), Math.sqrt(1 + e) * Math.cos(nu / 2));
    let M = E - e * Math.sin(E);
    if (M < 0) M += 2 * Math.PI;
    const n = 2 * Math.PI / period;
    tPe = (2 * Math.PI - M) / n;
    if (tPe >= period) tPe -= period;
    tAp = (Math.PI - M) / n;
    if (tAp < 0) tAp += period;
  } else if (e > 1) {
    const F = 2 * Math.atanh(Math.sqrt((e - 1) / (e + 1)) * Math.tan(nu / 2));
    const M = e * Math.sinh(F) - F;
    const n = Math.sqrt(mu / Math.pow(-a, 3));
    tPe = -M / n; // negative if past periapsis
  }
  return { a, e, ev, h, hn, rp, ra, nu, period, tPe, tAp, energy, p };
}

// Sample orbit points (body-relative) for drawing. Returns array of {x,y,z}.
export function sampleOrbit(r, v, mu, maxR, n = 160) {
  const el = elements(r, v, mu);
  const pts = [];
  if (el.e < 1 && el.ra < maxR) {
    const P = el.period;
    for (let i = 0; i <= n; i++) pts.push(kepler(r, v, (P * i) / n, mu).r);
  } else {
    // hyperbolic or escaping ellipse: sample in true anomaly until maxR
    const eh = V.norm(el.h), ep = el.e > 1e-9 ? V.scale(el.ev, 1 / el.e) : V.norm(r);
    const q = V.cross(eh, ep);
    const nuMax = el.e >= 1 ? Math.acos(Math.max(-1, Math.min(1, (el.p / maxR - 1) / el.e))) : Math.acos(Math.max(-1, Math.min(1, (el.p / maxR - 1) / el.e)));
    let nu0 = el.nu > Math.PI ? el.nu - 2 * Math.PI : el.nu;
    for (let i = 0; i <= n; i++) {
      const nu = nu0 + (nuMax - nu0) * (i / n);
      const rr = el.p / (1 + el.e * Math.cos(nu));
      if (rr < 0 || rr > maxR * 1.01) continue;
      pts.push(V.add(V.scale(ep, rr * Math.cos(nu)), V.scale(q, rr * Math.sin(nu))));
    }
  }
  return pts;
}
