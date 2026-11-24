// Simulation stepping shared by the game and headless tests.
import { V } from './orbit.js';
import { WARP_LEVELS } from './autopilot.js';

export const PHYS_DT = 1 / 50;

// max warp currently allowed
export function maxWarp(veh) {
  if (veh.crashed) return 1;
  if (veh.landed) return veh.onPad ? 1 : 1000;
  if (veh.docked) return 100000;
  if (veh.canRails()) return WARP_LEVELS[WARP_LEVELS.length - 1];
  const b = veh.body;
  if (veh.throttle > 0 && veh.engineLit()) return 30;
  if (veh.chutesOn() && veh.chuteOpen >= 1) return veh.terrainAlt() > 400 ? 100 : 10;
  return 30;
}

// advance game by realDt seconds of wall time
export function stepSim(game, realDt) {
  const veh = game.veh, ap = game.ap;
  realDt = Math.min(realDt, 0.1);
  let warp = game.warp;
  if (ap.active()) {
    warp = ap.desiredWarp;
    // long autopilot burns: run physics a bit faster once clear of the launch spectacle
    if (warp === 1 && veh.throttle > 0 && veh.engineLit()) {
      const b = veh.body, alt = veh.altitude();
      let auto = (!b.atmo || b.atmo.rho0 < 0.5 || alt > b.atmo.h * 0.25) ? 2 : 1;
      if (ap.mode === 'land' && veh.terrainAlt() < 2500) auto = 1;
      warp = Math.min(30, Math.max(auto, game.warp));
    }
  }
  warp = Math.min(warp, maxWarp(veh));
  // landed time-warp (waiting on the surface) uses rails-like jumps
  game.warpEff = warp;
  let simDt = realDt * warp;
  if (veh.landed && !veh.onPad && warp > 4) { game.t += simDt; return; }
  if (veh.docked) { game.t += simDt; game.syncDocked && game.syncDocked(); ap.update(simDt); game.afterStep(); return; }
  if (warp > 4 && veh.canRails()) {
    // autopilot attitude snap at high warp
    if (ap.dir) veh.rotateToward(ap.dir, 1, 10);
    ap.update(simDt);
    const adv = veh.railsAdvance(game.t, simDt);
    game.t += adv;
    game.afterStep();
    return;
  }
  let steps = Math.max(1, Math.ceil(simDt / PHYS_DT));
  if (steps > 40) steps = 40;
  const dt = simDt / steps;
  for (let i = 0; i < steps; i++) {
    ap.update(dt);
    if (ap.active() && ap.dir) veh.rotateToward(ap.dir, dt, 0.9);
    else game.manualControl(dt);
    if (veh.canRails() && !(veh.throttle > 0)) {
      game.t += veh.railsAdvance(game.t, dt);
    } else {
      veh.physStep(dt);
      game.t += dt;
      veh.checkSOI(game.t);
    }
    game.afterStep();
    if (veh.crashed) break;
  }
}
