// Orbital space station around Earth: orbit, docking port, and a detailed exterior model.
import * as THREE from 'three';
import { bodies } from './bodies.js';
import { V } from './orbit.js';

const E = bodies.earth;
export const STATION = {
  body: E,
  a: E.R + 120000,
  phase: 2.2,
  portDist: 21.5, // docking port distance ahead of centre along velocity
};
STATION.n = Math.sqrt(E.mu / Math.pow(STATION.a, 3));
STATION.period = 2 * Math.PI / STATION.n;
STATION.v = Math.sqrt(E.mu / STATION.a);

export function stationPos(t) {
  const th = STATION.phase + STATION.n * t;
  return { x: STATION.a * Math.cos(th), y: 0, z: -STATION.a * Math.sin(th) };
}
export function stationVel(t) {
  const th = STATION.phase + STATION.n * t;
  return { x: -STATION.v * Math.sin(th), y: 0, z: -STATION.v * Math.cos(th) };
}
// LVLH-like frame: X = along velocity, Y = orbit normal (+Y world), Z = radial-out
export function stationFrame(t) {
  const r = stationPos(t), v = stationVel(t);
  const fwd = V.norm(v), up = V.norm(r), side = { x: 0, y: 1, z: 0 };
  return { fwd, up, side };
}
export function portPos(t) {
  const r = stationPos(t);
  return V.add(r, V.scale(V.norm(stationVel(t)), STATION.portDist));
}
// quaternion for the station model: model +X = forward (velocity), model +Y = radial up
export function stationQuat(t) {
  const { fwd, up } = stationFrame(t);
  const x = new THREE.Vector3(fwd.x, fwd.y, fwd.z), y = new THREE.Vector3(up.x, up.y, up.z);
  const z = new THREE.Vector3().crossVectors(x, y);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildStationModel() {
  const g = new THREE.Group();
  const panelTex = canvasTex(512, 256, (x, w, h) => {
    x.fillStyle = '#e6e6e0'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) { x.fillStyle = `rgba(0,0,0,${0.02 + Math.random() * 0.05})`; x.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); }
    x.strokeStyle = 'rgba(70,70,70,.35)'; x.lineWidth = 2;
    for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); }
    for (let j = 0; j <= 8; j++) { x.beginPath(); x.moveTo(0, j * 32); x.lineTo(w, j * 32); x.stroke(); }
    x.fillStyle = '#c9a646'; for (let i = 0; i < 6; i++) x.fillRect(Math.random() * w, Math.random() * h, 18, 6);
  });
  panelTex.wrapS = panelTex.wrapT = THREE.RepeatWrapping;
  const solarTex = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = '#0b1838'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
      const gr = x.createLinearGradient(i * 32, j * 32, i * 32 + 32, j * 32 + 32);
      gr.addColorStop(0, '#1a3a7a'); gr.addColorStop(1, '#0d2150');
      x.fillStyle = gr; x.fillRect(i * 32 + 1, j * 32 + 1, 30, 30);
    }
    x.strokeStyle = 'rgba(200,170,90,.55)'; x.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); }
  });
  solarTex.wrapS = solarTex.wrapT = THREE.RepeatWrapping;
  const M = {
    hull: new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.55, metalness: 0.25 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf0f0ea, roughness: 0.5, metalness: 0.1 }),
    truss: new THREE.MeshStandardMaterial({ color: 0xb9bcc0, roughness: 0.4, metalness: 0.8 }),
    solar: new THREE.MeshStandardMaterial({ map: solarTex, roughness: 0.25, metalness: 0.6, side: THREE.DoubleSide, emissive: 0x050b1a }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd8aa3c, roughness: 0.35, metalness: 1.0 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x223344, roughness: 0.05, metalness: 0.9 }),
    radiator: new THREE.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.7, side: THREE.DoubleSide }),
    light: new THREE.MeshBasicMaterial({ color: 0xff3030 }),
    lightG: new THREE.MeshBasicMaterial({ color: 0x30ff60 }),
  };
  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, parent = g) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  };
  const cylX = (r, len, mat, x, y = 0, z = 0) => add(new THREE.CylinderGeometry(r, r, len, 32), mat, x, y, z, 0, 0, Math.PI / 2);
  // pressurised modules along X (forward = +X)
  cylX(2.1, 8, M.hull, 15); // docking node / forward module
  cylX(1.2, 1.4, M.truss, 19.7); // docking adapter
  add(new THREE.TorusGeometry(1.05, 0.12, 10, 24), M.gold, 20.6, 0, 0, 0, Math.PI / 2, 0);
  cylX(2.2, 10, M.hull, 6); // lab
  cylX(2.3, 4.4, M.white, -1.2); // central node
  cylX(2.2, 9, M.hull, -8); // galley + quarters
  cylX(2.0, 6, M.hull, -15.5); // service module
  // cupola under central node (nadir = -Y)
  const cup = add(new THREE.CylinderGeometry(1.4, 1.7, 1.4, 7), M.white, -1.2, -2.9, 0);
  add(new THREE.CircleGeometry(0.7, 7), M.glass, -1.2, -3.62, 0, Math.PI / 2, 0, 0);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const w = add(new THREE.PlaneGeometry(0.9, 0.7), M.glass, -1.2 + Math.cos(a) * 1.56, -2.9, Math.sin(a) * 1.56); w.lookAt(new THREE.Vector3(-1.2 + Math.cos(a) * 4, -3.4, Math.sin(a) * 4)); }
  void cup;
  // side modules
  const side = add(new THREE.CylinderGeometry(2.0, 2.0, 7, 32), M.hull, -1.2, 0, 5.8, Math.PI / 2, 0, 0);
  add(new THREE.CylinderGeometry(2.0, 2.0, 7, 32), M.hull, -1.2, 0, -5.8, Math.PI / 2, 0, 0);
  void side;
  // main truss (along Z = across track)
  const trussLen = 90;
  const tg = new THREE.Group(); tg.position.set(-1.2, 3.6, 0); g.add(tg);
  const beam = new THREE.CylinderGeometry(0.09, 0.09, 1, 6);
  const tmp = new THREE.Object3D();
  const beams = [];
  const S = 1.4;
  for (let z = -trussLen / 2; z < trussLen / 2; z += 3) {
    const c = [[-S, -S], [S, -S], [S, S], [-S, S]];
    for (const [x, y] of c) beams.push([x, y, z, x, y, z + 3]);
    for (let k = 0; k < 4; k++) { const a = c[k], b = c[(k + 1) % 4]; beams.push([a[0], a[1], z, b[0], b[1], z]); beams.push([a[0], a[1], z, b[0], b[1], z + 3]); }
  }
  const inst = new THREE.InstancedMesh(beam, M.truss, beams.length);
  beams.forEach((b, i) => {
    const p0 = new THREE.Vector3(b[0], b[1], b[2]), p1 = new THREE.Vector3(b[3], b[4], b[5]);
    tmp.position.copy(p0).add(p1).multiplyScalar(0.5);
    tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize());
    tmp.scale.set(1, p0.distanceTo(p1), 1); tmp.updateMatrix(); inst.setMatrixAt(i, tmp.matrix);
  });
  inst.castShadow = true; tg.add(inst);
  // solar array wings at truss ends (rotate to face the sun -> handled by updateStation)
  const wings = [];
  for (const zEnd of [-trussLen / 2 - 1, trussLen / 2 + 1]) {
    const wg = new THREE.Group(); wg.position.set(0, 0, zEnd); tg.add(wg);
    for (const off of [-1, 1]) {
      const arm = new THREE.Group(); arm.position.set(0, 0, off * 0.0); wg.add(arm);
      for (const sx of [-1, 1]) {
        const pnl = add(new THREE.BoxGeometry(34, 0.08, 11), M.solar, sx * 19, 0, off * 6.2, 0, 0, 0, arm);
        pnl.material.map.repeat.set(4, 1);
        add(new THREE.BoxGeometry(34, 0.12, 0.25), M.truss, sx * 19, 0, off * 6.2 + 5.6, 0, 0, 0, arm);
      }
      add(new THREE.CylinderGeometry(0.25, 0.25, 4, 8), M.truss, 0, 0, off * 2.5, Math.PI / 2, 0, 0, arm);
    }
    wings.push(wg);
  }
  // radiators
  for (const z of [-14, 14]) {
    const r = add(new THREE.BoxGeometry(3.4, 0.06, 13), M.radiator, 0, -2.5, z, 0, 0, 0, tg);
    r.rotation.x = 0;
  }
  // antennas / dishes
  const dish = add(new THREE.SphereGeometry(1.1, 20, 10, 0, Math.PI * 2, 0, 1.0), M.white, 6, 3.4, 0, Math.PI, 0, 0);
  add(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 6), M.truss, 6, 2.6, 0);
  void dish;
  // nav lights
  add(new THREE.SphereGeometry(0.18, 8, 6), M.light, -1.2, 3.6, -trussLen / 2);
  add(new THREE.SphereGeometry(0.18, 8, 6), M.lightG, -1.2, 3.6, trussLen / 2);
  // handrails (gold)
  for (let x = 10; x < 20; x += 1.2) add(new THREE.BoxGeometry(0.08, 0.08, 0.6), M.gold, x, 2.15, 0.5);
  g.userData.wings = wings;
  return g;
}
