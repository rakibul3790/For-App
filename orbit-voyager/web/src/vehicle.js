// Rocket definition + flight physics (patched conics, double precision).
import * as THREE from 'three';
import { V, kepler, elements } from './orbit.js';
import { bodies, relPos, relVel, atmoDensity, LAUNCH_SITE_DIR } from './bodies.js';
import { sample } from './terrain.js';

export const G0 = 9.80665;

// Part stack, bottom -> top. Heights in metres, masses in kg, thrust in N.
export function makeParts() {
  return {
    boosters: { attached: true, dry: 8000, fuel: 80000, maxFuel: 80000, thrust: 1800000, ispSL: 268, ispVac: 290, height: 36, lit: false },
    core: { attached: true, dry: 15000, fuel: 150000, maxFuel: 150000, thrust: 2500000, thrustVac: 2750000, ispSL: 290, ispVac: 320, height: 39.5, lit: false },
    upper: { attached: true, dry: 4000, fuel: 40000, maxFuel: 40000, thrust: 400000, ispSL: 250, ispVac: 350, height: 16.5, lit: false },
    fairing: { attached: true, dry: 1500, height: 0 },
    lander: { attached: true, dry: 4000, fuel: 16000, maxFuel: 16000, thrust: 150000, ispSL: 280, ispVac: 340, height: 5.6, lit: false, legs: false, chutes: false, chutesUsed: false },
    capsule: { attached: true, dry: 3000, height: 4.2, chutes: false, chutesUsed: false },
    les: { attached: true, dry: 1000, height: 0 },
  };
}
// order of engine stages from bottom
const ENGINE_ORDER = ['core', 'upper', 'lander'];

export const STAGE_ACTIONS = ['launch', 'boosters', 'core', 'les', 'fairing', 'upper', 'lander', 'chutes'];

const tmpS = { h: 0, r: 0, g: 0, b: 0, water: 0 };
export function surfaceHeight(b, dir, detail = 1) {
  if (b.type !== 'rocky') return 0;
  const s = sample(b, dir, detail, tmpS);
  return s.water ? Math.max(0, s.h) : s.h;
}

export class Vehicle {
  constructor() { this.reset(); }

  reset() {
    this.parts = makeParts();
    this.body = bodies.earth;
    const up = LAUNCH_SITE_DIR;
    this.padTop = 9.5; // launch mount deck height above ground
    const gh = surfaceHeight(this.body, up);
    this.r = V.scale(up, this.body.R + gh + this.padTop);
    this.v = V.v();
    this.q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(up.x, up.y, up.z));
    this.throttle = 0;
    this.landed = true;
    this.onPad = true;
    this.crashed = false;
    this.events = [];
    this.angVel = new THREE.Vector3();
    this.heat = 0;
    this.dynP = 0;
    this.gforce = 1;
    this.rails = false;
    this.unlimitedFuel = false;
    this.debris = []; // separated stages handled by renderer
    this.lastAccel = 0;
    this.rcs = null; // RCS translation acceleration request (world, m/s^2)
    this.docked = false;
    this.nearStation = false;
  }

  // ---- derived properties
  mass() {
    let m = 0;
    for (const k in this.parts) { const p = this.parts[k]; if (p.attached) m += p.dry + (p.fuel || 0); }
    return m;
  }
  stackHeight() {
    const P = this.parts; let h = 0;
    if (P.core.attached) h += P.core.height;
    if (P.upper.attached) h += P.upper.height;
    if (P.lander.attached) h += P.lander.height;
    if (P.capsule.attached) h += P.capsule.height;
    if (P.les.attached) h += 9.2;
    return h;
  }
  // currently active engine stage (lowest attached engine stage)
  activeStageKey() {
    for (const k of ENGINE_ORDER) if (this.parts[k].attached) return k;
    return null;
  }
  engineLit() { const k = this.activeStageKey(); return k && this.parts[k].lit; }
  stageFuelFrac(k) { const p = this.parts[k]; return p && p.maxFuel ? p.fuel / p.maxFuel : 0; }

  pressureRatio() {
    const alt = V.len(this.r) - this.body.R;
    return Math.min(1, atmoDensity(this.body, alt) / 1.225);
  }

  // max thrust (N) & mass flow at current conditions, for active engines
  thrustInfo() {
    const P = this.parts, pr = this.pressureRatio();
    let F = 0, mdot = 0;
    const add = (p, Fvac, Fsl) => {
      if (!p.attached || !p.lit || (p.fuel <= 0 && !this.unlimitedFuel)) return;
      const isp = p.ispVac + (p.ispSL - p.ispVac) * pr;
      const f = Fsl !== undefined ? Fsl + (Fvac - Fsl) * (1 - pr) : Fvac * (isp / p.ispVac);
      F += f; mdot += f / (isp * G0);
    };
    const k = this.activeStageKey();
    if (k === 'core') { add(P.core, P.core.thrustVac, P.core.thrust); if (P.boosters.attached) add(P.boosters, P.boosters.thrust * 1.08, P.boosters.thrust); }
    else if (k) add(P[k], P[k].thrust);
    return { F, mdot };
  }

  // delta-v remaining (vacuum) across all stages
  deltaV() {
    const P = this.parts;
    let m = this.mass(), dv = 0;
    const seq = [];
    if (P.core.attached) {
      if (P.boosters.attached) seq.push({ fuel: P.boosters.fuel, dry: P.boosters.dry, isp: 290, extraFuel: 0 });
      seq.push({ fuel: P.core.fuel, dry: P.core.dry, isp: P.core.ispVac });
    }
    if (P.upper.attached) seq.push({ fuel: P.upper.fuel, dry: P.upper.dry + (P.fairing.attached ? P.fairing.dry : 0) + (P.les.attached ? P.les.dry : 0), isp: P.upper.ispVac });
    if (P.lander.attached) seq.push({ fuel: P.lander.fuel, dry: P.lander.dry, isp: P.lander.ispVac });
    for (const s of seq) {
      const m1 = m - s.fuel;
      if (s.fuel > 0) dv += s.isp * G0 * Math.log(m / m1);
      m = m1 - s.dry;
    }
    return dv;
  }
  stageDeltaV() {
    const k = this.activeStageKey(); if (!k) return 0;
    const p = this.parts[k]; const m = this.mass();
    let fuel = p.fuel; if (k === 'core' && this.parts.boosters.attached) fuel += this.parts.boosters.fuel;
    return p.ispVac * G0 * Math.log(m / (m - fuel));
  }

  forward() { const f = new THREE.Vector3(0, 1, 0).applyQuaternion(this.q); return { x: f.x, y: f.y, z: f.z }; }
  up() { return V.norm(this.r); }
  altitude() { return V.len(this.r) - this.body.R; }
  terrainAlt() { const up = this.up(); return this.altitude() - surfaceHeight(this.body, up, 1); }

  // parachutes: the lander carries its own set (for Mars/Venus/Titan); the capsule keeps one for Earth
  chutePart() { const P = this.parts; if (P.lander.attached) return P.lander; if (P.capsule.attached) return P.capsule; return null; }
  chutesOn() { const c = this.chutePart(); return !!(c && c.chutes); }
  chutesAvailable() { const c = this.chutePart(); return !!(c && !c.chutesUsed) && !this.parts.core.attached && !this.parts.upper.attached; }

  // ---- staging
  actionValid(act) {
    const P = this.parts;
    switch (act) {
      case 'launch': return P.core.attached && !P.core.lit;
      case 'boosters': return P.boosters.attached && P.core.lit;
      case 'core': return P.core.attached && P.core.lit;
      case 'les': return P.les.attached && !P.core.attached;
      case 'fairing': return P.fairing.attached && !P.core.attached;
      case 'upper': return P.upper.attached && !P.core.attached;
      case 'lander': return P.lander.attached && !P.upper.attached && !P.core.attached;
      case 'chutes': return !P.core.attached && !P.upper.attached && !!this.chutePart() && !this.chutePart().chutesUsed;
    }
    return false;
  }
  nextAction() { for (const a of STAGE_ACTIONS) if (this.actionValid(a)) return a; return null; }
  stage() { const a = this.nextAction(); if (a) this.doAction(a); return a; }

  doAction(act) {
    const P = this.parts;
    const fwd = this.forward();
    const ev = (name, extra) => { this.events.push({ type: 'stage', name, ...extra }); };
    switch (act) {
      case 'launch':
        P.core.lit = true; P.boosters.lit = true;
        if (this.throttle === 0) this.throttle = 1;
        ev('launch');
        break;
      case 'boosters':
        if (!P.boosters.attached) break;
        P.boosters.attached = false; ev('boosters', { debris: this.makeDebris('boosters') });
        break;
      case 'core':
        if (!P.core.attached) break;
        if (P.boosters.attached) { P.boosters.attached = false; ev('boosters', { debris: this.makeDebris('boosters') }); }
        P.core.attached = false; P.core.lit = false;
        this.r = V.addScaled(this.r, fwd, P.core.height);
        ev('core', { debris: this.makeDebris('core', -P.core.height) });
        P.upper.lit = true;
        break;
      case 'les':
        if (!P.les.attached) break;
        P.les.attached = false; ev('les', { debris: this.makeDebris('les') });
        break;
      case 'fairing':
        if (!P.fairing.attached) break;
        P.fairing.attached = false; ev('fairing', { debris: this.makeDebris('fairing') });
        break;
      case 'upper':
        if (!P.upper.attached) break;
        if (P.les.attached) { P.les.attached = false; ev('les', { debris: this.makeDebris('les') }); }
        if (P.fairing.attached) { P.fairing.attached = false; ev('fairing', { debris: this.makeDebris('fairing') }); }
        P.upper.attached = false; P.upper.lit = false;
        this.r = V.addScaled(this.r, fwd, P.upper.height);
        ev('upper', { debris: this.makeDebris('upper', -P.upper.height) });
        P.lander.lit = true;
        break;
      case 'lander':
        if (!P.lander.attached) break;
        P.lander.attached = false; P.lander.lit = false; this.chuteOpen = 0;
        this.r = V.addScaled(this.r, fwd, P.lander.height);
        ev('lander', { debris: this.makeDebris('lander', -P.lander.height) });
        this.throttle = 0;
        break;
      case 'chutes':
        { const cp = this.chutePart(); if (!cp || cp.chutesUsed) break;
          cp.chutes = true; cp.chutesUsed = true; this.chuteOpen = 0; ev('chutes'); }
        break;
    }
    return act;
  }

  makeDebris(kind, offset = 0) {
    const fwd = this.forward();
    const side = V.norm(V.cross(fwd, { x: 0.3, y: 0.9, z: 0.2 }));
    return {
      kind, body: this.body,
      r: V.addScaled(this.r, fwd, offset),
      v: V.addScaled(V.copy(this.v), fwd, kind === 'les' ? 25 : kind === 'fairing' ? 2 : -1.5),
      q: this.q.clone(), side, age: 0,
    };
  }

  // ---- physics
  dragArea() {
    const P = this.parts;
    let A, cd;
    if (P.core.attached) { A = P.boosters.attached ? 30 : 16.6; cd = 0.35; }
    else if (P.upper.attached) { A = 16.6; cd = 0.32; }
    else if (P.lander.attached) { A = 12.6; cd = 0.55; }
    else { A = 12.6; cd = 1.2; }
    let CdA = A * cd;
    if (this.chutesOn()) CdA += this.chuteOpen * (P.lander.attached ? 2400 : 1357) * 1.3;
    return CdA;
  }

  // numeric step in body frame. ctl: {throttle}
  physStep(dt) {
    const b = this.body;
    const P = this.parts;
    if (this.crashed) return;
    if (this.chutesOn()) this.chuteOpen = Math.min(1, (this.chuteOpen || 0) + dt / 4);
    const rn = V.len(this.r);
    const alt = rn - b.R;
    const m = this.mass();
    // thrust
    let { F, mdot } = this.thrustInfo();
    const thr = this.throttle;
    F *= thr; mdot *= thr;
    const fwd = this.forward();
    let a = V.scale(fwd, F / m);
    if (this.rcs) {
      a = V.add(a, this.rcs);
      const rm = V.len(this.rcs) * m / (220 * G0);
      const k = this.activeStageKey();
      if (k && !this.unlimitedFuel) this.parts[k].fuel = Math.max(0, this.parts[k].fuel - rm * dt);
    }
    // gravity
    const gmag = b.mu / (rn * rn);
    const up = V.scale(this.r, 1 / rn);
    let ag = V.scale(up, -gmag);
    // drag
    const rho = atmoDensity(b, alt);
    let ad = V.v();
    const vs = V.len(this.v);
    this.dynP = 0.5 * rho * vs * vs;
    if (rho > 0 && vs > 0.01) {
      const D = this.dynP * this.dragArea();
      ad = V.scale(this.v, -D / (m * vs));
    }
    this.heat = 0.5 * rho * vs * vs * vs;
    this.lastAccel = V.len(V.add(a, ad));
    // landed: hold until thrust exceeds weight
    if (this.landed) {
      const upThrust = V.dot(a, up);
      if (this.onPad && !P.core.lit) return this.consume(0, dt);
      if (upThrust <= gmag * 1.001) { this.consume(mdot, dt); this.v = V.v(); return; }
      this.landed = false; this.onPad = false;
      this.events.push({ type: 'liftoff' });
    }
    const acc = V.add(V.add(a, ag), ad);
    // semi-implicit with gravity re-evaluated (velocity verlet)
    const r1 = V.add(this.r, V.add(V.scale(this.v, dt), V.scale(acc, 0.5 * dt * dt)));
    const r1n = V.len(r1);
    const ag1 = V.scale(r1, -b.mu / (r1n * r1n * r1n));
    const acc1 = V.add(V.add(a, ag1), ad);
    this.v = V.add(this.v, V.scale(V.add(acc, acc1), 0.5 * dt));
    this.r = r1;
    this.gforce = V.len(V.add(a, ad)) / G0;
    this.consume(mdot, dt);
    this.checkGround();
  }

  consume(mdot, dt) {
    if (mdot <= 0 || this.unlimitedFuel) return;
    const P = this.parts;
    const k = this.activeStageKey();
    if (!k) return;
    let need = mdot * dt;
    if (k === 'core' && P.boosters.attached && P.boosters.lit && P.boosters.fuel > 0) {
      const fb = P.boosters.thrust / (P.boosters.thrust + P.core.thrust);
      const nb = need * fb; P.boosters.fuel = Math.max(0, P.boosters.fuel - nb); need -= nb;
    }
    P[k].fuel = Math.max(0, P[k].fuel - need);
  }

  checkGround() {
    const b = this.body;
    if (b.type !== 'rocky' && b.type !== 'gas' && b.type !== 'star') return;
    const rn = V.len(this.r);
    const up = V.scale(this.r, 1 / rn);
    const gh = b.type === 'rocky' ? surfaceHeight(b, up, 1) : 0;
    const h = rn - b.R - gh;
    if (h > 0.05) return;
    if (b.type !== 'rocky') { this.crash('gas'); return; }
    const vv = V.dot(this.v, up);
    if (vv >= 0) { this.r = V.scale(up, b.R + gh + 0.06); return; } // climbing away
    const vh = V.len(V.sub(this.v, V.scale(up, vv)));
    const fwd = this.forward();
    const tilt = Math.acos(Math.max(-1, Math.min(1, V.dot(fwd, up)))) * 180 / Math.PI;
    const P = this.parts;
    const capsuleOnly = !P.lander.attached && !P.upper.attached && !P.core.attached;
    const maxV = capsuleOnly ? 14 : 9;
    if (-vv <= maxV && vh <= 5 && (tilt < 25 || capsuleOnly)) {
      this.r = V.scale(up, b.R + gh + 0.04);
      this.v = V.v();
      this.landed = true;
      this.throttle = 0;
      if (this.chutesOn()) { this.chutePart().chutes = false; this.chuteOpen = 0; this.events.push({ type: 'chutecut' }); }
      this.events.push({ type: 'landed', body: b.id, splash: sample(b, up, 1, tmpS).water === 1 });
    } else {
      this.crash('impact', -vv, vh);
    }
  }

  crash(reason, vv = 0, vh = 0) {
    if (this.crashed) return;
    this.crashed = true; this.throttle = 0;
    this.events.push({ type: 'crash', reason, vv, vh });
  }

  // can we be on rails (analytic propagation)?
  canRails() {
    if (this.landed || this.crashed || this.docked) return false;
    if (this.rcs || this.nearStation) return false;
    if (this.throttle > 0 && this.engineLit()) return false;
    const b = this.body, alt = this.altitude();
    if (b.atmo && alt < b.atmo.h) return false;
    if (b.type === 'rocky' && !b.atmo && alt < Math.max(3000, b.R * 0.012) + 5000) return false;
    return true;
  }

  // Analytic propagation with SOI-safe substeps. Returns time actually advanced.
  railsAdvance(t0, dt) {
    this.gforce = 0; this.dynP = 0; this.heat = 0;
    let rem = dt, t = t0;
    let guard = 0, rpCache = null;
    while (rem > 1e-6 && guard++ < 4000) {
      const b = this.body;
      const rn = V.len(this.r), sp = V.len(this.v);
      let dmin = b.parentBody ? b.soi - rn : 1e15;
      for (const c of b.children) {
        const pc = relPos(c, t);
        const d = V.dist(this.r, pc) - c.soi;
        const rv = sp + c.vOrb;
        dmin = Math.min(dmin, d * sp / rv);
      }
      // stop before atmosphere / low altitude so numeric integration takes over
      const lowAlt = b.atmo ? b.atmo.h : (b.type === 'rocky' ? Math.max(3000, b.R * 0.012) + 5000 : 0);
      if (rpCache === null) rpCache = elements(this.r, this.v, b.mu).rp;
      if (rpCache < b.R + lowAlt + 50) {
        const dLow = rn - b.R - lowAlt;
        dmin = Math.min(dmin, dLow > 0 ? dLow : 0);
      }
      let step = Math.max(dmin, 0) / (sp + 1) * 0.5;
      step = Math.max(step, 0.02);
      step = Math.min(step, rem);
      const s = kepler(this.r, this.v, step, b.mu);
      this.r = s.r; this.v = s.v;
      t += step; rem -= step;
      if (this.checkSOI(t)) break; // let listeners react before continuing
      if (!this.canRails()) break; // dipped into atmosphere/low alt -> hand back
    }
    return t - t0;
  }

  checkSOI(t) {
    const b = this.body;
    const rn = V.len(this.r);
    if (b.parentBody && rn > b.soi) {
      this.r = V.add(this.r, relPos(b, t));
      this.v = V.add(this.v, relVel(b, t));
      this.body = b.parentBody;
      this.events.push({ type: 'soi', from: b.id, to: this.body.id, dir: 'out' });
      return true;
    }
    for (const c of b.children) {
      const pc = relPos(c, t);
      if (V.dist(this.r, pc) < c.soi) {
        this.r = V.sub(this.r, pc);
        this.v = V.sub(this.v, relVel(c, t));
        this.body = c;
        this.events.push({ type: 'soi', from: b.id, to: c.id, dir: 'in' });
        return true;
      }
    }
    return false;
  }

  orbit() { return elements(this.r, this.v, this.body.mu); }

  // --- attitude: rotate toward target direction with max rate (rad/s)
  rotateToward(dir, dt, rate = 0.6, upHint = null) {
    const f = new THREE.Vector3(0, 1, 0).applyQuaternion(this.q);
    const d = new THREE.Vector3(dir.x, dir.y, dir.z).normalize();
    const ang = f.angleTo(d);
    if (ang > 1e-5) {
      const step = Math.min(1, (rate * dt) / ang);
      const qt = new THREE.Quaternion().setFromUnitVectors(f, d);
      const qs = new THREE.Quaternion().slerp(qt, step);
      this.q.premultiply(qs).normalize();
    }
    return ang;
  }
  rotateBy(pitch, yaw, roll, dt) {
    // rates in rad/s, local axes: X pitch, Z yaw, Y roll
    const e = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch * dt, roll * dt, yaw * dt, 'XYZ'));
    this.q.multiply(e).normalize();
  }

  serialize() {
    return { body: this.body.id, r: this.r, v: this.v, q: this.q.toArray(), parts: this.parts, landed: this.landed, onPad: this.onPad, docked: this.docked, throttle: 0 };
  }
  load(s) {
    this.reset();
    this.body = bodies[s.body]; this.r = s.r; this.v = s.v; this.q.fromArray(s.q);
    this.parts = s.parts; this.landed = s.landed; this.onPad = s.onPad; this.docked = !!s.docked;
    if (this.chutesOn()) this.chuteOpen = 1;
  }
}
