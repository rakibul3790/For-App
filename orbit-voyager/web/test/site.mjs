import { Vehicle } from '../src/vehicle.js';
import { Autopilot } from '../src/autopilot.js';
import { stepSim } from '../src/sim.js';
import { bodies, lowOrbitAlt } from '../src/bodies.js';
import { V } from '../src/orbit.js';
import * as THREE from 'three';
const id = process.argv[2] || 'moon', lat = +(process.argv[3]||20), lon = +(process.argv[4]||60);
const b = bodies[id];
const game = { t: 0, warp: 1, veh: new Vehicle(), notify(k,d){console.log('N',k,d?JSON.stringify(d):'')}, startCountdown(){}, visit(){}, manualControl(){}, dock(){}, afterStep(){ for (const e of this.veh.events.splice(0)) if (e.type==='crash'||e.type==='landed') console.log(JSON.stringify(e)); } };
game.ap = new Autopilot(game);
const veh = game.veh, P = veh.parts;
P.boosters.attached=P.core.attached=P.les.attached=P.fairing.attached=P.upper.attached=false; P.lander.lit=true; veh.onPad=false; veh.landed=false;
veh.body = b;
const d = V.norm({x:0.3,y:0,z:0.95}); const r = b.R + lowOrbitAlt(b);
veh.r = V.scale(d, r); veh.v = V.scale(V.norm(V.cross({x:0,y:1,z:0}, d)), Math.sqrt(b.mu/r));
veh.q.setFromUnitVectors(new THREE.Vector3(0,1,0), new THREE.Vector3(d.x,d.y,d.z));
const la = lat*Math.PI/180, lo = lon*Math.PI/180;
const site = { x: Math.cos(la)*Math.cos(lo), y: Math.sin(la), z: -Math.cos(la)*Math.sin(lo) };
game.ap.startLand(site);
let lastPh = '';
for (let i = 0; i < 60*3000; i++) {
  stepSim(game, 1/60);
  const ph = game.ap.mode + '/' + game.ap.phase;
  if (ph !== lastPh) { const el = veh.orbit(); console.log('   orbit rp', ((el.rp-b.R)/1000).toFixed(1), 'ra', ((el.ra-b.R)/1000).toFixed(1), 'e', el.e.toFixed(3), 'hy', (el.h.y/el.hn).toFixed(3)); const up = V.norm(veh.r); const dd = Math.acos(Math.min(1, V.dot(up, site)))*b.R; console.log('t', game.t.toFixed(0), ph, 'alt', veh.terrainAlt().toFixed(0), 'vh', V.len(veh.v).toFixed(0), 'dist', (dd/1000).toFixed(1),'km', 'dv', veh.deltaV().toFixed(0)); lastPh = ph; }
  if (!game.ap.active() || veh.crashed) break;
}
const miss = Math.acos(Math.min(1, V.dot(V.norm(veh.r), site))) * b.R;
console.log('RESULT', id, 'landed', veh.landed, 'miss', miss.toFixed(0), 'm dv', veh.deltaV().toFixed(0));
