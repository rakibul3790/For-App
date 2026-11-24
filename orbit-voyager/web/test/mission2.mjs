// Mission-autopilot tests: site landing, station docking, mid-flight engage
import { Vehicle } from '../src/vehicle.js';
import { Autopilot } from '../src/autopilot.js';
import { stepSim } from '../src/sim.js';
import { bodies } from '../src/bodies.js';
import { V } from '../src/orbit.js';
import { stationPos, stationVel, portPos, STATION } from '../src/station.js';

const game = {
  t: 0, warp: 1, veh: new Vehicle(), log: [],
  notify(k, d) { console.log(`[${fmtT(this.t)}] ${k}`, d ? JSON.stringify(d) : ''); },
  startCountdown() { this.countdown = 10; },
  visit() {}, manualControl() {},
  dock() { this.veh.docked = true; this.veh.rcs = null; console.log('DOCKED'); },
  syncDocked() { const v = this.veh; v.r = V.sub(portPos(this.t), V.scale(v.forward(), v.stackHeight())); v.v = stationVel(this.t); },
  afterStep() {
    const v = this.veh;
    v.nearStation = v.body === STATION.body && V.dist(v.r, stationPos(this.t)) < 5000;
    for (const e of v.events.splice(0)) { if (e.type === 'soi') { console.log(`[${fmtT(this.t)}] SOI ${e.from}->${e.to}`); this.ap.onSOI(e); } else if (e.type === 'landed' || e.type === 'crash') console.log(`[${fmtT(this.t)}]`, JSON.stringify(e)); }
  },
};
game.ap = new Autopilot(game);
function fmtT(t) { const d = Math.floor(t / 86400); return `${d}d ${new Date((t % 86400) * 1000).toISOString().substr(11, 8)}`; }
const veh = game.veh;
function run(maxReal, until) {
  let real = 0;
  while (real < maxReal) {
    if (game.countdown !== undefined) { game.countdown -= 1 / 60; if (game.countdown <= 0) { veh.throttle = 1; veh.doAction('launch'); game.countdown = undefined; } }
    stepSim(game, 1 / 60); real += 1 / 60;
    if (veh.crashed) { console.log('CRASHED'); return false; }
    if (until()) return true;
  }
  console.log('TIMEOUT', game.ap.mode, game.ap.phase, veh.body.id, (veh.altitude() / 1000).toFixed(1));
  return false;
}
const mode = process.argv[2];
const latlon = (lat, lon) => { const la = lat * Math.PI / 180, lo = lon * Math.PI / 180; return { x: Math.cos(la) * Math.cos(lo), y: Math.sin(la), z: -Math.cos(la) * Math.sin(lo) }; };
if (mode === 'site') {
  const tgt = bodies[process.argv[3] || 'moon'];
  const site = latlon(+(process.argv[4] || 20), +(process.argv[5] || 60));
  game.ap.startMission(tgt, { land: true, site });
  run(5000, () => !game.ap.active());
  const miss = Math.acos(Math.min(1, V.dot(V.norm(veh.r), site))) * veh.body.R;
  console.log('RESULT landed', veh.landed, veh.body.id, 'miss', miss.toFixed(0), 'm', 'dv left', veh.deltaV().toFixed(0));
} else if (mode === 'station') {
  game.ap.startStation();
  run(3000, () => !game.ap.active());
  console.log('RESULT docked', veh.docked, 'dist', V.dist(veh.r, stationPos(game.t)).toFixed(1), 'dv', veh.deltaV().toFixed(0), fmtT(game.t));
} else if (mode === 'midflight') {
  veh.throttle = 1; veh.doAction('launch');
  run(40, () => false); // fly 40 s manually straight up
  console.log('engage at alt', (veh.altitude() / 1000).toFixed(1));
  game.ap.startMission(bodies.moon, { land: true });
  run(5000, () => !game.ap.active());
  console.log('RESULT landed', veh.landed, veh.body.id);
}
