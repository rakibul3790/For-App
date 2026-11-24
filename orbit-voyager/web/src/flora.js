// Trees scattered on Earth's land around the camera (instanced, deterministic per world cell).
import * as THREE from 'three';
import { hash3 } from './noise.js';
import { sample } from './terrain.js';
import { LAUNCH_SITE_DIR } from './bodies.js';

function colored(geo, col) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const n = g.attributes.position.count;
  const c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = 0.85 + 0.3 * ((i * 7919) % 13) / 13;
    c[i * 3] = col[0] * k; c[i * 3 + 1] = col[1] * k; c[i * 3 + 2] = col[2] * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}
function merge(list) {
  let n = 0; for (const g of list) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
  let o = 0;
  for (const g of list) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; }
  const m = new THREE.BufferGeometry();
  m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); m.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return m;
}

export class TreeField {
  constructor() {
    this.group = new THREE.Group();
    const trunkC = [0.32, 0.22, 0.14];
    // conifer
    const c1 = [];
    c1.push(colored(new THREE.CylinderGeometry(0.12, 0.18, 2.4, 6).translate(0, 1.2, 0), trunkC));
    for (let i = 0; i < 4; i++) c1.push(colored(new THREE.ConeGeometry(1.6 - i * 0.32, 2.6, 8).translate(0, 2.6 + i * 1.5, 0), [0.05, 0.14, 0.07]));
    const conifer = merge(c1); conifer.computeVertexNormals();
    // broadleaf
    const c2 = [];
    c2.push(colored(new THREE.CylinderGeometry(0.15, 0.25, 3.2, 6).translate(0, 1.6, 0), trunkC));
    c2.push(colored(new THREE.IcosahedronGeometry(2.1, 1).translate(0, 4.4, 0), [0.1, 0.21, 0.06]));
    c2.push(colored(new THREE.IcosahedronGeometry(1.5, 1).translate(1.1, 3.8, 0.4), [0.13, 0.24, 0.07]));
    c2.push(colored(new THREE.IcosahedronGeometry(1.4, 1).translate(-1.0, 3.9, -0.5), [0.09, 0.19, 0.05]));
    const broad = merge(c2); broad.computeVertexNormals();
    // palm (coastal)
    const c3 = [];
    c3.push(colored(new THREE.CylinderGeometry(0.12, 0.2, 6, 6).translate(0, 3, 0), [0.45, 0.36, 0.24]));
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; c3.push(colored(new THREE.ConeGeometry(0.35, 3.2, 4).rotateZ(Math.PI / 2 + 0.5).translate(1.5, 5.6, 0).rotateY(a), [0.2, 0.42, 0.14])); }
    const palm = merge(c3); palm.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true });
    this.kinds = [conifer, broad, palm].map((g) => { const m = new THREE.InstancedMesh(g, mat, 1600); m.count = 0; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; this.group.add(m); return m; });
    this.items = [[], [], []];
    this.center = null;
  }
  // camRel: camera position relative to Earth centre; R: radius
  rebuild(body, camDir, heightFn) {
    const R = body.R;
    const items = [[], [], []];
    const cell = 22;
    const up = new THREE.Vector3(camDir.x, camDir.y, camDir.z);
    const e = new THREE.Vector3(0, 1, 0).cross(up); if (e.lengthSq() < 1e-8) e.set(1, 0, 0); e.normalize();
    const n = up.clone().cross(e);
    const s = { h: 0, r: 0, g: 0, b: 0, water: 0 };
    const RAD = 46;
    const site = new THREE.Vector3(LAUNCH_SITE_DIR.x, LAUNCH_SITE_DIR.y, LAUNCH_SITE_DIR.z);
    for (let a = -RAD; a <= RAD; a++) for (let b = -RAD; b <= RAD; b++) {
      if (a * a + b * b > RAD * RAD) continue;
      const p = up.clone().multiplyScalar(R).addScaledVector(e, a * cell).addScaledVector(n, b * cell);
      const ci = Math.round(p.x / cell), cj = Math.round(p.y / cell), ck = Math.round(p.z / cell);
      const hsh = hash3(ci, cj, ck, 77);
      if (hsh > 0.55) continue;
      const jx = (hash3(ci, cj, ck, 5) - 0.5) * cell, jz = (hash3(ci, cj, ck, 9) - 0.5) * cell;
      p.addScaledVector(e, jx).addScaledVector(n, jz);
      const d = p.clone().normalize();
      if (d.angleTo(site) * R < 420) continue; // keep the launch complex clear
      sample(body, d, 2, s);
      if (s.water || s.h < 6 || s.h > 2600) continue;
      // forest density from terrain colour (greener = denser)
      const green = Math.pow(s.g, 0.4545) - Math.pow(s.r, 0.4545) * 0.75;
      const dens = Math.max(0, Math.min(1, green * 6 + 0.1));
      if (hsh > dens * 0.55) continue;
      const kind = s.h < 40 && hash3(ci, ck, cj, 3) < 0.6 ? 2 : s.h > 900 || hash3(ci, cj, ck, 11) < 0.35 ? 0 : 1;
      if (items[kind].length >= 1600) continue;
      const sc = 0.8 + hash3(ck, ci, cj, 13) * 1.1;
      items[kind].push({ d, r: R + heightFn(d) - 0.3, sc, rot: hsh * 50 });
    }
    this.items = items;
    this.center = up.clone();
  }
  place(camRelBody) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), p = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), dv = new THREE.Vector3();
    this.kinds.forEach((mesh, k) => {
      const list = this.items[k];
      list.forEach((it, i) => {
        p.set(it.d.x * it.r - camRelBody.x, it.d.y * it.r - camRelBody.y, it.d.z * it.r - camRelBody.z);
        dv.set(it.d.x, it.d.y, it.d.z);
        q.setFromUnitVectors(Y, dv).multiply(new THREE.Quaternion().setFromAxisAngle(Y, it.rot));
        sv.set(it.sc, it.sc, it.sc);
        m.compose(p, q, sv); mesh.setMatrixAt(i, m);
      });
      mesh.count = list.length;
      mesh.instanceMatrix.needsUpdate = true;
    });
  }
}
