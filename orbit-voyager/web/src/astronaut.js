// Astronaut model (EVA), flag and scattered surface rocks.
import * as THREE from 'three';
import { hash3 } from './noise.js';

export class Astronaut {
  constructor() {
    this.root = new THREE.Group();
    const suit = new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.75 });
    const grey = new THREE.MeshStandardMaterial({ color: 0x8d9196, roughness: 0.6, metalness: 0.3 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.6 });
    const visor = new THREE.MeshStandardMaterial({ color: 0xffc66b, roughness: 0.05, metalness: 1.0 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x2a4f9a, roughness: 0.6 });
    const red = new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.6 });
    const add = (parent, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
    const body = new THREE.Group(); this.root.add(body); this.body = body;
    // torso
    add(body, new THREE.CapsuleGeometry(0.27, 0.42, 6, 16), suit, 0, 1.22, 0);
    add(body, new THREE.BoxGeometry(0.46, 0.2, 0.08), grey, 0, 1.3, 0.26); // chest control unit
    for (let i = 0; i < 3; i++) add(body, new THREE.BoxGeometry(0.06, 0.04, 0.02), [red, blue, dark][i], -0.12 + i * 0.12, 1.32, 0.31);
    add(body, new THREE.BoxGeometry(0.56, 0.7, 0.3), suit, 0, 1.28, -0.3); // life support pack
    add(body, new THREE.BoxGeometry(0.5, 0.12, 0.28), grey, 0, 1.68, -0.3);
    // shoulder flag patch (Bangladesh)
    const patch = new THREE.Group(); patch.position.set(-0.29, 1.42, 0.02); patch.rotation.y = -Math.PI / 2; body.add(patch);
    add(patch, new THREE.PlaneGeometry(0.14, 0.085), new THREE.MeshStandardMaterial({ color: 0x006a4e, side: THREE.DoubleSide }), 0, 0, 0.001);
    add(patch, new THREE.CircleGeometry(0.026, 16), new THREE.MeshStandardMaterial({ color: 0xf42a41, side: THREE.DoubleSide }), -0.008, 0, 0.002);
    // helmet
    const head = new THREE.Group(); head.position.set(0, 1.72, 0.02); body.add(head);
    add(head, new THREE.SphereGeometry(0.2, 24, 18), suit, 0, 0.08, 0);
    const v = add(head, new THREE.SphereGeometry(0.175, 24, 16, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.22, Math.PI * 0.5), visor, 0, 0.09, 0.04);
    v.rotation.y = 0;
    add(head, new THREE.TorusGeometry(0.17, 0.03, 8, 24), grey, 0, -0.08, 0).rotation.x = Math.PI / 2;
    // limbs
    const limb = (len, r) => new THREE.CapsuleGeometry(r, len, 4, 12);
    this.arms = []; this.legs = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(s * 0.36, 1.5, 0); body.add(sh);
      const up = add(sh, limb(0.26, 0.085), suit, 0, -0.2, 0);
      const el = new THREE.Group(); el.position.set(0, -0.4, 0); sh.add(el);
      add(el, limb(0.24, 0.075), suit, 0, -0.17, 0);
      add(el, new THREE.SphereGeometry(0.075, 12, 10), grey, 0, -0.38, 0); // glove
      up.visible = true;
      this.arms.push({ sh, el });
      const hip = new THREE.Group(); hip.position.set(s * 0.14, 0.92, 0); body.add(hip);
      add(hip, limb(0.3, 0.11), suit, 0, -0.22, 0);
      const kn = new THREE.Group(); kn.position.set(0, -0.45, 0); hip.add(kn);
      add(kn, limb(0.28, 0.095), suit, 0, -0.2, 0);
      add(kn, new THREE.BoxGeometry(0.17, 0.12, 0.3), dark, 0, -0.43, 0.05); // boot
      this.legs.push({ hip, kn });
    }
    // --- extra suit detail
    const ring = (parent, r, y) => { const t = add(parent, new THREE.TorusGeometry(r, 0.022, 6, 20), grey, 0, y, 0); t.rotation.x = Math.PI / 2; return t; };
    ring(body, 0.29, 0.98); // waist bearing
    add(body, new THREE.CylinderGeometry(0.3, 0.29, 0.1, 20), grey, 0, 0.98, 0);
    for (const a of this.arms) { ring(a.el, 0.085, 0.02); ring(a.el, 0.07, -0.32); ring(a.sh, 0.095, -0.02); }
    for (const l of this.legs) { ring(l.kn, 0.105, 0.02); }
    // gloves with thumbs
    for (const a of this.arms) { add(a.el, new THREE.CapsuleGeometry(0.025, 0.06, 3, 6), grey, 0.06, -0.38, 0.03).rotation.z = -0.6; }
    // backpack tubes + antenna
    for (const s of [-1, 1]) { const tb = add(body, new THREE.TorusGeometry(0.16, 0.02, 6, 12, Math.PI), grey, s * 0.22, 1.2, -0.12); tb.rotation.y = Math.PI / 2; }
    add(body, new THREE.CylinderGeometry(0.008, 0.008, 0.45, 4), grey, 0.2, 1.85, -0.38);
    // helmet lights + camera
    for (const s of [-1, 1]) {
      add(head, new THREE.BoxGeometry(0.06, 0.05, 0.08), grey, s * 0.19, 0.18, 0.05);
      add(head, new THREE.CircleGeometry(0.018, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 3 }), s * 0.19, 0.18, 0.091);
    }
    // mission patch (chest left)
    const pc = document.createElement('canvas'); pc.width = pc.height = 128;
    const px = pc.getContext('2d'); px.fillStyle = '#16243f'; px.beginPath(); px.arc(64, 64, 62, 0, 7); px.fill(); px.strokeStyle = '#f0b429'; px.lineWidth = 8; px.beginPath(); px.ellipse(64, 64, 48, 18, -0.5, 0, 7); px.stroke(); px.fillStyle = '#fff'; px.beginPath(); px.arc(64, 64, 14, 0, 7); px.fill();
    const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace;
    add(body, new THREE.CircleGeometry(0.055, 20), new THREE.MeshStandardMaterial({ map: ptex }), 0.15, 1.45, 0.275);
    // thicker boot soles
    for (const l of this.legs) add(l.kn, new THREE.BoxGeometry(0.19, 0.05, 0.33), dark, 0, -0.5, 0.05);
    this.phase = 0;
  }
  animate(dt, speed, airborne, lowG) {
    const rate = lowG ? 4 : 7;
    this.phase += dt * speed * rate * 0.5;
    const a = Math.sin(this.phase) * Math.min(1, speed / 2) * (lowG ? 0.45 : 0.75);
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1;
      this.legs[i].hip.rotation.x = airborne ? -0.35 : a * s;
      this.legs[i].kn.rotation.x = airborne ? 0.6 : Math.max(0, -a * s) * 0.9 + 0.05;
      this.arms[i].sh.rotation.x = airborne ? -0.5 : -a * s * 0.8;
      this.arms[i].sh.rotation.z = s * 0.18;
      this.arms[i].el.rotation.x = -0.35;
    }
    this.body.position.y = lowG ? Math.abs(Math.sin(this.phase)) * 0.06 * Math.min(1, speed) : 0;
  }
}

export function makeFlag(kind = 'bd') {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.8, roughness: 0.3 }));
  pole.position.y = 1.1; pole.castShadow = true; g.add(pole);
  const c = document.createElement('canvas'); c.width = 300; c.height = 180;
  const x = c.getContext('2d');
  if (kind === 'bd') { x.fillStyle = '#006a4e'; x.fillRect(0, 0, 300, 180); x.fillStyle = '#f42a41'; x.beginPath(); x.arc(135, 90, 60, 0, Math.PI * 2); x.fill(); }
  else { x.fillStyle = '#16243f'; x.fillRect(0, 0, 300, 180); x.strokeStyle = '#f0b429'; x.lineWidth = 10; x.beginPath(); x.ellipse(150, 90, 90, 34, -0.4, 0, Math.PI * 2); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(150, 90, 22, 0, Math.PI * 2); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(1.0, 0.6, 10, 4);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const px = pos.getX(i); pos.setZ(i, Math.sin(px * 5) * 0.03); }
  const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 }));
  cloth.position.set(0.52, 1.85, 0); cloth.castShadow = true; g.add(cloth);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.05, 6), pole.material); bar.rotation.z = Math.PI / 2; bar.position.set(0.52, 2.15, 0); g.add(bar);
  return g;
}

// rocks scattered around a point on the surface; cell based, deterministic
export class RockField {
  constructor() {
    this.group = new THREE.Group();
    const geo = new THREE.IcosahedronGeometry(1, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 0.75 + 0.5 * Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); }
    geo.computeVertexNormals();
    this.mat = new THREE.MeshStandardMaterial({ color: 0x777777, roughness: 0.95, flatShading: true });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, 260);
    this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    this.mesh.count = 0;
    this.group.add(this.mesh);
    this.rocks = [];
  }
  // body, centreDir (unit), heightFn(dir)->h ; colour per body
  rebuild(body, center, heightFn, color) {
    this.mat.color.setRGB(color[0], color[1], color[2]);
    const R = body.R;
    const rocks = [];
    // local tangent basis
    const up = new THREE.Vector3(center.x, center.y, center.z).normalize();
    const e = new THREE.Vector3(0, 1, 0).cross(up); if (e.lengthSq() < 1e-6) e.set(1, 0, 0); e.normalize();
    const n = up.clone().cross(e);
    const cell = 9;
    const ci = Math.round(center.x * R / cell), cj = Math.round(center.y * R / cell), ck = Math.round(center.z * R / cell);
    for (let a = -14; a <= 14; a++) for (let b = -14; b <= 14; b++) {
      // grid in tangent plane anchored to world cells
      const off = e.clone().multiplyScalar(a * cell).add(n.clone().multiplyScalar(b * cell));
      const wx = center.x * R + off.x, wy = center.y * R + off.y, wz = center.z * R + off.z;
      const h0 = hash3(Math.round(wx / cell), Math.round(wy / cell), Math.round(wz / cell), body.R | 0);
      if (h0 > 0.32 || rocks.length >= 260) continue;
      const jx = (hash3(Math.round(wx / cell), 1, Math.round(wz / cell), 7) - 0.5) * cell;
      const jz = (hash3(Math.round(wy / cell), 2, Math.round(wx / cell), 9) - 0.5) * cell;
      const pp = new THREE.Vector3(wx, wy, wz).add(e.clone().multiplyScalar(jx)).add(n.clone().multiplyScalar(jz));
      const d = pp.clone().normalize();
      const h = heightFn(d);
      const size = 0.12 + Math.pow(hash3(a + ci, b + ck, cj, 3), 3) * 1.1;
      rocks.push({ dir: d, r: R + h - size * 0.25, size, rot: h0 * 40 });
    }
    this.rocks = rocks;
    this.mesh.count = rocks.length;
  }
  place(bodyRelCam) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    this.rocks.forEach((r, i) => {
      p.set(r.dir.x * r.r - bodyRelCam.x, r.dir.y * r.r - bodyRelCam.y, r.dir.z * r.r - bodyRelCam.z);
      q.setFromUnitVectors(up, new THREE.Vector3(r.dir.x, r.dir.y, r.dir.z));
      q.multiply(new THREE.Quaternion().setFromAxisAngle(up, r.rot));
      s.set(r.size, r.size, r.size);
      m.compose(p, q, s); this.mesh.setMatrixAt(i, m);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.computeBoundingSphere();
  }
}
