// Orbit Voyager — main game: rendering loop, camera, input, HUD, map, EVA, save/load.
import * as THREE from 'three';
import { V, elements, sampleOrbit, kepler } from './orbit.js';
import { bodies, bodyList, absPos, relPos, relVel, LAUNCH_SITE_DIR, lowOrbitAlt, route as _r, atmoDensity } from './bodies.js';
import { Vehicle, surfaceHeight, STAGE_ACTIONS } from './vehicle.js';
import { Autopilot, WARP_LEVELS, route, predictSOIEvent, arrivalRp } from './autopilot.js';
import { stepSim, maxWarp } from './sim.js';
import { PlanetView, terrainPoolSize, setTerrainTime, detailTexture, detailNormal } from './planet.js';
import { TreeField } from './flora.js';
import { Sky } from './sky.js';
import { RocketModel, BOTTOM_Y } from './rocket.js';
import { LaunchPad } from './launchpad.js';
import { Particles } from './particles.js';
import { Astronaut, makeFlag, RockField } from './astronaut.js';
import { Navball } from './navball.js';
import { Audio } from './audio.js';
import { t, setLang, getLang, onLang, applyI18n, digits } from './i18n.js';
import { sample } from './terrain.js';
import { Interior } from './interior.js';
import { STATION, stationPos, stationVel, portPos, stationQuat, buildStationModel } from './station.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const $ = (id) => document.getElementById(id);
const AU = 1.36e10;

// ---------------- settings & persistence ----------------
const settings = Object.assign({ gfx: 'high', sound: true, music: true, fuel: 'realistic', flag: 'bd' }, load('ov_settings') || {});
if (!settings.v2) { settings.v2 = 1; if (settings.gfx === 'medium') settings.gfx = 'high'; }
function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
const log = Object.assign({ bodies: {}, flags: [] }, load('ov_log') || {});

// ---------------- renderer ----------------
const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.autoClear = false;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(60, 1, 0.25, 3e13);
scene.add(camera);

const composerRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, composerRT);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);
// sanitize HDR buffer (kills NaN/Inf from extreme values so bloom can't smear them)
composer.addPass(new ShaderPass({
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec4(0.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 60.0), 1.0); }',
}));
const bloomPass = new UnrealBloomPass(new THREE.Vector2(512, 256), 0.5, 0.6, 1.5);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());
// cinematic grade: gentle contrast, saturation and vignette (display space)
const gradePass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uSat: { value: 1.12 }, uCon: { value: 1.06 }, uVig: { value: 0.28 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uSat, uCon, uVig; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat); c = (c - 0.5) * uCon + 0.5;
      vec2 d = vUv - 0.5; c *= 1.0 - uVig * dot(d, d) * 1.6;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }`,
});
composer.addPass(gradePass);
function renderMain(sc, cm) {
  renderPass.scene = sc; renderPass.camera = cm;
  composer.render();
}
const sunLight = new THREE.DirectionalLight(0xffffff, 3);
sunLight.castShadow = true;
sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.05;
scene.add(sunLight); scene.add(sunLight.target);
const hemi = new THREE.HemisphereLight(0x8899bb, 0x443322, 0.3);
scene.add(hemi);

const GFX = {
  low: { pr: 0.8, sh: 0, msaa: 0, sky: 6, terr: 0.7, bloom: false, grade: false, aniso: 2 },
  medium: { pr: 1.25, sh: 1024, msaa: 2, sky: 9, terr: 1.0, bloom: true, grade: true, aniso: 4 },
  high: { pr: 1.75, sh: 2048, msaa: 4, sky: 12, terr: 1.35, bloom: true, grade: true, aniso: 8 },
  ultra: { pr: 2.6, sh: 4096, msaa: 4, sky: 16, terr: 1.8, bloom: true, grade: true, aniso: 16 },
};
function gfx() { return GFX[settings.gfx] || GFX.high; }
function applyGfx() {
  const pr = window.devicePixelRatio || 1;
  const G = gfx();
  renderer.setPixelRatio(Math.min(pr, G.pr));
  if (G.sh) sunLight.shadow.mapSize.set(G.sh, G.sh);
  if (sunLight.shadow.map) { sunLight.shadow.map.dispose(); sunLight.shadow.map = null; }
  sunLight.castShadow = G.sh > 0;
  sunLight.shadow.radius = 3;
  bloomPass.enabled = G.bloom; gradePass.enabled = G.grade;
  for (const rt of [composer.renderTarget1, composer.renderTarget2]) { if (rt.samples !== G.msaa) { rt.samples = G.msaa; rt.dispose(); } }
  const an = Math.min(G.aniso, renderer.capabilities.getMaxAnisotropy());
  for (const tx of [detailTexture(), detailNormal()]) { tx.anisotropy = an; tx.needsUpdate = true; }
  for (const p of planets || []) { if (p.sky) p.sky.material.uniforms.uSamples.value = G.sky; if (p.terrain) p.terrain.setUltra(settings.gfx === 'ultra'); }
  sky && sky.setPixelRatio(renderer.getPixelRatio());
  resize();
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  if (typeof composer !== 'undefined') { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

// env maps for reflections
const pmrem = new THREE.PMREMGenerator(renderer);
function envFrom(top, hor, bot) {
  const s = new THREE.Scene();
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(top) }, b: { value: new THREE.Color(hor) }, c: { value: new THREE.Color(bot) } },
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 a,b,c; varying vec3 p; void main(){ float y=p.y; vec3 col = y>0.0 ? mix(b,a,pow(y,0.5)) : mix(b,c,pow(-y,0.4)); gl_FragColor=vec4(col,1.0);}' });
  s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), m));
  return pmrem.fromScene(s, 0.02).texture;
}
const ENV = { day: envFrom(0x5b8fd8, 0xd8e6f5, 0x5d5446), space: envFrom(0x020306, 0x0b0d12, 0x020203), mars: envFrom(0xc9a27c, 0xe8c9a0, 0x6b4630), dusk: envFrom(0x24365e, 0xf3a865, 0x2d241e) };
scene.environment = ENV.space;

// ---------------- world ----------------
const planets = bodyList.map((b) => new PlanetView(b, scene));
const pv = {}; for (const p of planets) pv[p.body.id] = p;
const sky = new Sky(scene);
const rocket = new RocketModel();
scene.add(rocket.root);
const pad = new LaunchPad();
scene.add(pad.group);
const particles = new Particles(scene);
const astro = new Astronaut();
astro.root.visible = false;
scene.add(astro.root);
const rocks = new RockField();
scene.add(rocks.group);
const trees = new TreeField();
scene.add(trees.group);
const navball = new Navball();
// ---- sun lens flare (screen-space overlay)
const flareScene = new THREE.Scene();
const flareCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const flareParts = [];
{
  const tex = (inner, outer, ring = false) => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    if (ring) { g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.78, 'rgba(0,0,0,0)'); g.addColorStop(0.88, outer); g.addColorStop(1, 'rgba(0,0,0,0)'); }
    else { g.addColorStop(0, inner); g.addColorStop(0.35, outer); g.addColorStop(1, 'rgba(0,0,0,0)'); }
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  };
  const streak = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 32; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(255,240,220,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 12, 256, 8); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx; })();
  const defs = [
    [tex('rgba(255,250,240,1)', 'rgba(255,220,170,.35)'), 0, 0.42, 1],
    [streak, 0, 1.1, 0.6, 0.06],
    [tex('rgba(140,190,255,.35)', 'rgba(90,140,255,.12)'), 0.35, 0.09, 0.8],
    [tex('rgba(255,200,120,.3)', 'rgba(255,160,80,.1)'), 0.6, 0.05, 0.8],
    [tex('rgba(0,0,0,0)', 'rgba(140,255,200,.18)', true), 0.85, 0.22, 0.7],
    [tex('rgba(255,140,220,.25)', 'rgba(200,90,255,.08)'), 1.2, 0.13, 0.7],
    [tex('rgba(120,200,255,.3)', 'rgba(80,160,255,.1)'), 1.55, 0.07, 0.7],
  ];
  for (const [map, k, size, op, sy] of defs) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, opacity: op, toneMapped: false }));
    m.userData = { k, size, op, sy: sy || 1 }; flareScene.add(m); flareParts.push(m);
  }
}
let flareI = 0;
function updateFlare(dt) {
  let vis = 0, sx = 0, sy = 0;
  if (game.mode !== 'menu' && game.mode !== 'interior' && game.view !== 'map' || game.mode === 'menu') {
    const rel = V.sub({ x: 0, y: 0, z: 0 }, camAbs);
    const v = new THREE.Vector3(rel.x, rel.y, rel.z).project(camera);
    if (v.z < 1 && Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15) {
      vis = 1; sx = v.x; sy = v.y;
      const d = V.norm(rel);
      for (const b of bodyList) { // occluded by a planet?
        if (b.type === 'star') continue;
        const c = V.sub(absPos(b, game.t), camAbs);
        const tc = V.dot(c, d);
        if (tc <= 0) continue;
        const pc = V.sub(V.scale(d, tc), c);
        if (V.len2(pc) < b.R * b.R * 0.995) { vis = 0; break; }
      }
      vis *= 1 - Math.min(1, Math.hypot(sx, sy) * 0.55);
    }
  }
  flareI += (vis - flareI) * Math.min(1, dt * 8);
  const asp = window.innerWidth / window.innerHeight;
  for (const m of flareParts) {
    const u = m.userData;
    m.visible = flareI > 0.01;
    m.position.set(sx - sx * u.k * 2, sy - sy * u.k * 2, 0);
    m.scale.set(u.size / asp * 2, u.size * 2 * u.sy, 1);
    m.material.opacity = u.op * flareI * 0.8;
  }
  return flareI > 0.01;
}
const audio = new Audio();
audio.enabled = settings.sound; audio.musicOn = settings.music;
const flagMeshes = [];
const debris = [];
const orbitLines = new THREE.Group(); scene.add(orbitLines);
const stationModel = buildStationModel();
scene.add(stationModel);
const roomEnv = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const viewRT = new THREE.WebGLRenderTarget(768, 432, { type: THREE.HalfFloatType });
viewRT.texture.colorSpace = THREE.SRGBColorSpace;
// landing site beacon
const beacon = new THREE.Group();
{
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 600, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0x4fc3ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.position.y = 300; beacon.add(m);
  const ring = new THREE.Mesh(new THREE.RingGeometry(6, 9, 48), new THREE.MeshBasicMaterial({ color: 0x4fc3ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 1; beacon.add(ring);
  beacon.visible = false; scene.add(beacon);
}
const siteMarker = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.strokeStyle = '#ffd54f'; x.lineWidth = 6; x.beginPath(); x.arc(32, 32, 20, 0, 7); x.stroke(); x.fillStyle = '#ffd54f'; x.beginPath(); x.arc(32, 32, 7, 0, 7); x.fill(); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx; })(), depthTest: false, transparent: true }));
siteMarker.visible = false; siteMarker.renderOrder = 50; scene.add(siteMarker);
applyGfx();

// ---------------- game state ----------------
const game = {
  t: 0, warp: 1, warpEff: 1, veh: new Vehicle(), mode: 'menu', view: 'flight', paused: false, countdown: null,
  sas: 'hold', joy: { x: 0, y: 0, on: false }, roll: 0, throttleUI: 0, launched: false, failed: false,
  notify(key, vars) { toast(t(key, vars)); },
  startCountdown() { if (this.countdown === null && this.veh.onPad && !this.veh.parts.core.lit) { this.countdown = 10; this.lastBeep = 11; } },
  visit(id, kind) { markLog(id, kind); },
  manualControl(dt) { manualControl(dt); },
  afterStep() {
    const v = this.veh;
    v.nearStation = v.body === STATION.body && !v.docked && V.dist(v.r, stationPos(this.t)) < 5000;
    processEvents();
  },
  plan: null, interior: null,
  dock() {
    const v = this.veh; v.docked = true; v.rcs = null; v.throttle = 0;
    this.syncDocked(); audio.clunk(); markLog('station', 'visited'); autosave();
  },
  syncDocked() {
    const v = this.veh, tt = this.t;
    const f = V.norm(stationVel(tt));
    v.q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-f.x, -f.y, -f.z));
    v.r = V.add(portPos(tt), V.scale(f, v.stackHeight() + 0.3));
    v.v = stationVel(tt); v.gforce = 0;
  },
  undock() {
    const v = this.veh; if (!v.docked) return;
    v.docked = false; v.v = V.add(stationVel(this.t), V.scale(V.norm(stationVel(this.t)), 0.6));
    toast(t('undocked')); audio.clunk();
  },
};
game.ap = new Autopilot(game);
game.veh.unlimitedFuel = settings.fuel === 'unlimited';

function markLog(id, kind) {
  const e = log.bodies[id] || (log.bodies[id] = { visited: false, orbit: false, landed: false, samples: 0 });
  const was = e[kind];
  if (kind === 'samples') e.samples++; else e[kind] = true;
  if (kind === 'visited' && !was) e.visited = true;
  if (kind === 'landed' || kind === 'orbit') e.visited = true;
  store('ov_log', log);
  return !was;
}

// ---------------- camera ----------------
const cam = { mode: 'free', yaw: 2.4, pitch: 0.12, dist: 120, mapYaw: 0.5, mapPitch: 0.6, mapDist: 4e6, mapFocus: null, selected: null };
const camAbs = { x: 0, y: 0, z: 0 };

function horizonBasis(up) {
  const U = V.norm(up);
  let N = V.sub({ x: 0, y: 1, z: 0 }, V.scale(U, U.y));
  if (V.len(N) < 1e-6) N = V.sub({ x: 1, y: 0, z: 0 }, V.scale(U, U.x));
  N = V.norm(N);
  const E = V.norm(V.cross(N, U));
  return { U, N, E };
}

function vehicleCenterAbs() {
  const veh = game.veh;
  const fwd = veh.forward();
  const h = Math.max(veh.stackHeight(), 4);
  const bAbs = absPos(veh.body, game.t);
  return V.add(V.add(bAbs, veh.r), V.scale(fwd, h * 0.45));
}

// ---------------- input ----------------
const touchEl = $('touch');
const pointers = new Map();
let pinch0 = null;
touchEl.addEventListener('pointerdown', (e) => { audio.init(); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now() }); touchEl.setPointerCapture(e.pointerId); if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: game.view === 'map' ? cam.mapDist : cam.dist }; } });
touchEl.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (pointers.size === 1) {
    const k = 0.006;
    if (game.mode === 'interior' && game.view !== 'map' && game.interior) { const I = game.interior; I.yaw -= dx * 0.005; I.pitch = Math.max(-1.45, Math.min(1.45, I.pitch - dy * 0.005)); return; }
    if (game.view === 'map') { cam.mapYaw -= dx * k; cam.mapPitch = Math.max(-1.45, Math.min(1.45, cam.mapPitch + dy * k)); }
    else { cam.yaw -= dx * k; cam.pitch = Math.max(-1.4, Math.min(1.45, cam.pitch + dy * k)); }
  } else if (pointers.size === 2 && pinch0) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    const f = pinch0.d / Math.max(d, 1);
    if (game.view === 'map') cam.mapDist = Math.max(minMapDist(), Math.min(4e12, pinch0.dist * f));
    else cam.dist = Math.max(minCamDist(), Math.min(2e7, pinch0.dist * f));
  }
});
const pend = (e) => {
  const p = pointers.get(e.pointerId);
  if (p && game.view === 'map' && game.sitePick && Math.hypot(p.x - p.x0, p.y - p.y0) < 10 && performance.now() - p.t0 < 500) pickSite(e.clientX, e.clientY);
  pointers.delete(e.pointerId); if (pointers.size < 2) pinch0 = null;
};
// raycast the focused body in map view to choose a landing site
function pickSite(px, py) {
  const b = game.sitePick.body;
  const ndc = new THREE.Vector2(px / window.innerWidth * 2 - 1, -(py / window.innerHeight) * 2 + 1);
  const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, camera);
  const c = V.sub(absPos(b, game.t), camAbs);
  const d = ray.ray.direction;
  const tc = c.x * d.x + c.y * d.y + c.z * d.z;
  const pc = V.sub({ x: d.x * tc, y: d.y * tc, z: d.z * tc }, c);
  const d2 = V.len2(pc);
  if (tc < 0 || d2 > b.R * b.R) return;
  const th = Math.sqrt(b.R * b.R - d2);
  const hit = { x: d.x * (tc - th), y: d.y * (tc - th), z: d.z * (tc - th) };
  const dir = V.norm(V.sub(hit, c));
  if (Math.abs(dir.y) > 0.87) { toast('± 60°'); return; }
  game.sitePick.site = dir; audio.click();
  showSiteInfo();
}
touchEl.addEventListener('pointerup', pend); touchEl.addEventListener('pointercancel', pend);
touchEl.addEventListener('wheel', (e) => { const f = Math.exp(e.deltaY * 0.0015); if (game.view === 'map') cam.mapDist = Math.max(minMapDist(), Math.min(4e12, cam.mapDist * f)); else cam.dist = Math.max(minCamDist(), Math.min(2e7, cam.dist * f)); }, { passive: true });
function minCamDist() { return game.mode === 'eva' ? 3 : 8; }
function minMapDist() { const f = cam.mapFocus || game.veh.body; return f.R * 1.6; }

function joystick(el, cb) {
  const stick = el.querySelector('.stick');
  let id = null;
  const set = (e) => {
    const r = el.getBoundingClientRect();
    let x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    stick.style.transform = `translate(${x * 75}%, ${y * 75}%)`;
    cb(x, y, true);
  };
  el.addEventListener('pointerdown', (e) => { audio.init(); id = e.pointerId; el.setPointerCapture(id); set(e); });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === id) set(e); });
  const end = (e) => { if (e.pointerId !== id) return; id = null; stick.style.transform = ''; cb(0, 0, false); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
joystick($('joy'), (x, y, on) => { game.joy = { x, y, on }; });
const evaJoy = { x: 0, y: 0, on: false };
joystick($('evaJoy'), (x, y, on) => { evaJoy.x = x; evaJoy.y = y; evaJoy.on = on; });

function holdBtn(el, on, off) {
  el.addEventListener('pointerdown', (e) => { audio.init(); el.classList.add('down'); on(); el.setPointerCapture(e.pointerId); });
  const up = () => { el.classList.remove('down'); off && off(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
holdBtn($('rollL'), () => { game.roll = -1; }, () => { game.roll = 0; });
holdBtn($('rollR'), () => { game.roll = 1; }, () => { game.roll = 0; });

// throttle slider
(() => {
  const el = $('thr'); let id = null;
  const set = (e) => { const r = el.getBoundingClientRect(); const v = 1 - (e.clientY - r.top) / r.height; setThrottle(Math.max(0, Math.min(1, v))); };
  el.addEventListener('pointerdown', (e) => { audio.init(); id = e.pointerId; el.setPointerCapture(id); set(e); });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === id) set(e); });
  el.addEventListener('pointerup', () => { id = null; });
})();
function setThrottle(v) {
  game.throttleUI = v;
  if (game.ap.active()) return;
  game.veh.throttle = game.veh.onPad && !game.veh.parts.core.lit ? 0 : v;
}
$('thrCut').onclick = () => { audio.click(); if (game.ap.active()) game.ap.stop(); setThrottle(0); };
$('thrFull').onclick = () => { audio.click(); setThrottle(1); };

$('stageBtn').onclick = () => {
  audio.init(); audio.click();
  const veh = game.veh;
  if (game.failed) return;
  if (veh.onPad && !veh.parts.core.lit) { game.startCountdown(); return; }
  veh.stage();
};
$('wUp').onclick = () => { audio.click(); const i = WARP_LEVELS.indexOf(game.warp); game.warp = WARP_LEVELS[Math.min(WARP_LEVELS.length - 1, i + 1)]; };
$('wDown').onclick = () => { audio.click(); const i = WARP_LEVELS.indexOf(game.warp); game.warp = WARP_LEVELS[Math.max(0, i - 1)]; };
$('bCam').onclick = () => { audio.click(); const m = ['free', 'chase', 'onboard']; cam.mode = m[(m.indexOf(cam.mode) + 1) % 3]; toast(t('cam_' + cam.mode)); if (cam.mode === 'free') cam.dist = Math.max(cam.dist, 60); };
$('bMap').onclick = () => { audio.click(); toggleMap(); };
$('mapClose').onclick = () => { audio.click(); if (game.sitePick) endSitePick(); else toggleMap(false); };
$('bPause').onclick = () => { audio.click(); openPause(); };
$('bPause2').onclick = () => { audio.click(); openPause(); };
$('bAP').onclick = () => { audio.click(); openAutopilot(); };

const SAS_MODES = ['hold', 'pro', 'retro', 'up', 'down', 'off'];
function buildSAS() {
  const box = $('sas'); box.innerHTML = '';
  for (const m of SAS_MODES) {
    const ic = { hold: '◉', pro: '⊕', retro: '⊗', up: '⇡', down: '⇣', off: '○' }[m];
    const b = document.createElement('button'); b.className = 'btn' + (game.sas === m ? ' on' : ''); b.innerHTML = `<b>${ic}</b>`; b.title = t('sas_' + m);
    b.onclick = () => { audio.click(); game.sas = m; if (game.ap.active() && m !== 'hold') game.ap.stop(); buildSAS(); };
    box.appendChild(b);
  }
  const lab = document.createElement('span'); lab.className = 'saslab'; lab.textContent = t('sas_' + game.sas); box.appendChild(lab);
}

// ---------------- toasts ----------------
function toast(text, cls = '') {
  const el = document.createElement('div'); el.className = 'toast glass ' + cls; el.textContent = text;
  const box = $('toasts'); box.appendChild(el);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => el.remove(), 3800);
}

// ---------------- formatting ----------------
function fmtDist(m) {
  if (!isFinite(m)) return '∞';
  const a = Math.abs(m);
  let s;
  if (a < 1e4) s = `${m.toFixed(0)} ${t('m')}`;
  else if (a < 1e7) s = `${(m / 1e3).toFixed(1)} ${t('km')}`;
  else if (a < 1e10) s = `${(m / 1e6).toFixed(2)} ${t('Mm')}`;
  else s = `${(m / 1e9).toFixed(2)} ${t('Gm')}`;
  return digits(s);
}
function fmtSpd(v) { return digits(`${Math.abs(v) < 100 ? v.toFixed(1) : v.toFixed(0)} ${t('ms')}`); }
function fmtTime(s) {
  if (!isFinite(s)) return '—';
  s = Math.max(0, s);
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = Math.floor(s % 60);
  const p = (n) => String(n).padStart(2, '0');
  return digits(d > 0 ? `${d}${t('days')} ${p(h)}:${p(m)}:${p(x)}` : `${p(h)}:${p(m)}:${p(x)}`);
}

// ---------------- manual control ----------------
function manualControl(dt) {
  const veh = game.veh;
  if (game.mode !== 'flight' || veh.landed && !veh.engineLit()) return;
  const j = game.joy;
  if (j.on || game.roll) {
    const rate = 0.7;
    veh.rotateBy(j.y * rate, -j.x * rate, game.roll * rate, dt);
    if (game.sas !== 'hold' && game.sas !== 'off') { game.sas = 'hold'; buildSAS(); }
    return;
  }
  const v = veh.v, up = veh.up();
  let dir = null;
  if (V.len(v) > 1) {
    if (game.sas === 'pro') dir = V.norm(v);
    else if (game.sas === 'retro') dir = V.scale(V.norm(v), -1);
  }
  if (game.sas === 'up') dir = up;
  else if (game.sas === 'down') dir = V.scale(up, -1);
  if (dir) veh.rotateToward(dir, dt, 0.8);
}

// ---------------- events ----------------
function processEvents() {
  const veh = game.veh;
  const evs = veh.events.splice(0);
  for (const e of evs) {
    if (e.type === 'soi') {
      game.ap.onSOI(e);
      const nb = bodies[e.to];
      if (e.dir === 'in' || (e.dir === 'out' && nb.id !== 'sun')) toast(t('soiIn', { body: e.to }));
      else toast(t('soiOut', { body: e.from }));
      markLog(e.to, 'visited');
      particles.clear();
      autosave();
    } else if (e.type === 'stage') {
      if (e.name === 'launch') continue;
      if (e.name === 'chutes') { audio.chute(); toast(t('chutesOut')); continue; }
      e.name === 'les' ? audio.pyro() : audio.clunk();
      toast(t('sep', { part: 'act_' + e.name }));
      if (e.debris) spawnDebris(e.debris);
    } else if (e.type === 'liftoff') {
      if (!game.launched) { game.launched = true; toast(t('liftoff'), 'big'); }
    } else if (e.type === 'landed') {
      audio.thud();
      const first = markLog(e.body, 'landed');
      toast(e.splash ? t('splash') : t('landedOn', { body: e.body }));
      if (first) audio.success();
      autosave();
    } else if (e.type === 'crash') {
      onCrash(e);
    }
  }
}

function onCrash() {
  const veh = game.veh;
  audio.boom();
  const up = veh.up();
  for (let i = 0; i < 120; i++) {
    const d = V.norm({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 });
    particles.emit(veh.body, V.addScaled(veh.r, up, 3), V.addScaled(V.scale(d, 15 + Math.random() * 50), up, 10), 2 + Math.random() * 4, 4, 30, i < 70 ? 1 : 4, 1.2, 2);
  }
  game.ap.stop();
  game.failed = true;
  rocket.root.visible = false;
  toast(t('crash'), 'big');
  setTimeout(() => openFail(), 2200);
}

// ---------------- debris ----------------
function spawnDebris(d) {
  const kinds = d.kind === 'fairing' ? rocket.petals.map((p, i) => ({ grp: p, i })) : [{ grp: null }];
  for (const k of kinds) {
    let holder;
    if (d.kind === 'fairing') {
      holder = new THREE.Group();
      const p = k.grp; rocket.parts.fairing.remove(p); holder.add(p); p.position.y = -56 + 56; p.position.set(0, 0, 0);
      holder.userData.spinAxis = new THREE.Vector3(Math.cos(p.userData.angle), 0, -Math.sin(p.userData.angle)).normalize();
    } else {
      holder = rocket.detach(d.kind);
      if (!holder) continue;
    }
    scene.add(holder);
    const q = d.q.clone();
    const side = d.kind === 'fairing' ? V.norm(new THREE.Vector3(Math.cos(k.grp.userData.angle), 0, Math.sin(k.grp.userData.angle)).applyQuaternion(q)) : d.side;
    const off = d.kind === 'fairing' ? V.add(V.scale(game.veh.forward(), 56 - rocket.bottom), V.v()) : V.v();
    const dv = d.kind === 'fairing' ? V.scale(side, 6) : d.kind === 'boosters' ? V.scale(side, 0.5) : V.v();
    debris.push({ holder, kind: d.kind, body: d.body, r: V.add(d.r, off), v: V.add(d.v, dv), q, spin: new THREE.Vector3((Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.3).multiplyScalar(d.kind === 'fairing' ? 4 : 1), age: 0, landed: false, axis: holder.userData.spinAxis });
  }
}
function updateDebris(dt) {
  for (let i = debris.length - 1; i >= 0; i--) {
    const d = debris[i];
    d.age += dt;
    if (d.body !== game.veh.body || d.age > 400) { scene.remove(d.holder); debris.splice(i, 1); continue; }
    if (!d.landed) {
      const steps = Math.min(20, Math.ceil(dt / 0.05));
      const h = dt / steps;
      for (let k = 0; k < steps; k++) {
        const rn = V.len(d.r);
        const g = V.scale(d.r, -d.body.mu / (rn * rn * rn));
        const rho = atmoDensity(d.body, rn - d.body.R);
        const sp = V.len(d.v);
        const bc = d.kind === 'fairing' ? 0.02 : d.kind === 'les' ? 0.004 : 0.0015;
        const drag = sp > 0 ? V.scale(d.v, -0.5 * rho * sp * bc) : V.v();
        d.v = V.add(d.v, V.scale(V.add(g, drag), h));
        d.r = V.add(d.r, V.scale(d.v, h));
        const up = V.scale(d.r, 1 / rn);
        if (d.body.type === 'rocky' && rn - d.body.R - surfaceHeight(d.body, up, 2) < 1) { d.landed = true; d.v = V.v(); break; }
      }
      const sp = new THREE.Quaternion().setFromEuler(new THREE.Euler(d.spin.x * dt, d.spin.y * dt, d.spin.z * dt));
      d.q.multiply(sp);
    }
    const camRelBody = V.sub(camAbs, absPos(d.body, game.t));
    const rel = V.sub(d.r, camRelBody);
    if (V.len(rel) > 3e5) { scene.remove(d.holder); debris.splice(i, 1); continue; }
    d.holder.position.set(rel.x, rel.y, rel.z);
    d.holder.quaternion.copy(d.q);
  }
}
function clearDebris() { for (const d of debris) scene.remove(d.holder); debris.length = 0; }

// ---------------- EVA ----------------
const eva = { r: null, v: V.v(), heading: 0, onGround: true, flagged: false };
function canEVA() {
  const veh = game.veh;
  if (!veh.landed || veh.onPad || veh.crashed || veh.body.type !== 'rocky') return false;
  const s = sample(veh.body, veh.up(), 1, { h: 0, r: 0, g: 0, b: 0, water: 0 });
  return !s.water || s.h > 0;
}
function startEVA() {
  const veh = game.veh;
  const { U, E } = horizonBasis(veh.up());
  const p = V.add(veh.r, V.scale(E, 5));
  const d = V.norm(p);
  eva.r = V.scale(d, veh.body.R + surfaceHeight(veh.body, d, 0.5));
  eva.v = V.v(); eva.heading = 0; eva.onGround = true;
  game.mode = 'eva';
  cam.dist = 7; cam.pitch = 0.25;
  astro.root.visible = true;
  $('flightUI').classList.add('hide'); $('evaUI').classList.remove('hide');
  void U;
}
function endEVA() {
  game.mode = 'flight';
  astro.root.visible = false;
  cam.dist = 60;
  $('flightUI').classList.remove('hide'); $('evaUI').classList.add('hide');
}
$('bJump').onclick = () => { if (eva.onGround) { const up = V.norm(eva.r); const g = game.veh.body.g; eva.v = V.add(eva.v, V.scale(up, Math.min(4.5, 2.2 + 4 / Math.sqrt(g)))); eva.onGround = false; } };
$('bBoard').onclick = () => { if (V.dist(eva.r, game.veh.r) < 12) { audio.click(); endEVA(); } };
$('bFlag').onclick = () => {
  audio.click();
  const b = game.veh.body;
  const { N: fN, E: fE } = horizonBasis(V.norm(eva.r));
  const fwdF = V.add(V.scale(fE, Math.cos(eva.heading)), V.scale(fN, Math.sin(eva.heading)));
  log.flags.push({ body: b.id, dir: V.norm(V.add(eva.r, V.scale(fwdF, 1.3))), kind: settings.flag });
  store('ov_log', log);
  rebuildFlags();
  toast(t('flagPlanted', { body: b.id }));
  audio.success();
};
$('bSample').onclick = () => {
  audio.click();
  const b = game.veh.body;
  const camRelBody = eva.r;
  const near = rocks.rocks.some((r) => V.dist(V.scale(r.dir, r.r), camRelBody) < 3.5);
  if (!near && Math.random() < 0.0) return;
  const e = log.bodies[b.id] || (log.bodies[b.id] = { visited: true, orbit: false, landed: true, samples: 0 });
  e.samples = (e.samples || 0) + 1; store('ov_log', log);
  toast(t('sampleGot', { n: e.samples }));
  audio.step();
};
function updateEVA(dt) {
  const b = game.veh.body;
  const up = V.norm(eva.r);
  const { U, N, E } = horizonBasis(up);
  // camera-relative movement
  const camDir = { x: Math.cos(cam.yaw), y: Math.sin(cam.yaw) };
  const fwd = V.norm(V.add(V.scale(E, -camDir.x), V.scale(N, -camDir.y)));
  const right = V.norm(V.cross(fwd, U));
  const speed = b.g < 3 ? 2.2 : 3.2;
  let mv = V.add(V.scale(fwd, -evaJoy.y), V.scale(right, evaJoy.x));
  const ml = V.len(mv);
  if (ml > 1) mv = V.scale(mv, 1 / ml);
  const g = b.mu / V.len2(eva.r);
  if (eva.onGround) {
    const vt = V.scale(mv, speed);
    eva.v = vt;
    if (ml > 0.1) { eva.heading = Math.atan2(V.dot(mv, N), V.dot(mv, E)); if (Math.random() < dt * 3 * ml) audio.step(); }
  } else {
    eva.v = V.add(eva.v, V.scale(up, -g * dt));
    eva.v = V.add(eva.v, V.scale(mv, speed * dt * 0.5));
  }
  eva.r = V.add(eva.r, V.scale(eva.v, dt));
  const d = V.norm(eva.r);
  const gh = surfaceHeight(b, d, 0.4);
  const rr = b.R + gh;
  if (V.len(eva.r) <= rr) { eva.r = V.scale(d, rr); if (!eva.onGround) { eva.onGround = true; audio.step(); } const vv = V.dot(eva.v, d); if (vv < 0) eva.v = V.sub(eva.v, V.scale(d, vv)); }
  else if (V.len(eva.r) > rr + 0.05) eva.onGround = false;
  astro.animate(dt, eva.onGround ? ml * speed : 0, !eva.onGround, b.g < 3);
  $('bBoard').classList.toggle('hide', V.dist(eva.r, game.veh.r) > 12);
}

// ---------------- flags ----------------
function rebuildFlags() {
  for (const m of flagMeshes) scene.remove(m.mesh);
  flagMeshes.length = 0;
  for (const f of log.flags) {
    const b = bodies[f.body];
    const mesh = makeFlag(f.kind || 'bd');
    const h = surfaceHeight(b, f.dir, 0.4);
    flagMeshes.push({ mesh, body: b, r: V.scale(f.dir, b.R + h - 0.15), dir: f.dir });
    scene.add(mesh);
  }
}

// ---------------- map view ----------------
const BODY_COL = { sun: '#ffd27a', mercury: '#b9a99a', venus: '#f0d39b', earth: '#5fa8ff', moon: '#cfcfcf', mars: '#ff8a5c', jupiter: '#e3b98d', europa: '#e8dccb', saturn: '#f2d99c', titan: '#f0a64a', uranus: '#9fe3ea', neptune: '#5c7cff' };
const mapLabels = {};
function buildMapLabels() {
  const box = $('mapLabels'); box.innerHTML = '';
  for (const b of bodyList) {
    const el = document.createElement('div'); el.className = 'mlabel'; el.style.color = BODY_COL[b.id];
    el.innerHTML = `<i></i><span>${t(b.id)}</span>`;
    el.onclick = (e) => { e.stopPropagation(); audio.click(); selectMapBody(b); };
    box.appendChild(el); mapLabels[b.id] = el;
  }
  const s = document.createElement('div'); s.className = 'mlabel ship'; s.innerHTML = '<i></i><span>▲</span>'; box.appendChild(s); mapLabels.ship = s;
  s.onclick = () => { cam.mapFocus = game.veh.body; cam.selected = null; $('mapInfo').classList.add('hide'); };
}
function selectMapBody(b) {
  cam.selected = b;
  cam.mapFocus = b;
  cam.mapDist = Math.max(cam.mapDist, b.R * 4);
  if (b.children.length && cam.mapDist < b.children.reduce((m, c) => Math.max(m, c.a), 0) * 1.8) cam.mapDist = Math.max(b.R * 6, Math.min(cam.mapDist, b.children.reduce((m, c) => Math.max(m, c.a), 0) * 2.5));
  const info = $('mapInfo'); info.classList.remove('hide');
  const can = b !== game.veh.body && b.id !== 'sun';
  info.innerHTML = `<span style="color:${BODY_COL[b.id]}">● ${t(b.id)}</span><span style="color:#9fc0e0">${fmtDist(b.R)} · ${digits(b.g.toFixed(2))} m/s²</span>` + (can ? `<button class="btn" id="mapGo">${t('setTarget')}</button>` : '');
  if (can) $('mapGo').onclick = () => { audio.click(); startTravel(b); toggleMap(false); };
}
function toggleMap(force) {
  const on = force !== undefined ? force : game.view !== 'map';
  game.view = on ? 'map' : 'flight';
  $('mapUI').classList.toggle('hide', !on);
  $('left').classList.toggle('hide', on); $('navWrap').classList.toggle('hide', on); $('navInfo').classList.toggle('hide', on); $('right').classList.toggle('hide', on);
  orbitLines.visible = on;
  if (on) {
    cam.mapFocus = game.veh.body;
    const el = game.veh.orbit();
    cam.mapDist = Math.max(game.veh.body.R * 3.2, Math.min(isFinite(el.ra) ? el.ra * 2.6 : game.veh.body.soi, game.veh.body.soi * 1.2));
    buildMapLabels();
  } else { $('mapInfo').classList.add('hide'); }
  if (game.mode === 'interior') $('intUI').classList.toggle('hide', on);
}
const lineCache = new Map();
function orbitLine(key, color, opacity = 0.6) {
  let l = lineCache.get(key);
  if (!l) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 600), 3));
    l = new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
    l.frustumCulled = false; orbitLines.add(l); lineCache.set(key, l);
  }
  return l;
}
function setLine(l, pts) {
  const a = l.geometry.attributes.position.array;
  const n = Math.min(pts.length, 600);
  for (let i = 0; i < n; i++) { a[i * 3] = pts[i].x; a[i * 3 + 1] = pts[i].y; a[i * 3 + 2] = pts[i].z; }
  l.geometry.setDrawRange(0, n); l.geometry.attributes.position.needsUpdate = true;
}
let mapTrajTimer = 0;
function updateMap(dt) {
  const veh = game.veh;
  // body orbits
  for (const b of bodyList) {
    if (!b.parentBody) continue;
    const l = orbitLine('o_' + b.id, BODY_COL[b.id], 0.45);
    if (!l.userData.done) { const pts = []; for (let i = 0; i <= 256; i++) { const a = i / 256 * Math.PI * 2; pts.push({ x: Math.cos(a) * b.a, y: 0, z: -Math.sin(a) * b.a }); } setLine(l, pts); l.userData.done = true; }
    const p = V.sub(absPos(b.parentBody, game.t), camAbs);
    l.position.set(p.x, p.y, p.z);
  }
  // vehicle trajectory
  mapTrajTimer -= dt;
  const tl = orbitLine('traj', 0x7ee787, 0.95);
  const tl2 = orbitLine('traj2', 0xffd54f, 0.9);
  if (mapTrajTimer <= 0) {
    mapTrajTimer = 0.2;
    if (!veh.landed) {
      setLine(tl, sampleOrbit(veh.r, veh.v, veh.body.mu, veh.body.soi, 300));
      const tEv = predictSOIEvent(veh.r, veh.v, veh.body, game.t);
      tl2.visible = false;
      if (tEv < 1e11) {
        const s = kepler(veh.r, veh.v, tEv * 1.0001, veh.body.mu);
        for (const c of veh.body.children) {
          const pc = relPos(c, game.t + tEv);
          if (V.dist(s.r, pc) < c.soi * 1.01) {
            const r2 = V.sub(s.r, pc), v2 = V.sub(s.v, relVel(c, game.t + tEv));
            setLine(tl2, sampleOrbit(r2, v2, c.mu, c.soi, 200));
            tl2.userData.body = c; tl2.userData.tAt = game.t + tEv; tl2.visible = true;
          }
        }
      }
    } else { setLine(tl, []); tl2.visible = false; }
  }
  const pb = V.sub(absPos(veh.body, game.t), camAbs);
  tl.position.set(pb.x, pb.y, pb.z);
  if (tl2.visible) { const c = tl2.userData.body; const pc = V.sub(V.add(absPos(c.parentBody, game.t), relPos(c, tl2.userData.tAt)), camAbs); tl2.position.set(pc.x, pc.y, pc.z); }
  // labels
  const w = window.innerWidth, h = window.innerHeight;
  const v3 = new THREE.Vector3();
  const place = (el, rel) => {
    v3.set(rel.x, rel.y, rel.z).project(camera);
    if (v3.z > 1 || v3.z < -1) { el.style.display = 'none'; return; }
    el.style.display = ''; el.style.left = `${(v3.x * 0.5 + 0.5) * w}px`; el.style.top = `${(-v3.y * 0.5 + 0.5) * h}px`;
  };
  for (const b of bodyList) {
    const el = mapLabels[b.id]; if (!el) continue;
    const rel = V.sub(absPos(b, game.t), camAbs);
    const dist = V.len(rel);
    // hide moons when zoomed far out
    const tiny = b.parentBody && b.parentBody.id !== 'sun' && b.a / dist < 0.012;
    if (tiny) { el.style.display = 'none'; continue; }
    place(el, rel);
    el.classList.toggle('sel', cam.selected === b);
  }
  place(mapLabels.ship, V.sub(V.add(absPos(veh.body, game.t), veh.r), camAbs));
}

// ---------------- modals ----------------
function openModal(html, onOpen) {
  const m = $('modal'), p = $('panel');
  p.innerHTML = html; m.classList.remove('hide');
  m.onclick = (e) => { if (e.target === m) closeModal(); };
  onOpen && onOpen(p);
}
function closeModal() { $('modal').classList.add('hide'); if (game.mode !== 'menu') game.paused = false; }
function seg(name, options, cur) {
  return `<div class="seg" data-seg="${name}">${options.map(([v, k]) => `<button class="btn ${cur === v ? 'on' : ''}" data-v="${v}">${t(k)}</button>`).join('')}</div>`;
}
function openSettings() {
  openModal(`<h2>${t('settings')}</h2>
    <div class="opt"><span>${t('language')}</span>${seg('lang', [['en', 'English'], ['bn', 'বাংলা']], getLang())}</div>
    <div class="opt"><span>${t('graphics')}</span>${seg('gfx', [['low', 'low'], ['medium', 'medium'], ['high', 'high'], ['ultra', 'ultra']], settings.gfx)}</div>
    <div class="opt"><span>${t('sound')}</span>${seg('sound', [['1', 'on'], ['0', 'off']], settings.sound ? '1' : '0')}</div>
    <div class="opt"><span>${t('music')}</span>${seg('music', [['1', 'on'], ['0', 'off']], settings.music ? '1' : '0')}</div>
    <div class="opt"><span>${t('fuel')}</span>${seg('fuel', [['realistic', 'realistic'], ['unlimited', 'unlimited']], settings.fuel)}</div>
    <div class="opt"><span>${t('flag')}</span>${seg('flag', [['bd', 'flagBD'], ['ov', 'flagOV']], settings.flag)}</div>
    <button class="btn" id="setClose">${t('close')}</button>`, (p) => {
    p.querySelectorAll('[data-seg]').forEach((sg) => sg.querySelectorAll('button').forEach((b) => b.onclick = () => {
      audio.init(); audio.click();
      const k = sg.dataset.seg, v = b.dataset.v;
      if (k === 'lang') setLang(v);
      else if (k === 'gfx') { settings.gfx = v; applyGfx(); }
      else if (k === 'sound') { settings.sound = v === '1'; audio.setEnabled(settings.sound); }
      else if (k === 'music') { settings.music = v === '1'; audio.setMusic(settings.music); }
      else if (k === 'fuel') { settings.fuel = v; game.veh.unlimitedFuel = v === 'unlimited'; }
      else if (k === 'flag') settings.flag = v;
      store('ov_settings', settings);
      openSettings();
    }));
    $('setClose').onclick = () => { audio.click(); closeModal(); };
  });
}
function openLog() {
  const rows = bodyList.filter((b) => b.id !== 'sun').map((b) => {
    const e = log.bodies[b.id] || {};
    const flags = log.flags.filter((f) => f.body === b.id).length;
    const tick = (x) => x ? '<b style="color:#7ee787">✔</b>' : '<span style="opacity:.35">—</span>';
    return `<div class="opt"><span style="color:${BODY_COL[b.id]}">● ${t(b.id)}</span><span>${t('visited')} ${tick(e.visited)} · ${t('orbited')} ${tick(e.orbit)} · ${t('landed')} ${tick(e.landed)} · ${t('flags')} ${digits(flags)} · ${t('samples')} ${digits(e.samples || 0)}</span></div>`;
  }).join('');
  openModal(`<h2>${t('explorerLog')}</h2>${rows}<button class="btn" id="logClose">${t('close')}</button>`, () => { $('logClose').onclick = () => { audio.click(); closeModal(); }; });
}
function openPause() {
  game.paused = true;
  openModal(`<h2>${t('paused')}</h2>
    <button class="btn" id="pRes">${t('resume')}</button>
    <button class="btn" id="pSet">${t('settings')}</button>
    <button class="btn" id="pRev">${t('revert')}</button>
    <button class="btn" id="pMenu">${t('mainMenu')}</button>`, () => {
    $('pRes').onclick = () => { audio.click(); closeModal(); };
    $('pSet').onclick = () => { audio.click(); openSettings(); };
    $('pRev').onclick = () => { audio.click(); closeModal(); newLaunch(); };
    $('pMenu').onclick = () => { audio.click(); closeModal(); autosave(); showMenu(); };
  });
}
function openFail() {
  openModal(`<h2>${t('failed')}</h2><button class="btn" id="fRev">${t('tryAgain')}</button><button class="btn" id="fMenu">${t('mainMenu')}</button>`, () => {
    $('fRev').onclick = () => { audio.click(); closeModal(); newLaunch(); };
    $('fMenu').onclick = () => { audio.click(); closeModal(); showMenu(); };
  });
}
function openAutopilot() {
  const veh = game.veh, b = veh.body;
  const items = [];
  if (game.ap.active()) items.push(['cancel', 'ap_cancel', '']);
  items.push(['mission', 'ap_mission', 'ap_missionD']);
  if (veh.onPad) items.push(['ascent', 'ap_launchOrbit', 'ap_launchOrbitD']);
  else if (veh.landed) items.push(['ascent', 'ap_takeoff', 'ap_takeoffD']);
  if (!veh.landed && !veh.docked) items.push(['circ', 'ap_circ', 'ap_circD']);
  if (!veh.landed && !veh.docked && b.type === 'rocky') { items.push(['land', 'ap_land', 'ap_landD']); items.push(['landSite', 'ap_landSite', 'ap_landSiteD']); }
  if (b.id === 'earth' && !veh.docked) items.push(['station', 'ap_station', 'ap_stationD']);
  items.push(['goto', 'ap_goto', 'ap_gotoD']);
  if (b.id !== 'earth') items.push(['home', 'ap_home', 'ap_homeD']);
  const html = `<h2>${t('autopilot')}</h2>` + items.map(([id, k, d]) => `<button class="btn apItem" data-ap="${id}"><span>${t(k)}</span>${d ? `<small>${t(d)}</small>` : ''}</button>`).join('');
  openModal(html, (p) => {
    p.querySelectorAll('[data-ap]').forEach((bt) => bt.onclick = () => {
      audio.click();
      const id = bt.dataset.ap;
      closeModal();
      if (veh.docked && id !== 'cancel') game.undock();
      if (id === 'cancel') game.ap.stop('ap_off');
      else if (id === 'mission') openPlan(true);
      else if (id === 'ascent') game.ap.startAscent();
      else if (id === 'circ') game.ap.startCirc();
      else if (id === 'land') game.ap.startLand(null);
      else if (id === 'landSite') startSitePick(b, (site) => { if (site) game.ap.startLand(site); });
      else if (id === 'station') game.ap.startStation();
      else if (id === 'goto') openTargets();
      else if (id === 'home') startTravel(bodies.earth, true);
    });
  });
}
function hohmannEstimate(from, to) {
  const legs = route(from, to);
  let dv = 0, time = 0;
  let cur = from;
  let r0 = from.R + lowOrbitAlt(from);
  const esc = (B, vi, r) => Math.sqrt(vi * vi + 2 * B.mu / r) - Math.sqrt(B.mu / r);
  legs.forEach((leg, i) => {
    const T = leg.to, next = legs[i + 1];
    const r1 = arrivalRp(T, next, false);
    if (leg.type === 'side') {
      const P = cur.parentBody, a1 = cur.a, a2 = T.a, mu = P.mu;
      const at = (a1 + a2) / 2;
      const vi1 = Math.abs(Math.sqrt(mu / a1) * (Math.sqrt(2 * a2 / (a1 + a2)) - 1));
      const vi2 = Math.abs(Math.sqrt(mu / a2) * (1 - Math.sqrt(2 * a1 / (a1 + a2))));
      dv += esc(cur, vi1, r0) + esc(T, vi2, r1);
      time += Math.PI * Math.sqrt(at * at * at / mu);
    } else if (leg.type === 'up') {
      const P = T, a = cur.a;
      const vneed = Math.sqrt(2 * P.mu * r1 / (a * (a + r1)));
      dv += esc(cur, cur.vOrb - vneed, r0);
      const vp = Math.sqrt(2 * P.mu / r1 - 2 * P.mu / (a + r1));
      if (P.id !== 'earth') dv += vp - Math.sqrt(P.mu / r1);
      const at = (a + r1) / 2; time += Math.PI * Math.sqrt(at * at * at / P.mu);
    } else {
      const P = cur, a = T.a, at = (r0 + a) / 2;
      dv += Math.abs(Math.sqrt(P.mu / r0) * (Math.sqrt(2 * a / (r0 + a)) - 1));
      const va = Math.sqrt(P.mu / a) * Math.sqrt(2 * r0 / (r0 + a));
      dv += esc(T, Math.abs(Math.sqrt(P.mu / a) - va), r1);
      time += Math.PI * Math.sqrt(at * at * at / P.mu);
    }
    cur = T; r0 = r1;
  });
  return { dv, time };
}
function openTargets() {
  const veh = game.veh;
  const have = veh.deltaV();
  const list = bodyList.filter((b) => b.id !== 'sun' && b !== veh.body);
  const html = `<h2>${t('pickTarget')}</h2><div class="grid">` + list.map((b) => {
    const est = hohmannEstimate(veh.body, b);
    const ok = veh.unlimitedFuel || est.dv < have;
    const days = est.time / 86400;
    const tt = days >= 1 ? `${digits(days.toFixed(0))} ${t('days')}` : `${digits((est.time / 3600).toFixed(1))} ${t('hours')}`;
    return `<button class="btn tgt" data-t="${b.id}"><i style="background:${BODY_COL[b.id]}"></i><div><span>${t(b.id)} <b style="color:${ok ? '#7ee787' : '#ff6b6b'}">●</b></span><small>Δv ≈ ${digits(Math.round(est.dv))} ${t('ms')} · ${tt}</small></div></button>`;
  }).join('') + `</div><div style="font-size:calc(var(--fs)*.85);color:#9fc0e0">${t('available')}: Δv ${veh.unlimitedFuel ? '∞' : digits(Math.round(have))} ${t('ms')} · <b style="color:#7ee787">●</b>/<b style="color:#ff6b6b">●</b></div><button class="btn" id="tClose">${t('close')}</button>`;
  openModal(html, (p) => {
    p.querySelectorAll('[data-t]').forEach((bt) => bt.onclick = () => { audio.click(); closeModal(); startTravel(bodies[bt.dataset.t]); });
    $('tClose').onclick = () => { audio.click(); closeModal(); };
  });
}
function startTravel(target, home = false) {
  const veh = game.veh;
  if (veh.onPad) { game.ap.startTransfer(target, home); return; }
  const el = veh.orbit();
  if (!veh.landed && el.e >= 1 && veh.body !== target) { toast(t('ap_need_orbit')); return; }
  if (!game.ap.startTransfer(target, home)) toast(t('ap_fail'));
}

// ---------------- save ----------------
let saveTimer = 0;
function autosave() {
  if (game.mode === 'menu' || game.failed || game.veh.crashed) return;
  store('ov_save', { t: game.t, veh: game.veh.serialize(), launched: game.launched });
}
function loadGame() {
  const s = load('ov_save');
  if (!s) return false;
  game.veh = new Vehicle(); game.veh.load(s.veh); game.t = s.t; game.launched = s.launched;
  game.veh.unlimitedFuel = settings.fuel === 'unlimited';
  game.ap = new Autopilot(game);
  return true;
}

// ---------------- flow ----------------
function resetRocketVisual() {
  scene.remove(rocket.root);
  const nr = new RocketModel();
  Object.assign(rocket, nr);
  scene.add(rocket.root);
  rocket.root.visible = true;
}
function enterFlight() {
  $('intUI').classList.add('hide'); game.interior = null;
  game.mode = 'flight'; game.view = 'flight'; game.paused = false; game.failed = false; game.countdown = null;
  game.warp = 1; game.sas = 'hold';
  clearDebris(); particles.clear();
  resetRocketVisual();
  $('menu').classList.add('hide'); $('langSw').classList.add('hide');
  $('hud').classList.remove('hide'); $('flightUI').classList.remove('hide'); $('evaUI').classList.add('hide');
  toggleMap(false);
  cam.mode = 'free'; cam.dist = game.veh.onPad ? 140 : 60; cam.yaw = 2.4; cam.pitch = 0.1;
  buildSAS(); applyI18n();
  rebuildFlags();
  // show loading until terrain near camera is ready
  $('loading').classList.remove('hide');
  loadingFrames = 0; loadingStart = performance.now();
  $('tip').textContent = game.veh.onPad ? t('tipLaunch') : t('tipLook');
  setTimeout(() => { $('tip').textContent = ''; }, 9000);
}
let loadingFrames = -1, loadingStart = 0;
function newLaunch() {
  game.veh = new Vehicle();
  game.veh.unlimitedFuel = settings.fuel === 'unlimited';
  game.ap = new Autopilot(game);
  game.launched = false;
  game.throttleUI = 0;
  enterFlight();
}
function showMenu() {
  $('intUI').classList.add('hide'); game.interior = null; game.sitePick = null;
  game.mode = 'menu'; game.view = 'flight';
  game.veh = new Vehicle(); game.ap = new Autopilot(game); game.countdown = null; game.failed = false;
  resetRocketVisual(); clearDebris();
  $('menu').classList.remove('hide'); $('langSw').classList.remove('hide'); $('hud').classList.add('hide');
  $('mCont').classList.toggle('hide', !load('ov_save'));
  cam.mode = 'free'; cam.dist = 190; cam.pitch = 0.05; cam.yaw = 2.9;
  astro.root.visible = false;
  orbitLines.visible = false;
}
$('mNew').onclick = () => { audio.init(); audio.click(); enterBase(); };
$('mQuick').onclick = () => { audio.init(); audio.click(); newLaunch(); };
$('mCont').onclick = () => { audio.init(); audio.click(); if (loadGame()) enterFlight(); };
$('mLog').onclick = () => { audio.init(); audio.click(); openLog(); };
$('mSet').onclick = () => { audio.init(); audio.click(); openSettings(); };
document.querySelectorAll('#langSw [data-lang]').forEach((b) => b.onclick = () => { audio.init(); audio.click(); setLang(b.dataset.lang); });
onLang(() => {
  applyI18n(); buildSAS();
  document.querySelectorAll('#langSw [data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === getLang()));
  if (game.view === 'map') buildMapLabels();
});
window.onAndroidBack = () => {
  if (!$('modal').classList.contains('hide')) { closeModal(); return true; }
  if (game.view === 'map') { toggleMap(false); return true; }
  if (game.mode === 'eva') { endEVA(); return true; }
  if (game.mode === 'interior') { openPause(); return true; }
  if (game.mode === 'flight') { openPause(); return true; }
  return false;
};
window.ovSave = () => autosave();
document.addEventListener('visibilitychange', () => { if (document.hidden) autosave(); });

// ---------------- HUD ----------------
let hudTimer = 0;
let evaBtn = null;
function updateHUD() {
  const veh = game.veh, b = veh.body;
  const el = veh.orbit();
  const alt = veh.landed ? 0 : veh.terrainAlt();
  const spd = V.len(veh.v);
  const vs = V.dot(veh.v, veh.up());
  const state = veh.landed ? t('landedAt', { body: b.id }) : el.e < 1 && el.rp > b.R + (b.atmo ? b.atmo.h : 0) ? t('orbitAround', { body: b.id }) : t('flyingAt', { body: b.id });
  const row = (k, v) => `<div class="row"><span class="k">${k}</span><span class="v">${v}</span></div>`;
  let html = `<div class="hd">${state}</div>`;
  html += row(t('altitude'), fmtDist(veh.altitude() > 5e4 ? veh.altitude() : alt));
  html += row(t('speed'), fmtSpd(spd));
  html += `<div class="row"><span class="k">${t('vspeed')}</span><span class="v ${vs > 0.5 ? 'up' : vs < -0.5 ? 'dn' : ''}">${vs > 0.5 ? '▲' : vs < -0.5 ? '▼' : ''} ${fmtSpd(Math.abs(vs))}</span></div>`;
  if (!veh.landed) { html += row(t('apoapsis'), el.e < 1 ? fmtDist(el.ra - b.R) : '∞'); html += row(t('periapsis'), fmtDist(el.rp - b.R)); }
  html += row(t('time'), fmtTime(game.t));
  if (veh.gforce > 0.05 && !veh.landed) html += row(t('gforce'), digits(veh.gforce.toFixed(1)));
  $('data').innerHTML = html;
  // warp
  const w = game.warpEff || 1;
  $('wVal').innerHTML = digits(w >= 1000 ? (w >= 1e6 ? `${w / 1e6}M×` : `${w / 1e3}k×`) : `${w}×`) + `<small>${t('speedLimit')}</small>`;
  // AP message
  const am = $('apmsg');
  if (game.ap.active()) {
    am.classList.remove('hide');
    const k = game.ap.mode === 'land' ? 'ap_landmsg' : game.ap.msg || 'autopilot';
    const eta = game.ap.eta !== undefined && (game.ap.phase.includes('wait') || game.ap.phase === 'coast') && game.ap.eta < 1e10 ? ` · ${t('eta')} ${fmtTime(game.ap.eta)}` : '';
    am.textContent = `🤖 ${t(k)}${eta}`;
  } else am.classList.add('hide');
  // fuel
  const P = veh.parts;
  const bars = [];
  const fb = (k, frac) => `<div class="fbar"><span class="nm">${t(k)}</span><span class="bar"><i style="width:${Math.max(0, Math.min(100, frac * 100)).toFixed(0)}%"></i></span></div>`;
  if (P.boosters.attached) bars.push(fb('act_boosters', P.boosters.fuel / P.boosters.maxFuel));
  if (P.core.attached) bars.push(fb('act_core', P.core.fuel / P.core.maxFuel));
  if (P.upper.attached) bars.push(fb('act_upper', P.upper.fuel / P.upper.maxFuel));
  if (P.lander.attached) bars.push(fb('act_lander', P.lander.fuel / P.lander.maxFuel));
  const ak = veh.activeStageKey();
  const sf = ak ? (ak === 'core' && P.boosters.attached ? (P.boosters.fuel + P.core.fuel) / (P.boosters.maxFuel + P.core.maxFuel) : P[ak].fuel / P[ak].maxFuel) : 0;
  $('stageWrap').style.setProperty('--sf', `${Math.max(0, Math.min(1, veh.unlimitedFuel ? 1 : sf)) * 100}%`);
  $('fuel').innerHTML = `<div class="hd2">⛽ ${t('fuel')}</div>` + bars.join('') + `<div id="dv">${t('deltaV')} ${veh.unlimitedFuel ? '∞' : digits(Math.round(veh.deltaV()))} ${t('ms')}</div>`;
  const next = veh.nextAction();
  $('stageNext').textContent = next ? t('act_' + next) : '—';
  $('stageBtn').style.opacity = next ? 1 : 0.4;
  // throttle
  const thr = veh.throttle;
  $('thrFill').style.height = `${thr * 100}%`;
  $('thrKnob').style.bottom = `${thr * 100}%`;
  $('thrTxt').textContent = digits(`${Math.round(thr * 100)}%`);
  $('niSpd').textContent = fmtSpd(spd);
  $('niAlt').textContent = fmtDist(alt);
  // EVA button availability
  const can = canEVA() && game.mode === 'flight';
  if (can && !evaBtn) {
    evaBtn = document.createElement('button'); evaBtn.className = 'btn'; evaBtn.id = 'bEVA'; evaBtn.textContent = t('eva');
    evaBtn.onclick = () => { audio.click(); startEVA(); };
    evaBtn.classList.add('go'); $('ctx').appendChild(evaBtn);
  } else if (!can && evaBtn) { evaBtn.remove(); evaBtn = null; }
  if (evaBtn) evaBtn.textContent = t('eva');
  // docked: enter station / undock
  const dk = veh.docked && game.mode === 'flight';
  if (dk && !dockBtns) {
    dockBtns = [['enterStation', () => enterInterior('station')], ['undock', () => game.undock()]].map(([k, f]) => {
      const b = document.createElement('button'); b.className = 'btn go'; b.dataset.k = k; b.onclick = () => { audio.click(); f(); };
      $('ctx').appendChild(b); return b;
    });
  } else if (!dk && dockBtns) { dockBtns.forEach((b) => b.remove()); dockBtns = null; }
  if (dockBtns) dockBtns.forEach((b) => { b.textContent = t(b.dataset.k); });
}
let dockBtns = null;

// ---------------- per-frame world update ----------------
const tmpS = { h: 0, r: 0, g: 0, b: 0, water: 0 };
let lastRockCenter = null, rockBody = null;
function sunTransmittance(b, camRel, sunDir) {
  if (!b.atmo) return [1, 1, 1];
  const L = pv[b.id].atmoU;
  const r = V.len(camRel);
  const h = Math.max(0, r - b.R);
  if (h > b.atmo.h) return [1, 1, 1];
  const up = V.scale(camRel, 1 / r);
  const mu = V.dot(up, sunDir);
  // planet shadow
  const tc = -V.dot(camRel, sunDir);
  if (tc > 0) { const pc = V.add(camRel, V.scale(sunDir, tc)); if (V.len(pc) < b.R * 0.999) return [0, 0, 0]; }
  const HR = L.uAHR.value, HM = L.uAHM.value;
  const cR = Math.sqrt(r / HR * 1.5708), cM = Math.sqrt(r / HM * 1.5708);
  const m = Math.max(mu, 0);
  const odR = Math.exp(-h / HR) * HR * cR / ((cR - 1) * m + 1);
  const odM = Math.exp(-h / HM) * HM * cM / ((cM - 1) * m + 1);
  const bR = L.uABetaR.value, bM = L.uABetaM.value;
  return [Math.exp(-(bR.x * odR + bM.x * 1.1 * odM)), Math.exp(-(bR.y * odR + bM.y * 1.1 * odM)), Math.exp(-(bR.z * odR + bM.z * 1.1 * odM))];
}

function updateWorld(dt) {
  const veh = game.veh;
  const tt = game.t;
  // ----- camera target & position
  let target, up;
  if (game.view === 'map') {
    const f = cam.mapFocus || veh.body;
    target = absPos(f, tt);
    const cp = Math.cos(cam.mapPitch);
    const off = { x: Math.cos(cam.mapYaw) * cp * cam.mapDist, y: Math.sin(cam.mapPitch) * cam.mapDist, z: Math.sin(cam.mapYaw) * cp * cam.mapDist };
    V.set(camAbs, V.add(target, off));
    camera.up.set(0, 1, 0);
    camera.lookAt(-off.x, -off.y, -off.z);
  } else if (game.mode === 'interior') {
    // live view for windows / video wall
    let look, camUp;
    if (game.interior.kind === 'base') {
      const eAbs = absPos(bodies.earth, tt);
      const sh = surfaceHeight(bodies.earth, LAUNCH_SITE_DIR, 1);
      const padA = V.add(eAbs, V.scale(LAUNCH_SITE_DIR, bodies.earth.R + sh));
      const { U, N, E } = horizonBasis(LAUNCH_SITE_DIR);
      target = V.add(padA, V.scale(U, 38));
      V.set(camAbs, V.add(V.add(padA, V.scale(U, 22)), V.add(V.scale(E, -260), V.scale(N, -140))));
      look = target; camUp = U;
    } else {
      const sA = V.add(absPos(bodies.earth, tt), stationPos(tt));
      const upS = V.norm(stationPos(tt)), fw = V.norm(stationVel(tt));
      V.set(camAbs, V.add(sA, V.scale(upS, -6)));
      target = sA;
      look = V.add(camAbs, V.add(V.scale(upS, -1000), V.scale(fw, 700)));
      camUp = fw;
    }
    camera.up.set(camUp.x, camUp.y, camUp.z);
    const lt = V.sub(look, camAbs);
    camera.lookAt(lt.x, lt.y, lt.z);
    camera.aspect = viewRT.width / viewRT.height;
  } else {
    if (game.mode === 'eva') target = V.add(absPos(veh.body, tt), V.addScaled(eva.r, V.norm(eva.r), 1.2));
    else target = vehicleCenterAbs();
    const bodyAbs = absPos(veh.body, tt);
    up = V.norm(V.sub(target, bodyAbs));
    const { U, N, E } = horizonBasis(up);
    let off, look = null, camUp = U;
    if (cam.mode === 'chase' && game.mode === 'flight') {
      const fwd = veh.forward();
      const side = V.norm(V.cross(fwd, U.y > 0.99 ? E : U));
      off = V.add(V.scale(fwd, -cam.dist * 0.9), V.scale(side, cam.dist * 0.25));
      off = V.add(off, V.scale(U, cam.dist * 0.15));
    } else if (cam.mode === 'onboard' && game.mode === 'flight') {
      const fwd = veh.forward();
      const sideV = new THREE.Vector3(1, 0, 0).applyQuaternion(veh.q);
      const side = { x: sideV.x, y: sideV.y, z: sideV.z };
      const h = veh.stackHeight();
      const r = veh.parts.core.attached ? 2.6 : 2.4;
      off = V.add(V.scale(fwd, h * 0.42), V.scale(side, r + 0.6));
      look = V.add(V.scale(fwd, -h * 0.9), V.scale(side, r * 0.3));
      camUp = side;
    } else {
      const cp = Math.cos(cam.pitch);
      off = V.add(V.add(V.scale(E, Math.cos(cam.yaw) * cp * cam.dist), V.scale(N, Math.sin(cam.yaw) * cp * cam.dist)), V.scale(U, Math.sin(cam.pitch) * cam.dist));
    }
    let ca = V.add(target, off);
    // keep camera above terrain
    if (veh.body.type === 'rocky') {
      const cr = V.sub(ca, bodyAbs);
      const crn = V.len(cr);
      const gh = surfaceHeight(veh.body, V.scale(cr, 1 / crn), 2);
      const minR = veh.body.R + gh + 2.0 + Math.min(60, cam.dist * 0.04);
      if (crn < minR) ca = V.add(bodyAbs, V.scale(cr, minR / crn));
    }
    V.set(camAbs, ca);
    camera.up.set(camUp.x, camUp.y, camUp.z);
    const lt = look ? V.sub(V.add(target, look), camAbs) : V.sub(target, camAbs);
    camera.lookAt(lt.x, lt.y, lt.z);
  }
  camera.position.set(0, 0, 0);
  if (!(game.mode === 'interior' && game.view !== 'map')) camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateMatrixWorld();
  // camera near plane adaptivity
  const camBody = game.view === 'map' ? (cam.mapFocus || veh.body) : veh.body;
  const camRelBody = V.sub(camAbs, absPos(veh.body, tt));
  const camAltB = V.len(camRelBody) - veh.body.R;
  camera.near = game.view === 'map' ? Math.max(1, cam.mapDist * 0.001) : camAltB > 2e5 ? 5 : 0.25;
  camera.far = 3e13;
  camera.updateProjectionMatrix();
  void camBody;

  // ----- sun / lights
  const sunAbs = { x: 0, y: 0, z: 0 };
  const sunDirCam = V.norm(V.sub(sunAbs, camAbs));
  const dSun = V.len(camAbs);
  const sunI = 3.2 * Math.min(4, Math.pow(AU / Math.max(dSun, 1e9), 0.85));
  const inBody = veh.body;
  const T = sunTransmittance(inBody, camRelBody, sunDirCam);
  // planet shadow (eclipse) for airless bodies
  let shadow = 1;
  for (const b of [inBody, inBody.parentBody].filter((x) => x && x.type !== 'star')) {
    const rel = V.sub(camAbs, absPos(b, tt));
    const tc = -V.dot(rel, sunDirCam);
    if (tc > 0) { const pc = V.add(rel, V.scale(sunDirCam, tc)); if (V.len(pc) < b.R * 0.998) shadow = 0; }
  }
  const sc = new THREE.Color(T[0] * shadow, T[1] * shadow, T[2] * shadow);
  sunLight.color.copy(sc);
  sunLight.intensity = sunI;
  const tgtRel = game.view === 'map' ? { x: 0, y: 0, z: 0 } : V.sub(target, camAbs);
  sunLight.target.position.set(tgtRel.x, tgtRel.y, tgtRel.z);
  sunLight.position.set(tgtRel.x + sunDirCam.x * 400, tgtRel.y + sunDirCam.y * 400, tgtRel.z + sunDirCam.z * 400);
  const sh = game.mode === 'eva' ? 25 : Math.max(45, veh.stackHeight() * 0.9);
  const scam = sunLight.shadow.camera;
  scam.left = -sh; scam.right = sh; scam.top = sh; scam.bottom = -sh; scam.near = 50; scam.far = 900; scam.updateProjectionMatrix();
  // ambient: sky light
  const upC = V.norm(camRelBody);
  const sunEl = V.dot(upC, sunDirCam);
  const rho = atmoDensity(inBody, camAltB);
  const day = THREE.MathUtils.smoothstep(sunEl, -0.18, 0.25);
  let skyCol = new THREE.Color(0.02, 0.025, 0.035), gndCol = new THREE.Color(0.01, 0.01, 0.01), hemiI = 1.0;
  if (inBody.atmo && camAltB < inBody.atmo.h) {
    const L = pv[inBody.id].atmoU.uABetaR.value;
    const thick = Math.min(1, rho / inBody.atmo.rho0 * 1.2 + 0.1);
    const bn = new THREE.Color(L.x, L.y, L.z).multiplyScalar(1 / Math.max(L.x, L.y, L.z));
    if (inBody.id !== 'earth') bn.set(inBody.atmo.color[0], inBody.atmo.color[1], inBody.atmo.color[2]);
    skyCol = bn.multiplyScalar(0.55 * day * thick + 0.015);
    gndCol = new THREE.Color(0.35, 0.3, 0.25).multiplyScalar(0.35 * day + 0.01);
  } else if ((inBody.type === 'rocky' || inBody.type === 'gas') && camAltB < inBody.R * 2) {
    // reflected planet light
    const pl = sample(inBody, upC, 50000, tmpS);
    const k = Math.min(1, inBody.R / Math.max(camAltB, 1) * 0.6);
    gndCol = new THREE.Color(pl.r, pl.g, pl.b).multiplyScalar((0.9 * day + 0.01) * k);
    if (inBody.id === 'earth') gndCol.lerp(new THREE.Color(0.35, 0.5, 0.8).multiplyScalar(0.9 * day * k), 0.5);
  }
  hemi.color.copy(skyCol); hemi.groundColor.copy(gndCol); hemi.intensity = hemiI * Math.min(1.5, sunI / 3.2 + 0.3);
  hemi.position.set(upC.x, upC.y, upC.z);
  // environment
  const envKey = inBody.atmo && camAltB < inBody.atmo.h ? (inBody.id === 'earth' ? (day > 0.6 ? 'day' : day > 0.05 ? 'dusk' : 'space') : 'mars') : 'space';
  scene.environment = ENV[envKey];
  scene.environmentIntensity = envKey === 'space' ? 0.35 : 0.7 * Math.max(0.15, day);
  // stars fade in daylight sky
  const skyBright = inBody.atmo && camAltB < inBody.atmo.h ? day * Math.min(1, Math.exp(-camAltB / inBody.atmo.H) * (inBody.atmo.rho0 > 0.5 ? 6 : 30)) : 0;
  sky.fade.value = THREE.MathUtils.clamp(1 - skyBright * 1.3, 0, 1) * (game.view === 'map' ? 0.7 : 1);
  sky.update();
  renderer.toneMappingExposure = 1.0 + (1 - day) * (inBody.atmo && camAltB < inBody.atmo.h ? 0.6 : 0.0);
  for (const p of planets) {
    const ref = p.body;
    const pa = absPos(ref, tt);
    const rel = V.sub(pa, camAbs);
    const sd = ref.type === 'star' ? { x: 1, y: 0, z: 0 } : V.norm(V.scale(pa, -1));
    const isNear = ref === veh.body || (game.view === 'map' && ref === cam.mapFocus);
    const pI = 3.2 * Math.min(4, Math.pow(AU / Math.max(V.len(pa), 1e9), 0.85));
    const budget = isNear ? (settings.gfx === 'low' ? 4 : 7) : 1.2;
    const q = gfx().terr;
    p.sunTCamU.value.set(Math.max(T[0], 0.03), Math.max(T[1], 0.03), Math.max(T[2], 0.03));
    if (ref !== veh.body) p.sunTCamU.value.set(1, 1, 1);
    p.update(rel, sd, pI, tt, budget, V.scale(rel, -1), q);
  }

  // ----- space station
  {
    const sA = V.add(absPos(bodies.earth, tt), stationPos(tt));
    const rel = V.sub(sA, camAbs);
    const dist = V.len(rel);
    stationModel.visible = dist < 4e5 && game.view !== 'map';
    if (stationModel.visible) {
      stationModel.position.set(rel.x, rel.y, rel.z);
      stationModel.quaternion.copy(stationQuat(tt));
      // solar wings track the sun (rotate about the truss axis)
      const sd = V.norm(V.scale(sA, -1));
      const qi = stationModel.quaternion.clone().invert();
      const sl = new THREE.Vector3(sd.x, sd.y, sd.z).applyQuaternion(qi);
      const ang = Math.atan2(sl.x, sl.y);
      for (const w of stationModel.userData.wings) w.rotation.z = -ang;
    }
  }
  // ----- landing site beacon
  {
    const site = game.ap.site || (game.plan && game.plan.site && game.plan.target === veh.body.id ? game.plan.site : null);
    beacon.visible = false;
    if (site && game.view !== 'map' && veh.body.type === 'rocky') {
      const bAbs = absPos(veh.body, tt);
      const gp = V.add(bAbs, V.scale(site, veh.body.R + surfaceHeight(veh.body, site, 2)));
      const rel = V.sub(gp, camAbs);
      if (V.len(rel) < 2.5e5) {
        beacon.visible = true; beacon.position.set(rel.x, rel.y, rel.z);
        beacon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(site.x, site.y, site.z));
        const sc = Math.max(1, V.len(rel) / 2500); beacon.scale.set(sc, Math.max(1, sc * 0.5), sc);
      }
    }
    // map marker
    const ms = game.sitePick && game.sitePick.site ? { b: game.sitePick.body, s: game.sitePick.site } : site ? { b: veh.body, s: site } : null;
    siteMarker.visible = !!ms && game.view === 'map';
    if (siteMarker.visible) {
      const p = V.sub(V.add(absPos(ms.b, tt), V.scale(ms.s, ms.b.R * 1.01)), camAbs);
      siteMarker.position.set(p.x, p.y, p.z);
      const k = V.len(p) * 0.025; siteMarker.scale.set(k, k, 1);
    }
  }
  // ----- vehicle
  const vehAbs = V.add(absPos(veh.body, tt), veh.r);
  const vrel = V.sub(vehAbs, camAbs);
  rocket.root.position.set(vrel.x, vrel.y, vrel.z);
  rocket.root.quaternion.copy(veh.q);
  const pr = veh.pressureRatio();
  rocket.sync(veh, dt, pr);
  rocket.root.visible = !game.failed && game.view !== 'map' || (game.view === 'map' && false);
  // launch pad
  const earthAbs = absPos(bodies.earth, tt);
  const siteH = surfaceHeight(bodies.earth, LAUNCH_SITE_DIR, 1);
  const padAbs = V.add(earthAbs, V.scale(LAUNCH_SITE_DIR, bodies.earth.R + siteH));
  const padRel = V.sub(padAbs, camAbs);
  const padDist = V.len(padRel);
  pad.group.visible = padDist < 3e5 && game.view !== 'map';
  if (pad.group.visible) {
    pad.group.position.set(padRel.x, padRel.y, padRel.z);
    const { U, E } = horizonBasis(LAUNCH_SITE_DIR);
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(E.x, E.y, E.z), new THREE.Vector3(U.x, U.y, U.z), new THREE.Vector3().crossVectors(new THREE.Vector3(E.x, E.y, E.z), new THREE.Vector3(U.x, U.y, U.z)));
    pad.group.quaternion.setFromRotationMatrix(m);
    pad.update(game.countdown, game.launched || veh.parts.core.lit, day < 0.2);
  }
  // ----- particles
  emitParticles(dt, pr);
  const camRelVehBody = V.sub(camAbs, absPos(particles.body || veh.body, tt));
  particles.update(Math.min(dt, 0.1) * Math.min(game.warpEff || 1, 4), camRelVehBody, new THREE.Color(sc.r * sunI * 0.35, sc.g * sunI * 0.35, sc.b * sunI * 0.35), new THREE.Color(skyCol.r * 2.0 + 0.1, skyCol.g * 2.0 + 0.1, skyCol.b * 2.0 + 0.12), sunDirCam, window.innerHeight * renderer.getPixelRatio() / (2 * Math.tan(camera.fov * Math.PI / 360)));
  particles.points.visible = game.view !== 'map';
  // ----- debris
  updateDebris(Math.min(dt, 0.1) * Math.min(game.warpEff || 1, 4));
  // ----- astronaut
  if (game.mode === 'eva') {
    const ar = V.sub(V.add(absPos(veh.body, tt), eva.r), camAbs);
    astro.root.position.set(ar.x, ar.y, ar.z);
    const { U, N, E } = horizonBasis(V.norm(eva.r));
    const fwd = V.add(V.scale(E, Math.cos(eva.heading)), V.scale(N, Math.sin(eva.heading)));
    const z = new THREE.Vector3(fwd.x, fwd.y, fwd.z), y = new THREE.Vector3(U.x, U.y, U.z), x = new THREE.Vector3().crossVectors(y, z);
    astro.root.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  }
  // ----- rocks near landing
  const nearSurf = veh.body.type === 'rocky' && veh.body.id !== 'earth' && (veh.landed || veh.terrainAlt() < 400) && game.view !== 'map';
  rocks.group.visible = nearSurf;
  if (nearSurf) {
    const ctr = V.norm(game.mode === 'eva' ? eva.r : veh.r);
    if (!lastRockCenter || rockBody !== veh.body || V.dist(ctr, lastRockCenter) * veh.body.R > 45) {
      lastRockCenter = ctr; rockBody = veh.body;
      const s = sample(veh.body, ctr, 1, tmpS);
      rocks.rebuild(veh.body, ctr, (d) => surfaceHeight(veh.body, d, 0.5), [Math.pow(s.r, 0.4545) * 0.85, Math.pow(s.g, 0.4545) * 0.85, Math.pow(s.b, 0.4545) * 0.85]);
    }
    rocks.place(camRelBody);
  }
  // trees on Earth near the camera
  {
    const E = bodies.earth;
    const cr = V.sub(camAbs, absPos(E, tt));
    const ca = V.len(cr) - E.R;
    const on = ca < 4000 && game.view !== 'map';
    trees.group.visible = on;
    if (on) {
      const cd = V.norm(cr);
      if (!trees.center || trees.center.distanceTo(new THREE.Vector3(cd.x, cd.y, cd.z)) * E.R > 260) trees.rebuild(E, cd, (d) => surfaceHeight(E, d, 2));
      trees.place(cr);
    }
  }
  setTerrainTime(performance.now() / 1000);
  // flags
  for (const f of flagMeshes) {
    const vis = f.body === veh.body && game.view !== 'map';
    f.mesh.visible = vis;
    if (!vis) continue;
    const rr = V.sub(V.add(absPos(f.body, tt), f.r), camAbs);
    if (V.len(rr) > 8000) { f.mesh.visible = false; continue; }
    f.mesh.position.set(rr.x, rr.y, rr.z);
    f.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(f.dir.x, f.dir.y, f.dir.z));
  }
  // ----- audio
  const near = game.view === 'map' ? 0.25 : Math.max(0.15, Math.min(1, 300 / Math.max(V.len(vrel), 1)));
  const lit = veh.engineLit() && (veh.parts[veh.activeStageKey()]?.fuel > 0 || veh.unlimitedFuel);
  audio.update({ thrust: lit ? veh.throttle : 0, pressure: pr, bigEngine: veh.parts.core.attached, near, dynP: veh.dynP || 0, heat: veh.heat || 0, speed: V.len(veh.v) });
  // ----- navball
  if (game.view !== 'map' && game.mode === 'flight') {
    const pro = V.len(veh.v) > 0.5 ? V.norm(veh.v) : null;
    navball.update(veh.q, veh.up(), pro, null);
  }
}

function emitParticles(dt, pr) {
  const veh = game.veh;
  if (game.failed || dt <= 0) return;
  const lit = veh.engineLit() && veh.throttle > 0 && (veh.parts[veh.activeStageKey()]?.fuel > 0 || veh.unlimitedFuel);
  const fwd = veh.forward();
  const qv = veh.q;
  const up = veh.up();
  const alt = veh.terrainAlt();
  const b = veh.body;
  if (lit && pr > 0.01 && (game.warpEff || 1) <= 4) {
    const noz = rocket.activeNozzles(veh);
    const rate = (veh.parts.core.attached ? 70 : 25) * veh.throttle * Math.min(1, pr * 3);
    const n = Math.min(8, Math.floor(rate * dt + Math.random()));
    for (let i = 0; i < n; i++) {
      const nz = noz[Math.floor(Math.random() * noz.length)];
      const lp = new THREE.Vector3(nz.x, nz.y - 3, nz.z).applyQuaternion(qv);
      const p = V.add(veh.r, { x: lp.x, y: lp.y, z: lp.z });
      const vj = V.add(V.scale(fwd, -(40 + Math.random() * 40)), { x: (Math.random() - 0.5) * 8, y: (Math.random() - 0.5) * 8, z: (Math.random() - 0.5) * 8 });
      particles.emit(b, p, V.add(veh.v, vj), 6 + Math.random() * 6, 2 + nz.r * 2, 18 + Math.random() * 14, alt < 3000 ? 0 : 0, 1.4, 0.4);
    }
  }
  // pre-launch LOX venting
  if (veh.onPad && !veh.parts.core.lit && b.id === 'earth' && Math.random() < dt * 9) {
    const ys = [36, 42.5, 54.5, 23];
    const y = ys[Math.floor(Math.random() * ys.length)] - rocket.bottom;
    const a = Math.random() * Math.PI * 2;
    const lp = new THREE.Vector3(Math.cos(a) * 2.4, y, Math.sin(a) * 2.4).applyQuaternion(qv);
    const out = new THREE.Vector3(Math.cos(a), -0.4, Math.sin(a)).applyQuaternion(qv);
    particles.emit(b, V.add(veh.r, { x: lp.x, y: lp.y, z: lp.z }), { x: out.x * 2.5, y: out.y * 2.5, z: out.z * 2.5 }, 3.5 + Math.random() * 2, 1.2, 7, 0, 0.6, -0.5);
  }
  // launch pad billows
  if (lit && veh.parts.core.attached && alt < 160 && b.id === 'earth') {
    const { U, N } = horizonBasis(up);
    const k = Math.min(10, Math.floor(40 * dt + Math.random()));
    for (let i = 0; i < k; i++) {
      const s = Math.random() < 0.5 ? 1 : -1;
      const base = V.scale(LAUNCH_SITE_DIR, b.R + surfaceHeight(b, LAUNCH_SITE_DIR, 1) + 3);
      const p = V.add(base, V.scale(N, s * (5 + Math.random() * 10)));
      const v = V.add(V.scale(N, s * (25 + Math.random() * 35)), V.add(V.scale(U, 3 + Math.random() * 8), V.scale(V.norm(V.cross(U, N)), (Math.random() - 0.5) * 20)));
      particles.emit(b, p, v, 10 + Math.random() * 8, 8, 40 + Math.random() * 30, i % 6 === 0 ? 1 : 0, 0.35, 1.2);
    }
  }
  // landing dust
  if (lit && b.type === 'rocky' && alt < 40 && !veh.parts.core.attached && b.id !== 'earth') {
    const { U, N, E } = horizonBasis(up);
    const k = Math.min(6, Math.floor(30 * dt * veh.throttle * (1 - alt / 40) + Math.random()));
    for (let i = 0; i < k; i++) {
      const a = Math.random() * Math.PI * 2;
      const dir = V.add(V.scale(E, Math.cos(a)), V.scale(N, Math.sin(a)));
      const gp = V.scale(up, b.R + surfaceHeight(b, up, 1) + 0.5);
      particles.emit(b, V.add(gp, V.scale(dir, 2)), V.add(V.scale(dir, 15 + Math.random() * 20), V.scale(U, 2)), 2.5 + Math.random() * 2, 2, 12, 2, b.atmo ? 0.8 : 0.15, 0);
    }
  }
  // re-entry plasma
  if (veh.heat > 3e6 && !veh.landed) {
    const k = Math.min(6, Math.floor(Math.min(1, veh.heat / 3e7) * 60 * dt + Math.random()));
    for (let i = 0; i < k; i++) {
      const vd = V.norm(veh.v);
      particles.emit(b, V.addScaled(veh.r, vd, -3), V.add(veh.v, V.scale(vd, -300 - Math.random() * 200)), 0.8 + Math.random() * 0.6, 4, 14, 3, 1.5, 0);
    }
  }
}

// ---------------- countdown ----------------
function updateCountdown(dt) {
  if (game.countdown === null) { $('countdown').classList.add('hide'); return; }
  game.countdown -= dt;
  const c = Math.ceil(game.countdown);
  const el = $('countdown');
  el.classList.remove('hide');
  el.textContent = c > 0 ? digits(c) : t('liftoff');
  if (c < game.lastBeep && c >= 0) { game.lastBeep = c; audio.beep(c === 0); }
  const veh = game.veh;
  if (game.countdown <= 0 && !veh.parts.core.lit) {
    veh.throttle = game.ap.active() ? 1 : Math.max(game.throttleUI, 1);
    game.throttleUI = veh.throttle;
    veh.doAction('launch');
  }
  if (game.countdown < -1.5) { game.countdown = null; el.classList.add('hide'); }
}

// ---------------- main loop ----------------
let last = performance.now();
let menuSpin = 0;
let frameCount = 0;
function frame(now) {
  requestAnimationFrame(frame);
  frameCount++;
  let dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (game.mode === 'menu') {
    menuSpin += dt;
    cam.yaw = 2.9 + Math.sin(menuSpin * 0.05) * 0.6;
    cam.pitch = 0.04 + Math.sin(menuSpin * 0.07) * 0.03;
    game.t += dt * 20;
  } else if (game.mode === 'interior') {
    if (!game.paused) {
      if (game.veh.docked) stepSim(game, dt); else game.t += dt;
      const hs = game.interior.update(dt, intInput);
      if (hs !== curHotspot) {
        curHotspot = hs;
        $('intAct').classList.toggle('hide', !hs);
        if (hs) $('intAct').textContent = t(hs.key);
      }
      intScreenT -= dt;
      if (intScreenT <= 0) { intScreenT = 0.5; game.interior.drawScreens(game); }
    }
  } else if (!game.paused && loadingFrames < 0) {
    updateCountdown(dt);
    if (game.mode === 'eva') { updateEVA(dt); game.t += dt; }
    else stepSim(game, dt);
    if (game.veh.parts.core.lit && game.veh.onPad === false) { /* flying */ }
    saveTimer += dt;
    if (saveTimer > 20) { saveTimer = 0; autosave(); }
  }
  if (game.mode === 'interior' && game.view !== 'map') {
    // world only feeds the window/video-wall render target (every 3rd frame)
    if (frameCount % 3 === 0) {
      updateWorld(game.paused ? 0 : dt * 3);
      renderer.setRenderTarget(viewRT); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null);
      game.interior.viewMat.map = viewRT.texture; game.interior.viewMat.needsUpdate = !game.interior.viewMat.userData.set; game.interior.viewMat.userData.set = true;
    }
    const I = game.interior;
    I.camera.aspect = window.innerWidth / window.innerHeight; I.camera.updateProjectionMatrix();
    renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
    renderMain(I.scene, I.camera);
    return;
  }
  updateWorld(game.paused ? 0 : dt);
  if (game.view === 'map') updateMap(dt);
  // loading overlay: wait for nearby terrain
  if (loadingFrames >= 0) {
    loadingFrames++;
    const tq = pv[game.veh.body.id].terrain;
    const busy = tq ? tq.pending : 0;
    const el = (performance.now() - loadingStart) / 1000;
    $('loadBar').style.width = `${Math.min(100, el / 6 * 100)}%`;
    if ((el > 0.8 && busy === 0) || el > 7) { loadingFrames = -1; $('loading').classList.add('hide'); }
  }
  hudTimer -= dt;
  if (hudTimer <= 0 && (game.mode === 'flight' || game.mode === 'eva')) { hudTimer = 0.1; updateHUD(); }
  renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
  renderMain(scene, camera);
  if (updateFlare(dt) && settings.gfx !== 'low') renderer.render(flareScene, flareCam);
  if (game.mode === 'flight' && game.view !== 'map' && !$('hud').classList.contains('hide')) {
    const r = $('navWrap').getBoundingClientRect();
    navball.render(renderer, { x: r.left, y: window.innerHeight - r.bottom, w: r.width, h: r.height });
  }
}

// ---------------- interiors ----------------
const intInput = { x: 0, y: 0, up: 0, down: 0 };
let curHotspot = null, intScreenT = 0;
joystick($('intJoy'), (x, y) => { intInput.x = x; intInput.y = y; });
holdBtn($('intUp'), () => { intInput.up = 1; }, () => { intInput.up = 0; });
holdBtn($('intDown'), () => { intInput.down = 1; }, () => { intInput.down = 0; });
$('intPause').onclick = () => { audio.click(); openPause(); };
$('intMap').onclick = () => { audio.click(); toggleMap(); };
$('intAct').onclick = () => { audio.click(); if (curHotspot) hotspotAction(curHotspot.action); };
const interiors = {};
function enterInterior(kind) {
  if (!interiors[kind]) interiors[kind] = new Interior(kind, roomEnv);
  const I = interiors[kind];
  if (kind === 'station') { I.pos.set(17.4, 0, 0); I.yaw = Math.PI / 2; I.pitch = 0; I.vel.set(0, 0, 0); }
  game.interior = I; game.mode = 'interior'; game.view = 'flight'; curHotspot = null;
  $('menu').classList.add('hide'); $('langSw').classList.add('hide'); $('loading').classList.add('hide');
  $('hud').classList.remove('hide'); $('flightUI').classList.add('hide'); $('evaUI').classList.add('hide'); $('mapUI').classList.add('hide');
  $('intUI').classList.remove('hide'); $('intAct').classList.add('hide');
  $('intUD').classList.toggle('hide', kind !== 'station');
  $('intWhere').textContent = t(kind === 'base' ? 'whereBase' : 'whereStation');
  I.drawScreens(game);
}
function leaveInterior() {
  $('intUI').classList.add('hide');
  game.interior = null;
}
function enterBase() {
  game.veh = new Vehicle(); game.veh.unlimitedFuel = settings.fuel === 'unlimited';
  game.ap = new Autopilot(game); game.launched = false; game.failed = false; game.countdown = null;
  resetRocketVisual(); clearDebris(); particles.clear();
  enterInterior('base');
}
function hotspotAction(a) {
  if (a === 'plan') openPlan(false);
  else if (a === 'pad') { leaveInterior(); newLaunch(); }
  else if (a === 'sleep') { if (!game.veh.docked || true) game.t += 8 * 3600; if (game.veh.docked) game.syncDocked(); toast(t('rested')); }
  else if (a === 'eat') { toast(t('ateMeal')); audio.success(); }
  else if (a === 'cook') { toast(t('coffee')); audio.step(); }
  else if (a === 'ship') { leaveInterior(); game.mode = 'flight'; $('flightUI').classList.remove('hide'); cam.dist = 60; buildSAS(); applyI18n(); }
}

// ---------------- mission planning ----------------
const LANDABLE = (b) => b.type === 'rocky';
function openPlan(inFlight) {
  const p = game.plan || (game.plan = { target: 'moon', land: true, site: null, station: false });
  const veh = game.veh;
  const opts = [['station', t('station')], ['earthOrbit', t('earthOrbit')], ...bodyList.filter((b) => b.id !== 'sun').map((b) => [b.id, t(b.id)])];
  const cur = p.station ? 'station' : p.orbitOnly ? 'earthOrbit' : p.target;
  const tb = bodies[p.target];
  const html = `<h2>${t('plan')}</h2><div class="grid">` + opts.map(([id, name]) => {
    const col = id === 'station' ? '#bfe3ff' : id === 'earthOrbit' ? '#5fa8ff' : BODY_COL[id];
    return `<button class="btn tgt ${cur === id ? 'on' : ''}" data-d="${id}"><i style="background:${col}"></i><div><span>${name}</span></div></button>`;
  }).join('') + `</div>` +
    (!p.station && !p.orbitOnly && LANDABLE(tb) ? `<div class="planRow"><button class="btn ${p.land ? 'on' : ''}" id="pLand">${p.land ? '☑' : '☐'} ${t('planLand')}</button>` +
      (p.land ? `<button class="btn" id="pSite">📍 ${t('pickSite')}</button><span style="color:#9fc0e0;font-size:calc(var(--fs)*.85)">${p.site ? t('siteSet') : t('siteAuto')}</span>` : '') + `</div>` : '') +
    `<div class="planRow">` + (inFlight ? `<button class="btn primary" id="pStart">🤖 ${t('startMission')}</button>` : `<button class="btn go" id="pLaunch">🚀 ${t('launchAuto')}</button><button class="btn" id="pPad">${t('goPad')}</button>`) +
    `<button class="btn" id="pClose">${t('close')}</button></div>`;
  openModal(html, (panel) => {
    panel.querySelectorAll('[data-d]').forEach((b) => b.onclick = () => {
      audio.click(); const d = b.dataset.d;
      p.station = d === 'station'; p.orbitOnly = d === 'earthOrbit';
      if (!p.station && !p.orbitOnly) { if (p.target !== d) p.site = null; p.target = d; p.land = LANDABLE(bodies[d]); }
      else p.target = 'earth';
      openPlan(inFlight);
    });
    if ($('pLand')) $('pLand').onclick = () => { audio.click(); p.land = !p.land; openPlan(inFlight); };
    if ($('pSite')) $('pSite').onclick = () => { audio.click(); closeModal(); startSitePick(bodies[p.target], (site) => { p.site = site; openPlan(inFlight); }); };
    if ($('pLaunch')) $('pLaunch').onclick = () => { audio.click(); closeModal(); leaveInterior(); newLaunch(); launchPlanned(); };
    if ($('pPad')) $('pPad').onclick = () => { audio.click(); closeModal(); leaveInterior(); newLaunch(); };
    if ($('pStart')) $('pStart').onclick = () => { audio.click(); closeModal(); launchPlanned(); };
    $('pClose').onclick = () => { audio.click(); closeModal(); };
  });
  void veh;
}
function launchPlanned() {
  const p = game.plan; if (!p) return;
  const target = p.station || p.orbitOnly ? bodies.earth : bodies[p.target];
  const ok = game.ap.startMission(target, { land: !p.station && !p.orbitOnly && p.land, site: p.land ? p.site : null, station: p.station });
  if (!ok && !game.ap.active()) toast(t('ap_fail'));
}
let sitePickReturn = null;
function startSitePick(body, cb) {
  const wasInterior = game.mode === 'interior';
  game.sitePick = { body, site: null, cb };
  sitePickReturn = { wasInterior };
  if (wasInterior) $('intUI').classList.add('hide');
  toggleMap(true);
  cam.mapFocus = body; cam.selected = null; cam.mapDist = body.R * 3.2;
  const sd = V.norm(V.scale(absPos(body, game.t), -1));
  cam.mapYaw = Math.atan2(sd.z, sd.x) + 0.35; cam.mapPitch = 0.25;
  showSiteInfo();
}
function showSiteInfo() {
  const info = $('mapInfo'); info.classList.remove('hide');
  const sp = game.sitePick;
  info.innerHTML = `<span>📍 ${t('tapSite')}</span>` + (sp.site ? `<button class="btn go" id="siteOk">${t('confirm')}</button>` : '') + `<button class="btn" id="siteX">${t('close')}</button>`;
  if ($('siteOk')) $('siteOk').onclick = () => { audio.click(); const s0 = game.sitePick; endSitePick(); s0.cb(s0.site); };
  $('siteX').onclick = () => { audio.click(); endSitePick(); };
}
function endSitePick() {
  game.sitePick = null;
  toggleMap(false);
  if (sitePickReturn && sitePickReturn.wasInterior) { $('intUI').classList.remove('hide'); $('flightUI').classList.add('hide'); }
}

// ---------------- boot ----------------
setLang(getLang());
applyI18n();
showMenu();
resize();
requestAnimationFrame(frame);
function teleport(id, mode, dirv) {
  const b = bodies[id];
  const veh = game.veh;
  const P = veh.parts;
  P.boosters.attached = P.core.attached = P.les.attached = P.fairing.attached = false;
  if (mode !== 'orbitFull') P.upper.attached = false;
  P.lander.lit = true; veh.onPad = false; game.launched = true;
  veh.body = b;
  const sd = V.norm(V.scale(absPos(b, game.t), -1));
  const d = V.norm(dirv || V.add(V.rotY(sd, -0.9), { x: 0, y: 0.08, z: 0 }));
  if (mode === 'landed') {
    veh.r = V.scale(d, b.R + surfaceHeight(b, d, 1) + 0.04); veh.v = V.v(); veh.landed = true; P.lander.legs = true; rocket.setLegs(1);
  } else {
    const r = b.R + lowOrbitAlt(b);
    veh.r = V.scale(d, r); veh.v = V.scale(V.norm(V.cross({ x: 0, y: 1, z: 0 }, d)), Math.sqrt(b.mu / r)); veh.landed = false;
  }
  veh.q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d.x, d.y, d.z));
  return b.id;
}
window.__ov = { particles, composer, bloomPass, renderPass, teleport, startEVA, enterInterior, interiors, enterBase, sim: (sec) => { const n = Math.round(sec * 60); for (let i = 0; i < n; i++) { updateCountdown(1 / 60); stepSim(game, 1 / 60); } return game.veh.altitude(); }, terrainPoolSize, frames: () => frameCount, game, cam, settings, toast, newLaunch, toggleMap, pv, renderer, scene, camera };
