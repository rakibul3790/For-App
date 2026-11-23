// Launch complex on Earth: pad, mount, service tower with arms, lightning masts, tanks, assembly building.
import * as THREE from 'three';

function concreteTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#9b9a95'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${Math.random() < 0.5 ? '60,60,55' : '200,200,195'},${Math.random() * 0.12})`; const s = 2 + Math.random() * 14; x.fillRect(Math.random() * 512, Math.random() * 512, s, s); }
  x.strokeStyle = 'rgba(50,50,50,0.35)'; x.lineWidth = 2;
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); }
  // soot around centre
  const g = x.createRadialGradient(256, 256, 10, 256, 256, 200); g.addColorStop(0, 'rgba(30,25,20,0.55)'); g.addColorStop(1, 'rgba(30,25,20,0)');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}

export class LaunchPad {
  constructor() {
    this.group = new THREE.Group();
    const g = this.group;
    const M = {
      concrete: new THREE.MeshStandardMaterial({ map: concreteTex(), roughness: 0.95 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x2b2a28, roughness: 0.95 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x8b8f93, roughness: 0.5, metalness: 0.7 }),
      red: new THREE.MeshStandardMaterial({ color: 0xa8382b, roughness: 0.6, metalness: 0.3 }),
      white: new THREE.MeshStandardMaterial({ color: 0xe9e9e4, roughness: 0.6 }),
      building: new THREE.MeshStandardMaterial({ color: 0xd8d8d2, roughness: 0.8 }),
      asphalt: new THREE.MeshStandardMaterial({ color: 0x35363a, roughness: 0.95 }),
      light: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d0, emissiveIntensity: 0 }),
    };
    this.M = M;
    const box = (w, h, d, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    // hardstand + trench
    const hard = box(150, 4, 150, M.concrete, 0, -2, 0);
    hard.material.map.repeat.set(1, 1);
    box(12, 0.3, 70, M.dark, 0, 0.05, -45);
    box(160, 0.2, 10, M.asphalt, 0, 0.02, 95);
    box(10, 0.2, 400, M.asphalt, 70, 0.02, 280);
    // launch mount: frame with hole, on four pillars
    const deckY = 9.5;
    box(18, 1.4, 5.5, M.steel, 0, deckY - 0.7, 5.25);
    box(18, 1.4, 5.5, M.steel, 0, deckY - 0.7, -5.25);
    box(3.3, 1.4, 5.0, M.steel, 7.35, deckY - 0.7, 0);
    box(3.3, 1.4, 5.0, M.steel, -7.35, deckY - 0.7, 0);
    for (const [x, z] of [[-7.5, -6.5], [7.5, -6.5], [-7.5, 6.5], [7.5, 6.5]]) box(2.4, deckY - 1.4, 2.4, M.concrete, x, (deckY - 1.4) / 2, z);
    // hold-down clamps
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; box(0.5, 1.2, 0.5, M.dark, Math.cos(a) * 2.6, deckY + 0.3, Math.sin(a) * 2.6); }
    // service tower (lattice) north of the rocket
    const beams = [];
    const tx = 0, tz = 15, W = 8, H = 90;
    const c = [[-W / 2, -W / 2], [W / 2, -W / 2], [W / 2, W / 2], [-W / 2, W / 2]];
    for (const [x, z] of c) beams.push([tx + x, 0, tz + z, tx + x, H, tz + z, 0.5]);
    for (let y = 0; y <= H; y += 5) for (let k = 0; k < 4; k++) {
      const a = c[k], b = c[(k + 1) % 4];
      beams.push([tx + a[0], y, tz + a[1], tx + b[0], y, tz + b[1], 0.3]);
      if (y < H) beams.push([tx + a[0], y, tz + a[1], tx + b[0], y + 5, tz + b[1], 0.18]);
    }
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.red, beams.length);
    const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3(), p = new THREE.Vector3();
    beams.forEach((bm, i) => {
      v.set(bm[3] - bm[0], bm[4] - bm[1], bm[5] - bm[2]);
      const L = v.length(); v.normalize();
      q.setFromUnitVectors(up, v);
      p.set((bm[0] + bm[3]) / 2, (bm[1] + bm[4]) / 2, (bm[2] + bm[5]) / 2);
      s.set(bm[6], L, bm[6]);
      mtx.compose(p, q, s); inst.setMatrixAt(i, mtx);
    });
    inst.castShadow = true; inst.receiveShadow = true;
    g.add(inst);
    // tower top & platforms
    box(W + 2, 1.5, W + 2, M.steel, tx, H + 0.75, tz);
    for (const y of [deckY + 20, deckY + 46, deckY + 62]) box(W + 1, 0.4, W + 1, M.steel, tx, y, tz);
    // crew access arm (pivots back before launch)
    this.crewArm = new THREE.Group();
    this.crewArm.position.set(tx - 2, deckY + 63.6, tz - W / 2);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 8.6), M.white); arm.position.set(0, 0, -4.3); arm.castShadow = true;
    this.crewArm.add(arm);
    const room = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.0, 2.6), M.white); room.position.set(0, 0, -9.0); this.crewArm.add(room);
    g.add(this.crewArm);
    // umbilical arms
    this.umbilicals = [];
    for (const y of [deckY + 30, deckY + 47]) {
      const a = new THREE.Group(); a.position.set(tx + 2, y, tz - W / 2);
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 9.2), M.steel); m.position.set(0, 0, -4.6); m.castShadow = true; a.add(m);
      g.add(a); this.umbilicals.push(a);
    }
    // lightning masts + wires
    const wires = [];
    for (const [x, z] of [[-45, -45], [45, -45], [-45, 45], [45, 45]]) {
      box(1.2, 120, 1.2, M.steel, x, 60, z);
      box(0.3, 8, 0.3, M.steel, x, 124, z);
      wires.push(x, 124, z, 0, 0, 0);
    }
    wires.length = 0;
    const tops = [[-45, -45], [45, -45], [45, 45], [-45, 45]];
    for (let i = 0; i < 4; i++) { const a = tops[i], b = tops[(i + 1) % 4]; for (let k = 0; k < 12; k++) { const t0 = k / 12, t1 = (k + 1) / 12; const sag = (t) => 124 - Math.sin(t * Math.PI) * 14; wires.push(a[0] + (b[0] - a[0]) * t0, sag(t0), a[1] + (b[1] - a[1]) * t0, a[0] + (b[0] - a[0]) * t1, sag(t1), a[1] + (b[1] - a[1]) * t1); } }
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3));
    g.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x333333 })));
    // water tower
    const wt = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 14, 32), M.white); wt.position.set(75, 52, -40); wt.castShadow = true; g.add(wt);
    for (const [x, z] of [[-4, -4], [4, -4], [4, 4], [-4, 4]]) box(0.8, 45, 0.8, M.steel, 75 + x, 22.5, -40 + z);
    // propellant spheres
    for (const [x, z] of [[-60, 30], [-60, 60]]) {
      const sph = new THREE.Mesh(new THREE.SphereGeometry(9, 32, 20), M.white); sph.position.set(x, 12, z); sph.castShadow = true; sph.receiveShadow = true; g.add(sph);
      box(1, 6, 1, M.steel, x - 5, 3, z); box(1, 6, 1, M.steel, x + 5, 3, z); box(1, 6, 1, M.steel, x, 3, z - 5); box(1, 6, 1, M.steel, x, 3, z + 5);
    }
    // pipes
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 60, 12), M.steel); pipe.rotation.z = Math.PI / 2; pipe.position.set(-30, 1, 45); g.add(pipe);
    // flood light masts
    this.lights = [];
    for (const [x, z] of [[-70, -70], [70, -70], [-70, 70], [70, 70]]) {
      box(0.8, 40, 0.8, M.steel, x, 20, z);
      const l = box(4, 2, 1, M.light, x * 0.95, 40, z * 0.95);
      l.lookAt(0, 30, 0); this.lights.push(l);
    }
    // assembly building in the distance
    const vab = box(160, 150, 200, M.building, 900, 75, -700);
    vab.castShadow = false;
    box(2, 130, 40, M.dark, 820, 65, -700);
    box(60, 25, 120, M.building, 990, 12.5, -560);
    this.armRetract = 0; this.umbRetract = 0;
  }

  // t: seconds to launch (negative counting down), launched flag
  update(countdown, launched, night) {
    const armTarget = countdown !== null && countdown < 25 || launched ? 1 : 0;
    this.armRetract += (armTarget - this.armRetract) * 0.02;
    this.crewArm.rotation.y = -this.armRetract * 1.4;
    const umbTarget = launched ? 1 : 0;
    this.umbRetract += (umbTarget - this.umbRetract) * 0.08;
    for (const a of this.umbilicals) a.rotation.y = this.umbRetract * 1.2;
    for (const l of this.lights) l.material.emissiveIntensity = night ? 4 : 0;
  }
}
