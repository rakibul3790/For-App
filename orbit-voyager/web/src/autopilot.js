// Autopilot: ascent, circularize, interplanetary transfer (porkchop + Lambert), capture, landing, re-entry.
import { V, kepler, lambert, elements, angleXZ, wrap2Pi, wrapPi } from './orbit.js';
import { bodies, relPos, relVel, lowOrbitAlt, chain, atmoDensity } from './bodies.js';
import { surfaceHeight, G0 } from './vehicle.js';

const Y = { x: 0, y: 1, z: 0 };
const tang = (r) => V.norm(V.cross(Y, r)); // prograde horizontal direction at position r (planar)


const performanceNow = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

// time until vehicle leaves body's SOI or enters a child SOI (seconds); large if none within horizon
export function predictSOIEvent(r, v, b, t0) {
  const el = elements(r, v, b.mu);
  const horizon = isFinite(el.period) ? el.period * 1.02 : Math.max(1e5, 4 * b.soi / Math.max(V.len(v), 1));
  const N = 400;
  let prev = 0;
  for (let i = 1; i <= N; i++) {
    const tau = horizon * i / N;
    const s = kepler(r, v, tau, b.mu);
    let hit = b.parentBody && V.len(s.r) > b.soi;
    if (!hit) for (const c of b.children) if (V.dist(s.r, relPos(c, t0 + tau)) < c.soi) { hit = true; break; }
    if (hit) {
      // refine by bisection
      let lo = prev, hi = tau;
      for (let k = 0; k < 30; k++) {
        const mid = (lo + hi) / 2;
        const sm = kepler(r, v, mid, b.mu);
        let h = b.parentBody && V.len(sm.r) > b.soi;
        if (!h) for (const c of b.children) if (V.dist(sm.r, relPos(c, t0 + mid)) < c.soi) { h = true; break; }
        if (h) hi = mid; else lo = mid;
      }
      return lo;
    }
    prev = tau;
  }
  return 1e12;
}

export const WARP_LEVELS = [1, 2, 4, 10, 30, 100, 300, 1000, 3000, 10000, 30000, 100000, 300000, 1000000, 3000000, 10000000];

export function warpFor(timeLeft, realSec = 1.6) {
  let w = 1;
  for (const L of WARP_LEVELS) if (L * realSec <= timeLeft) w = L;
  return w;
}

// ---------- route planning ----------
export function route(from, to) {
  if (from === to) return [];
  const a = chain(from), b = chain(to);
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const common = a[i - 1];
  const legs = [];
  let cur = from;
  // go up until cur's parent is common (or cur is common)
  while (cur !== common && cur.parentBody !== common) { legs.push({ type: 'up', to: cur.parentBody }); cur = cur.parentBody; }
  const down = b.slice(i); // bodies below common toward target
  if (cur !== common) {
    // cur is a child of common
    if (down.length && down[0] !== cur) { legs.push({ type: 'side', to: down[0] }); cur = down[0]; down.shift(); }
    else if (!down.length) { legs.push({ type: 'up', to: common }); cur = common; }
    else down.shift();
  }
  for (const d of down) { legs.push({ type: 'down', to: d }); cur = d; }
  return legs;
}

// periapsis radius to use when arriving at body `b` (next leg may need high orbit)
export function arrivalRp(b, nextLeg, landHome) {
  if (landHome && b.id === 'earth' && !nextLeg) return b.R + 32000;
  if (nextLeg && nextLeg.type === 'down') return nextLeg.to.a * 0.8;
  return b.R + lowOrbitAlt(b);
}

function captureDv(b, vinf, rp) { return Math.sqrt(vinf * vinf + 2 * b.mu / rp) - Math.sqrt(b.mu / rp); }
function escapeDv(b, vinf, r0) { return Math.sqrt(vinf * vinf + 2 * b.mu / r0) - Math.sqrt(b.mu / r0); }

// side transfer porkchop between siblings `from`->`to` around parent; r0: parking radius around from
export function planSide(from, to, t0, r0, rpArr, aero = false) {
  const P = from.parentBody, mu = P.mu;
  const aT = (from.a + to.a) / 2;
  const tH = Math.PI * Math.sqrt(aT * aT * aT / mu);
  const syn = 2 * Math.PI / Math.abs(from.n - to.n);
  let best = null;
  const evalAt = (td, tof) => {
    const r1 = relPos(from, td), r2 = relPos(to, td + tof);
    const L = lambert(r1, r2, tof, mu);
    if (!L) return null;
    const vinfD = V.sub(L.v1, relVel(from, td));
    const vinfA = V.sub(L.v2, relVel(to, td + tof));
    const dvD = escapeDv(from, V.len(vinfD), r0);
    const dvA = aero ? 0 : captureDv(to, V.len(vinfA), rpArr);
    return { td, tof, cost: dvD + dvA + (td - t0) * 1e-9, dvD, dvA, vinfD, vinfA: V.len(vinfA) };
  };
  const search = (tdA, tdB, nT, tofA, tofB, nF) => {
    for (let i = 0; i <= nT; i++) {
      const td = tdA + (tdB - tdA) * i / nT;
      for (let j = 0; j <= nF; j++) {
        const tof = tofA + (tofB - tofA) * j / nF;
        const e = evalAt(td, tof);
        if (e && (!best || e.cost < best.cost)) best = e;
      }
    }
  };
  const start = t0 + 600;
  search(start, start + Math.min(syn, 40 * tH), 140, 0.55 * tH, 1.5 * tH, 18);
  if (!best) return null;
  for (let k = 0; k < 3; k++) {
    const dT = Math.min(syn, 40 * tH) / 140 / Math.pow(4, k), dF = tH / 18 / Math.pow(4, k);
    const b0 = best;
    search(Math.max(start, b0.td - 2 * dT), b0.td + 2 * dT, 16, Math.max(0.3 * tH, b0.tof - 2 * dF), b0.tof + 2 * dF, 16);
  }
  best.tArr = best.td + best.tof;
  return best;
}

// down transfer: vehicle state (r,v) around parent at t0 -> child `to`
export function planDown(par, to, r, v, t0, rpArr) {
  const mu = par.mu;
  const el = elements(r, v, mu);
  const rv = V.len(r);
  const aT = (rv + to.a) / 2;
  const tH = Math.PI * Math.sqrt(aT * aT * aT / mu);
  const per = isFinite(el.period) ? el.period : 3600;
  let best = null;
  const evalAt = (td, tof) => {
    const s = kepler(r, v, td - t0, mu);
    const tgt = relPos(to, td + tof);
    let L = lambert(s.r, tgt, tof, mu);
    if (!L) return null;
    const vinfA = V.len(V.sub(L.v2, relVel(to, td + tof)));
    const dvD = V.len(V.sub(L.v1, s.v));
    const dvA = captureDv(to, vinfA, rpArr);
    return { td, tof, cost: dvD + dvA, dvD, dvA, vinfA };
  };
  const search = (tdA, tdB, nT, tofA, tofB, nF) => {
    for (let i = 0; i <= nT; i++) {
      const td = tdA + (tdB - tdA) * i / nT;
      for (let j = 0; j <= nF; j++) {
        const tof = tofA + (tofB - tofA) * j / nF;
        const e = evalAt(td, tof);
        if (e && (!best || e.cost < best.cost)) best = e;
      }
    }
  };
  const start = t0 + 240;
  const span = Math.max(per * 1.05, 1);
  search(start, start + span, 72, 0.6 * tH, 1.4 * tH, 20);
  if (!best) return null;
  for (let k = 0; k < 3; k++) {
    const dT = span / 72 / Math.pow(4, k), dF = 0.8 * tH / 20 / Math.pow(4, k);
    const b0 = best;
    search(Math.max(start, b0.td - 2 * dT), b0.td + 2 * dT, 12, Math.max(0.3 * tH, b0.tof - 2 * dF), b0.tof + 2 * dF, 12);
  }
  best.tArr = best.td + best.tof;
  return best;
}

// aim point offset so that the approach passes target at impact parameter b (prograde)
function aimPoint(to, tArr, vinfVec, rp) {
  const vinf = V.len(vinfVec);
  const b = rp * Math.sqrt(1 + 2 * to.mu / (rp * vinf * vinf));
  const d = V.norm(V.cross(vinfVec, Y));
  return V.add(relPos(to, tArr), V.scale(d, b));
}

// rotate velocity in plane so periapsis = rp, prograde
export function fixPeriapsis(r, v, mu, rp) {
  const rn = V.len(r), vn = V.len(v);
  const vp2 = vn * vn - 2 * mu / rn + 2 * mu / rp;
  if (vp2 <= 0) return v;
  const h = rp * Math.sqrt(vp2);
  let s = h / (rn * vn);
  if (s > 1) s = 1;
  const alpha = Math.PI - Math.asin(s);
  const rh = V.scale(r, 1 / rn), th = tang(r);
  return V.scale(V.add(V.scale(rh, Math.cos(alpha)), V.scale(th, Math.sin(alpha))), vn);
}

// ---------- Autopilot ----------
export class Autopilot {
  constructor(game) {
    this.game = game;
    this.mode = null; // 'ascent' | 'transfer' | 'land' | 'circ' | null
    this.phase = '';
    this.msg = '';
    this.dir = null; // desired pointing
    this.desiredWarp = 1;
    this.legs = [];
    this.plan = null;
  }
  get veh() { return this.game.veh; }
  get t() { return this.game.t; }
  active() { return !!this.mode; }
  stop(msgKey) {
    this.mode = null; this.phase = ''; this.dir = null; this.desiredWarp = 1;
    this.veh.throttle = 0;
    if (msgKey) this.game.notify(msgKey);
  }

  // ---- commands
  startAscent() {
    const veh = this.veh;
    this.mode = 'ascent'; this.phase = 'pre';
    this.targetAlt = lowOrbitAlt(veh.body);
    this.after = null;
  }
  startCirc() { this.mode = 'circ'; this.phase = 'wait'; }
  startLand() { this.mode = 'land'; this.phase = 'init'; }
  startTransfer(target, landHome = false) {
    const veh = this.veh;
    this.finalTarget = target; this.landHome = landHome;
    const legs = route(veh.body, target);
    if (!legs.length) return false;
    this.legs = legs; this.legIdx = 0;
    this.mode = 'transfer'; this.phase = 'leg';
    if (veh.landed) { this.pendingTransfer = true; this.mode = 'ascent'; this.phase = 'pre'; this.targetAlt = lowOrbitAlt(veh.body); }
    return true;
  }

  // estimated burn time for dv with current stage(s)
  burnTime(dv) {
    const veh = this.veh;
    const { F } = veh.thrustInfo();
    let FF = F;
    if (!FF) { // engine not lit (e.g. coasting) – estimate using active stage params
      const k = veh.activeStageKey(); if (!k) return Infinity;
      FF = veh.parts[k].thrust;
    }
    const m = veh.mass();
    const k = veh.activeStageKey();
    const isp = k ? veh.parts[k].ispVac : 300;
    const mdot = FF / (isp * G0);
    const m1 = m / Math.exp(dv / (isp * G0));
    return (m - m1) / mdot;
  }

  ensureEngine() {
    const veh = this.veh;
    const k = veh.activeStageKey();
    if (!k) return false;
    const P = veh.parts;
    // stage when active stage is dry
    const dry = (veh.unlimitedFuel ? false : (k === 'core' ? P.core.fuel <= 0 : P[k].fuel <= 0));
    if (P.boosters.attached && P.boosters.lit && P.boosters.fuel <= 0 && !veh.unlimitedFuel) { this.stageTo('boosters'); }
    if (dry) {
      if (k === 'core') this.stageTo('core');
      else if (k === 'upper') this.stageTo('upper');
      else return false; // lander dry
    }
    if (!P[veh.activeStageKey()]?.lit) {
      const kk = veh.activeStageKey(); if (kk) P[kk].lit = true;
    }
    return true;
  }
  stageTo(name) { this.veh.doAction(name); }

  // ---- main update (called every physics frame before vehicle step)
  update(dt) {
    if (!this.mode) return;
    const veh = this.veh;
    if (veh.crashed) { this.stop(); return; }
    this.desiredWarp = 1;
    switch (this.mode) {
      case 'ascent': this.ascent(dt); break;
      case 'circ': this.circ(dt); break;
      case 'transfer': this.transfer(dt); break;
      case 'land': this.land(dt); break;
    }
  }

  point(dir) { this.dir = dir; }
  aligned(tol = 0.08) {
    if (!this.dir) return true;
    const f = this.veh.forward();
    return Math.acos(Math.max(-1, Math.min(1, V.dot(f, V.norm(this.dir))))) < tol;
  }

  // ----- ascent to low orbit
  ascent(dt) {
    const veh = this.veh, b = veh.body;
    const up = veh.up();
    const alt = veh.altitude();
    const east = tang(veh.r);
    const el = veh.orbit();
    const apAlt = el.ra - b.R;
    const dense = b.atmo && b.atmo.rho0 >= 0.5;
    const turnTop = dense ? b.atmo.h * 0.72 : b.atmo ? Math.max(9000, b.atmo.h * 0.3) : Math.max(2500, b.R * 0.03);
    this.msg = 'ap_ascent';
    if (this.phase === 'pre') {
      if (veh.onPad) { this.game.startCountdown(); this.phase = 'countdown'; return; }
      veh.parts[veh.activeStageKey()].lit = true;
      veh.throttle = 1; this.phase = 'climb';
    }
    if (this.phase === 'countdown') { this.point(up); if (!veh.onPad || veh.parts.core.lit) this.phase = 'climb'; return; }
    if (this.phase === 'climb') {
      this.ensureEngine();
      const vs = V.len(veh.v);
      let pitch = 0; // from vertical
      const start = dense ? 900 : b.atmo ? 400 : 120;
      if (alt > start && vs > (dense ? 60 : 15)) pitch = (Math.PI / 2) * Math.pow(Math.min(1, (alt - start) / (turnTop - start)), dense ? 0.5 : 0.45);
      if (!b.atmo) pitch = Math.max(pitch, Math.min(1.4, (alt - start) / 300));
      pitch = Math.min(pitch, 1.48);
      // once well above atmosphere, follow prograde but keep apoapsis rising
      let dir = V.add(V.scale(up, Math.cos(pitch)), V.scale(east, Math.sin(pitch)));
      const vv = V.dot(veh.v, up);
      if (alt > turnTop && vv < 0) dir = V.add(V.scale(up, 0.25), east);
      this.point(dir);
      // throttle limit (max ~3.2 g, gentler through max-Q)
      const { F } = veh.thrustInfo();
      const m = veh.mass();
      const maxA = (b.atmo && alt < 25000 ? 2.4 : 3.2) * G0;
      veh.throttle = F > 0 ? Math.max(0.3, Math.min(1, (maxA * m) / F)) : 1;
      // jettison escape tower + fairing at altitude
      const atmoTop = b.atmo ? b.atmo.h : 0;
      if (veh.parts.les.attached && !veh.parts.core.attached && alt > atmoTop * 0.6) this.stageTo('les');
      if (veh.parts.fairing.attached && alt > atmoTop * 0.8 && !veh.parts.core.attached) this.stageTo('fairing');
      if (apAlt >= this.targetAlt && alt > this.targetAlt * 0.25) { veh.throttle = 0; this.phase = 'coast'; }
      return;
    }
    if (this.phase === 'coast') {
      this.point(V.norm(veh.v));
      if (b.atmo && alt < b.atmo.h && apAlt < this.targetAlt - 300) { this.ensureEngine(); veh.throttle = 0.25; }
      else veh.throttle = 0;
      if (veh.parts.les.attached && !veh.parts.core.attached && alt > (b.atmo ? b.atmo.h * 0.6 : 0)) this.stageTo('les');
      if (veh.parts.fairing.attached && (!b.atmo || alt > b.atmo.h * 0.85)) { if (veh.parts.core.attached) this.stageTo('core'); this.stageTo('fairing'); }
      // core stage usually too heavy to circularize efficiently: drop it if near empty
      const dvNeed = Math.sqrt(b.mu / el.ra) - Math.sqrt(b.mu * (2 / el.ra - 1 / el.a));
      const bt = this.burnTime(Math.max(dvNeed, 1));
      if (!(dense && alt < b.atmo.h)) this.desiredWarp = warpFor(el.tAp - bt / 2 - 6);
      else this.desiredWarp = 4;
      if (el.tAp < bt / 2 + 2 || V.dot(veh.v, up) < 0) { this.phase = 'circ'; this.circState = null; }
      return;
    }
    if (this.phase === 'circ') {
      if (this.circBurn(dt, 'now')) this.finishAscent();
      return;
    }
  }
  finishAscent() {
    const veh = this.veh;
    veh.throttle = 0;
    if (veh.parts.les.attached) this.stageTo('les');
    if (veh.parts.fairing.attached) this.stageTo('fairing');
    if (this.pendingTransfer) {
      this.pendingTransfer = false;
      this.legs = route(veh.body, this.finalTarget); this.legIdx = 0;
      this.mode = 'transfer'; this.phase = 'leg';
      this.game.notify('ap_orbit_reached');
      return;
    }
    this.stop('ap_orbit_reached');
  }

  // closed-loop circularization; returns true when done
  circBurn(dt, when = 'now') {
    const veh = this.veh, b = veh.body;
    const rn = V.len(veh.r);
    const vc = V.scale(tang(veh.r), Math.sqrt(b.mu / rn));
    const dv = V.sub(vc, veh.v);
    const dvn = V.len(dv);
    if (!this.ensureEngine()) { veh.throttle = 0; return true; }
    this.point(dv);
    const { F } = veh.thrustInfo();
    const m = veh.mass();
    if (dvn < 0.6) { veh.throttle = 0; return true; }
    if (!this.aligned(0.12)) { veh.throttle = 0; return false; }
    const a = F / m || 1;
    veh.throttle = Math.max(0.03, Math.min(1, dvn / (a * 0.6)));
    return false;
  }

  circ(dt) {
    const veh = this.veh, b = veh.body;
    const el = veh.orbit();
    this.msg = 'ap_circ';
    if (this.phase === 'wait') {
      const atAp = el.e < 1 && isFinite(el.ra) && el.ra < b.soi;
      const tEv = atAp ? el.tAp : el.tPe;
      const rEv = atAp ? el.ra : el.rp;
      const vEv = Math.sqrt(b.mu * (2 / rEv - 1 / el.a));
      const dvNeed = Math.abs(Math.sqrt(b.mu / rEv) - vEv);
      const bt = this.burnTime(dvNeed);
      // pre-orient along predicted burn direction
      const s = kepler(veh.r, veh.v, Math.max(0, tEv), b.mu);
      this.point(V.sub(V.scale(tang(s.r), Math.sqrt(b.mu / V.len(s.r))), s.v));
      this.desiredWarp = this.aligned(0.2) ? warpFor(tEv - bt / 2 - 6) : 1;
      if (tEv <= bt / 2 + 1 || el.e < 0.002) this.phase = 'burn';
      return;
    }
    if (this.circBurn(dt)) this.stop('ap_done');
  }

  // ----- transfers
  transfer(dt) {
    const veh = this.veh;
    const leg = this.legs[this.legIdx];
    if (!leg) { this.stop('ap_arrived'); return; }
    const next = this.legs[this.legIdx + 1];
    const t = this.t;
    if (this.phase === 'leg') {
      // need a closed orbit first
      const el = veh.orbit();
      if (el.e >= 1 || veh.landed) { this.stop('ap_need_orbit'); return; }
      this.legRp = arrivalRp(leg.to, next, this.landHome);
      this.plan = null;
      if (leg.type === 'side') {
        const from = veh.body;
        const p = planSide(from, leg.to, t, V.len(veh.r), this.legRp, this.landHome && leg.to.id === 'earth' && !next);
        if (!p) { this.stop('ap_fail'); return; }
        this.plan = p; this.vinfVec = p.vinfD;
        this.phase = 'escape-wait';
      } else if (leg.type === 'up') {
        const B = veh.body, Pb = B.parentBody;
        const vB = relVel(B, t);
        const vneed = Math.sqrt(2 * Pb.mu * this.legRp / (B.a * (B.a + this.legRp)));
        this.vinfVec = V.scale(V.norm(vB), vneed - V.len(vB));
        this.plan = { td: t + 120, dvD: escapeDv(B, V.len(this.vinfVec), V.len(veh.r)) };
        this.phase = 'escape-wait';
      } else {
        const p = planDown(veh.body, leg.to, veh.r, veh.v, t, this.legRp);
        if (!p) { this.stop('ap_fail'); return; }
        this.plan = p; this.phase = 'down-wait';
      }
      this.game.notify('ap_planned', { to: leg.to.id, dv: Math.round(this.plan.dvD + (this.plan.dvA || 0)) });
      return;
    }
    if (this.phase === 'escape-wait' || this.phase === 'escape-burn') return this.escapeLeg(dt, leg);
    if (this.phase === 'down-wait' || this.phase === 'down-burn') return this.downLeg(dt, leg);
    if (this.phase === 'coast') return this.coastLeg(dt, leg, next);
    if (this.phase === 'capture-wait' || this.phase === 'capture') return this.captureLeg(dt, leg, next);
  }

  // events from vehicle (SOI change) — hidden mid-course corrections
  onSOI(ev) {
    if (globalThis.DEBUG_AP) console.log('onSOI', ev.dir, ev.to, this.mode, this.phase);
    if (this.mode !== 'transfer' || this.phase !== 'coast') return;
    const veh = this.veh, t = this.t;
    const leg = this.legs[this.legIdx];
    if (ev.dir === 'out') {
      const P = veh.body;
      if (leg.type === 'up' && P === leg.to) {
        // set descent orbit toward parent periapsis
        const rn = V.len(veh.r);
        const vt = Math.sqrt(2 * P.mu * this.legRp / (rn * (rn + this.legRp)));
        veh.v = V.scale(tang(veh.r), vt);
        this.arrived = true;
      } else if (leg.type === 'side' && P === leg.to.parentBody) {
        // re-solve Lambert from here to target (minimal correction)
        const to = leg.to;
        const aT = (V.len(veh.r) + to.a) / 2;
        const tH = Math.PI * Math.sqrt(aT * aT * aT / P.mu);
        let best = null;
        for (let i = 0; i <= 60; i++) {
          const tof = tH * (0.5 + i / 60);
          const L0 = lambert(veh.r, relPos(to, t + tof), tof, P.mu);
          if (!L0) continue;
          const vinfA = V.sub(L0.v2, relVel(to, t + tof));
          const aim = aimPoint(to, t + tof, vinfA, this.legRp);
          const L = lambert(veh.r, aim, tof, P.mu);
          if (!L) continue;
          const c = V.len(V.sub(L.v1, veh.v)) + (this.landHome && to.id === 'earth' ? 0 : captureDv(to, V.len(vinfA), this.legRp));
          if (!best || c < best.c) best = { c, v: L.v1 };
        }
        if (best) veh.v = best.v;
      }
    } else if (ev.dir === 'in' && veh.body === leg.to) {
      const before = elements(veh.r, veh.v, veh.body.mu);
      veh.v = fixPeriapsis(veh.r, veh.v, veh.body.mu, this.legRp);
      const after = elements(veh.r, veh.v, veh.body.mu);
      if (globalThis.DEBUG_AP) console.log('FIX', veh.body.id, 'rp before', (before.rp/1e3).toFixed(0), 'after', (after.rp/1e3).toFixed(0), 'e', after.e.toFixed(3), 'tPe', after.tPe.toFixed(0), 'r', (V.len(veh.r)/1e3).toFixed(0), 'v', V.len(veh.v).toFixed(0));
      this.arrived = true;
    }
  }

  escapeLeg(dt, leg) {
    const veh = this.veh, b = veh.body, t = this.t;
    const el = veh.orbit();
    const r0 = V.len(veh.r);
    const vinf = V.len(this.vinfVec);
    const e = 1 + r0 * vinf * vinf / b.mu;
    const thInf = Math.acos(-1 / e);
    const phiBurn = angleXZ(this.vinfVec) - thInf;
    const dv = escapeDv(b, vinf, r0);
    const bt = this.burnTime(dv);
    const n = 2 * Math.PI / el.period;
    this.msg = 'ap_depart';
    if (this.phase === 'escape-wait') {
      // time until vehicle reaches burn angle (minus half burn)
      const ang = angleXZ(veh.r);
      let dAng = wrap2Pi(phiBurn - ang - (bt / 2) * n);
      let tTo = dAng / n;
      if (t + tTo < this.plan.td - el.period * 0.5) tTo += Math.ceil((this.plan.td - el.period * 0.5 - t - tTo) / el.period) * el.period;
      this.point(V.norm(veh.v));
      this.desiredWarp = warpFor(tTo - 6);
      this.eta = tTo;
      if (tTo < 1.0 || (tTo > el.period - 1.0 && t > this.plan.td - el.period)) { this.phase = 'escape-burn'; }
      return;
    }
    // burn prograde until hyperbolic excess reached
    if (!this.ensureEngine()) { veh.throttle = 0; this.stop('ap_no_fuel'); return; }
    this.point(V.norm(veh.v));
    const vn = V.len(veh.v);
    const c3 = vn * vn - 2 * b.mu / V.len(veh.r);
    const cur = c3 > 0 ? Math.sqrt(c3) : -Math.sqrt(-c3);
    if (cur >= vinf) {
      veh.throttle = 0; this.phase = 'coast'; this.arrived = false;
      return;
    }
    if (!this.aligned(0.1)) { veh.throttle = 0; return; }
    const { F } = veh.thrustInfo();
    const a = F / veh.mass() || 1;
    const rem = (vinf - cur) * vinf / Math.max(vn, 1);
    veh.throttle = Math.max(0.05, Math.min(1, rem / (a * 0.8)));
  }

  downLeg(dt, leg) {
    const veh = this.veh, b = veh.body, t = this.t;
    const p = this.plan;
    this.msg = 'ap_depart';
    const dvEst = p.dvD;
    const bt = this.burnTime(dvEst);
    if (this.phase === 'down-wait') {
      const tTo = p.td - bt / 2 - t;
      const s = kepler(veh.r, veh.v, Math.max(0, p.td - t), b.mu);
      const L = lambert(s.r, relPos(leg.to, p.tArr), p.tArr - p.td, b.mu);
      if (L) this.point(V.sub(L.v1, s.v));
      this.desiredWarp = this.aligned(0.2) ? warpFor(tTo - 6) : 1;
      this.eta = tTo;
      if (tTo <= 0.5) {
        this.phase = 'down-burn';
        // compute aim using approach velocity
        const L2 = lambert(s.r, relPos(leg.to, p.tArr), p.tArr - p.td, b.mu);
        this.aim = L2 ? aimPoint(leg.to, p.tArr, V.sub(L2.v2, relVel(leg.to, p.tArr)), this.legRp) : relPos(leg.to, p.tArr);
      }
      return;
    }
    if (!this.ensureEngine()) { veh.throttle = 0; this.stop('ap_no_fuel'); return; }
    const tof = p.tArr - t;
    const L = tof > 10 ? lambert(veh.r, this.aim, tof, b.mu) : null;
    if (!L) { veh.throttle = 0; this.phase = 'coast'; this.arrived = false; return; }
    const dv = V.sub(L.v1, veh.v);
    const dvn = V.len(dv);
    this.point(dv);
    if (dvn < 0.5) { veh.throttle = 0; this.phase = 'coast'; this.arrived = false; return; }
    if (!this.aligned(0.12)) { veh.throttle = 0; return; }
    const { F } = veh.thrustInfo();
    const a = F / veh.mass() || 1;
    veh.throttle = Math.max(0.03, Math.min(1, dvn / (a * 0.6)));
  }

  coastLeg(dt, leg, next) {
    const veh = this.veh, b = veh.body;
    veh.throttle = 0;
    this.msg = 'ap_cruise';
    this.point(V.norm(veh.v));
    if (b === leg.to && this.arrived) {
      this.phase = 'capture-wait';
      return;
    }
    // predict time to next SOI event by propagating the conic (cached ~0.25 s real)
    let tEv = 1e12;
    const now = this.t;
    if (!this.evCache || this.evCache.body !== b || this.evCache.legIdx !== this.legIdx || performanceNow() - this.evCache.at > 250) {
      this.evCache = { body: b, legIdx: this.legIdx, at: performanceNow(), tAbs: now + predictSOIEvent(veh.r, veh.v, b, now) };
    }
    tEv = this.evCache.tAbs - now;
    this.eta = tEv;
    this.desiredWarp = Math.max(warpFor(tEv, 1.2), 10);
    if (leg.type === 'up' && this.arrived) {
      // descending to parent: go straight to capture-wait
      this.phase = 'capture-wait';
    }
  }

  captureLeg(dt, leg, next) {
    const veh = this.veh, b = veh.body;
    const el = veh.orbit();
    this.msg = 'ap_capture';
    // home landing: no capture burn, re-entry
    if (this.landHome && !next && b.id === 'earth') { this.mode = 'land'; this.phase = 'reentry-prep'; return; }
    if (this.phase === 'capture-wait') {
      const rp = el.rp;
      const vp = Math.sqrt(b.mu * (2 / rp - 1 / el.a));
      const dvNeed = Math.abs(vp - Math.sqrt(b.mu / rp));
      const bt = this.burnTime(dvNeed);
      const s = kepler(veh.r, veh.v, Math.max(0, el.tPe), b.mu);
      this.point(V.sub(V.scale(tang(s.r), Math.sqrt(b.mu / V.len(s.r))), s.v));
      this.desiredWarp = this.aligned(0.25) ? warpFor(el.tPe - bt / 2 - 6) : 1;
      this.eta = el.tPe;
      if (el.tPe <= bt / 2 + 1) this.phase = 'capture';
      return;
    }
    if (this.circBurn(dt)) {
      this.game.visit(b.id, 'orbit');
      this.legIdx++;
      if (this.legIdx >= this.legs.length) this.stop('ap_arrived');
      else this.phase = 'leg';
    }
  }

  // ----- landing
  land(dt) {
    const veh = this.veh, b = veh.body;
    const up = veh.up();
    const rn = V.len(veh.r);
    const vv = V.dot(veh.v, up);
    const vhVec = V.sub(veh.v, V.scale(up, vv));
    const vh = V.len(vhVec);
    const g = b.mu / (rn * rn);
    const alt = veh.terrainAlt();
    const P = veh.parts;
    if (veh.landed) { veh.throttle = 0; this.stop('ap_landed'); return; }
    if (b.type !== 'rocky') { this.stop('ap_cant_land'); return; }
    const isHome = b.id === 'earth';
    const thick = b.atmo && b.atmo.rho0 > 2;
    this.msg = 'ap_land';
    if (this.phase === 'init') {
      if (veh.orbit().e >= 1) { this.stop('ap_need_orbit'); return; }
      // land with the lander only: drop the big upper stage first
      if (!isHome && P.upper.attached && P.lander.attached) { this.stageTo('upper'); }
      this.phase = 'deorbit';
    }
    if (this.phase === 'deorbit' || this.phase === 'reentry-prep') {
      const el = veh.orbit();
      const aero = b.atmo && b.atmo.rho0 >= 0.5;
      if (this.targetPe === undefined || this.phase === 'reentry-prep') this.targetPe = aero ? (isHome ? 32000 : b.atmo.h * 0.45) : this.safeAlt();
      const targetPe = this.targetPe;
      if (this.phase === 'reentry-prep' || el.rp - b.R <= targetPe + 500) {
        veh.throttle = 0;
        this.phase = aero ? 'entry' : 'descent';
        this.targetPe = undefined;
        return;
      }
      // point retrograde and burn until periapsis lowered
      this.point(V.scale(veh.v, -1));
      if (!this.ensureEngine()) { this.stop('ap_no_fuel'); return; }
      if (!this.aligned(0.1)) { veh.throttle = 0; return; }
      const { F } = veh.thrustInfo();
      const a = F / veh.mass();
      const dvLeft = Math.max(1, (el.rp - b.R - targetPe) * 0.0015);
      veh.throttle = Math.max(0.05, Math.min(1, dvLeft / a));
      return;
    }
    if (this.phase === 'entry') {
      // aerobraking: retrograde (heat shield). Capsule separation at home.
      this.point(V.scale(veh.v, -1));
      veh.throttle = 0;
      const atmoAlt = veh.altitude();
      if (isHome && P.lander.attached && atmoAlt < b.atmo.h * 1.5) {
        if (P.upper.attached) this.stageTo('upper');
        this.stageTo('lander');
      }
      if (atmoAlt > b.atmo.h) this.desiredWarp = warpFor(veh.orbit().tPe * 0.6, 3);
      else if (veh.chutesOn()) this.desiredWarp = alt > 400 ? 100 : 4;
      else this.desiredWarp = atmoAlt > 30000 ? 4 : 2;
      const sp = V.len(veh.v);
      const chuteOk = veh.chutesAvailable() && sp < (thick ? 450 : isHome ? 300 : 380) && atmoAlt < b.atmo.h * (thick ? 0.6 : isHome ? 0.13 : 0.3);
      if (chuteOk) this.stageTo('chutes');
      if (isHome) { if (veh.chutesOn() && alt < 3000) this.point(up); return; }
      // powered final descent when needed
      const aMax = (veh.thrustInfoMax ? 0 : 0) || this.maxAccel();
      const stopH = (vv * vv) / (2 * Math.max(aMax - g, 0.3)) + 200;
      if (alt < stopH * 1.25 + 300 && vv < -2) this.phase = 'final';
      else if (thick && veh.chutesOn() && alt < 120) this.phase = 'final';
      return;
    }
    if (this.phase === 'descent') {
      // vacuum: coast toward periapsis, start braking burn in time
      this.point(V.scale(veh.v, -1));
      veh.throttle = 0;
      const aMax = this.maxAccel();
      const tStop = vh / Math.max(aMax, 0.1);
      const el = veh.orbit();
      const tPe = el.tPe < el.period / 2 ? el.tPe : -1;
      this.desiredWarp = this.aligned(0.2) ? warpFor(Math.min(tPe > 0 ? tPe - tStop * 0.6 : 1e9, 1e9), 3) : 1;
      const stopV = (vv * vv) / (2 * Math.max(aMax - g, 0.2));
      if ((tPe >= 0 && tPe <= tStop * 0.55) || alt < stopV * 1.2 + 400 || vv < -5 && alt < this.safeAlt() * 0.6) this.phase = 'brake';
      return;
    }
    if (b.atmo && veh.chutesAvailable() && V.len(veh.v) < 380 && veh.altitude() < b.atmo.h * 0.3 && this.phase !== 'deorbit') this.stageTo('chutes');
    if (this.phase === 'brake') {
      if (!this.ensureEngine()) { this.stop('ap_no_fuel'); return; }
      const aMax = this.maxAccel();
      const hT = this.brakeHold;
      // hold roughly level while killing horizontal velocity, sink slowly
      const vdT = Math.max(-40, Math.min(15, (Math.min(alt, 5000) - 1200) * -0.0) - Math.min(alt * 0.012, 40));
      let aUp = g - (vh * vh) / rn + 0.6 * (vdT - vv);
      aUp = Math.max(0, Math.min(aMax * 0.97, aUp));
      const aH = Math.sqrt(Math.max(aMax * aMax - aUp * aUp, 0));
      const hd = vh > 0.1 ? V.scale(vhVec, -1 / vh) : V.v();
      const dir = V.add(V.scale(up, aUp), V.scale(hd, aH));
      this.point(dir);
      veh.throttle = this.aligned(0.35) ? 1 : 0;
      const stopV = (vv * vv) / (2 * Math.max(aMax - g, 0.2));
      if (vh < 35 || alt < stopV * 1.1 + 150) this.phase = 'final';
      return;
    }
    if (this.phase === 'final') {
      if (thick && veh.chutesOn() && alt > 150) { veh.throttle = 0; this.point(up); this.desiredWarp = alt > 400 ? 100 : 10; if (P.lander.attached && alt < 3000) P.lander.legs = true; return; }
      if (!this.ensureEngine()) { if (!veh.chutesOn()) this.stop('ap_no_fuel'); return; }
      if (P.lander.attached && alt < 3000) P.lander.legs = true;
      if (veh.chutesOn() && veh.chuteOpen >= 1 && vv > -12 && alt > 400) this.desiredWarp = 100;
      const aMax = this.maxAccel();
      const net = Math.max(aMax - g, 0.2);
      let vdT = -Math.sqrt(2 * 0.55 * net * Math.max(alt - 12, 0));
      vdT = Math.max(vdT, -250);
      if (alt < 40) vdT = -Math.max(1.2, alt * 0.08);
      if (vdT > -1.2) vdT = -1.2;
      const aUp = g + 1.8 * (vdT - vv);
      const aHv = V.scale(vhVec, -0.9);
      let aH = V.len(aHv);
      const maxH = Math.max(aUp, g) * 0.6;
      const aHc = aH > maxH ? V.scale(aHv, maxH / aH) : aHv;
      const desired = V.add(V.scale(up, Math.max(aUp, 0.05)), aHc);
      this.point(alt < 8 ? V.add(up, V.scale(aHc, 0.05)) : desired);
      const need = V.len(desired);
      veh.throttle = aUp <= 0 ? 0 : Math.max(0, Math.min(1, need / aMax));
      if (!this.aligned(0.5)) veh.throttle *= 0.3;
      return;
    }
  }
  maxAccel() {
    const veh = this.veh;
    const k = veh.activeStageKey();
    if (!k) return 0;
    const wasLit = veh.parts[k].lit; veh.parts[k].lit = true;
    const { F } = veh.thrustInfo();
    veh.parts[k].lit = wasLit;
    return F / veh.mass();
  }
  // safe altitude above datum for braking (sample terrain along ground track)
  safeAlt() {
    const veh = this.veh, b = veh.body;
    let maxH = 0;
    const r = veh.r, v = veh.v;
    for (let i = 0; i < 40; i++) {
      const s = kepler(r, v, i * 30, b.mu);
      maxH = Math.max(maxH, surfaceHeight(b, V.norm(s.r), 500));
    }
    this.brakeHold = maxH + 1500;
    return maxH + 2500;
  }
}
