import { Vehicle } from '../src/vehicle.js';
import { Autopilot } from '../src/autopilot.js';
import { stepSim } from '../src/sim.js';
import { bodies } from '../src/bodies.js';
import { V } from '../src/orbit.js';

globalThis.DEBUG_AP = true;
const game = {
  t: 0, warp: 1, veh: new Vehicle(), log: [],
  notify(k, d) { this.log.push([Math.round(this.t), k, d]); console.log(`[${fmtT(this.t)}] ${k}`, d ? JSON.stringify(d) : ''); },
  startCountdown() { this.countdown = 10; },
  visit(id, kind) { console.log('VISIT', id, kind); },
  manualControl() {},
  afterStep() {
    const ev = this.veh.events.splice(0);
    for (const e of ev) {
      if (e.type === 'soi') { console.log(`[${fmtT(this.t)}] SOI ${e.from} -> ${e.to}`); this.ap.onSOI(e); }
      else if (e.type === 'stage') console.log(`[${fmtT(this.t)}] stage ${e.name} alt=${(this.veh.altitude() / 1000).toFixed(1)}km v=${V.len(this.veh.v).toFixed(0)}`);
      else console.log(`[${fmtT(this.t)}]`, JSON.stringify(e));
    }
  },
};
game.ap = new Autopilot(game);
function fmtT(t) { const d = Math.floor(t / 86400); return `${d}d ${new Date((t % 86400) * 1000).toISOString().substr(11, 8)}`; }
const veh = game.veh;
if (process.argv.includes('--unlimited')) veh.unlimitedFuel = true;

function status() {
  const el = veh.orbit();
  return `${veh.body.id} alt=${(veh.altitude() / 1000).toFixed(1)}km v=${V.len(veh.v).toFixed(0)} Pe=${((el.rp - veh.body.R) / 1000).toFixed(1)} Ap=${((el.ra - veh.body.R) / 1000).toFixed(1)} e=${el.e.toFixed(3)} dv=${veh.deltaV().toFixed(0)} m=${(veh.mass() / 1000).toFixed(1)}t ap=${game.ap.mode}/${game.ap.phase}`;
}

function run(maxReal, until) {
  let real = 0, last = 0;
  while (real < maxReal) {
    // countdown handling
    if (game.countdown !== undefined) {
      game.countdown -= 1 / 60;
      if (game.countdown <= 0) { veh.throttle = 1; veh.doAction('launch'); game.countdown = undefined; }
    }
    stepSim(game, 1 / 60);
    real += 1 / 60;
    const key = game.ap.mode + '/' + game.ap.phase + ' w' + game.warpEff; (globalThis.PT ||= {})[key] = (globalThis.PT[key] || 0) + 1 / 60;
    if (real - last > 20) { last = real; console.log('   ', fmtT(game.t), status()); }
    if (veh.crashed) { console.log('CRASHED', status()); return false; }
    if (until()) { console.log(`  (real time ${real.toFixed(0)} s)`, Object.entries(globalThis.PT).filter(e=>e[1]>3).map(e=>e[0]+':'+e[1].toFixed(0)).join('  ')); globalThis.PT = {}; return true; }
  }
  console.log('TIMEOUT', status());
  return false;
}

const target = process.argv[2] || 'moon';
console.log('=== Ascent');
game.ap.startAscent();
if (!run(900, () => !game.ap.active())) process.exit(1);
console.log('ORBIT', status());
console.log('=== Transfer to', target);
game.ap.startTransfer(bodies[target]);
if (!run(3000, () => !game.ap.active())) process.exit(1);
console.log('ARRIVED', status());
console.log('=== Land');
game.ap.startLand();
if (!run(1500, () => !game.ap.active())) process.exit(1);
console.log('LANDED?', veh.landed, status());
if (process.argv.includes('--return')) {
  console.log('=== Return home');
  game.ap.startTransfer(bodies.earth, true);
  if (!run(4000, () => !game.ap.active())) process.exit(1);
  console.log('HOME?', veh.landed, status());
}
