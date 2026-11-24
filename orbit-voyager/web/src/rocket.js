// Procedural, detailed multi-stage rocket model + exhaust plumes + parachutes.
import * as THREE from 'three';
import { NOISE_GLSL } from './shaders.js';

// stack coordinates (metres from core engine exit)
export const BOTTOM_Y = { core: 0, upper: 39.5, lander: 56, capsule: 61.6 };

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function tankTexture({ text = '', soot = 0, band = null, rollMarks = false, flagSide = false }) {
  return canvasTex(1024, 2048, (x, w, h) => {
    x.fillStyle = '#f4f4f1'; x.fillRect(0, 0, w, h);
    // subtle panel shading
    for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(0,0,0,${0.012 + (i % 3) * 0.006})`; x.fillRect(i * w / 16, 0, w / 16, h); }
    // weld lines
    x.strokeStyle = 'rgba(80,80,80,0.28)'; x.lineWidth = 3;
    for (let i = 1; i < 10; i++) { x.beginPath(); x.moveTo(0, i * h / 10); x.lineTo(w, i * h / 10); x.stroke(); }
    x.strokeStyle = 'rgba(80,80,80,0.12)'; x.lineWidth = 2;
    for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(i * w / 8, 0); x.lineTo(i * w / 8, h); x.stroke(); }
    // rivets
    x.fillStyle = 'rgba(90,90,90,0.25)';
    for (let r = 1; r < 10; r++) for (let i = 0; i < 64; i++) x.fillRect(i * w / 64, r * h / 10 - 8, 3, 3);
    if (band) { x.fillStyle = band.color; x.fillRect(0, band.y0 * h, w, (band.y1 - band.y0) * h); }
    if (rollMarks) { x.fillStyle = '#151515'; for (let i = 0; i < 4; i++) x.fillRect(i * w / 4, 0.06 * h, w / 8, 0.05 * h); }
    if (text) {
      x.save(); x.translate(w * 0.25, h * 0.55); x.rotate(-Math.PI / 2);
      x.fillStyle = '#16243f'; x.font = `900 ${Math.round(w * 0.085)}px Arial, sans-serif`;
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(text, 0, 0);
      x.restore();
      // mission emblem (generic)
      x.save(); x.translate(w * 0.75, h * 0.3);
      x.fillStyle = '#16243f'; x.beginPath(); x.arc(0, 0, w * 0.06, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#f0b429'; x.lineWidth = 8; x.beginPath(); x.ellipse(0, 0, w * 0.075, w * 0.03, -0.5, 0, Math.PI * 2); x.stroke();
      x.fillStyle = '#ffffff'; x.beginPath(); x.arc(w * 0.02, -w * 0.015, w * 0.012, 0, Math.PI * 2); x.fill();
      x.restore();
    }
    if (flagSide) {
      // Bangladesh flag decal
      const fx = w * 0.7, fy = h * 0.5, fw = w * 0.12, fh = fw * 0.6;
      x.fillStyle = '#006a4e'; x.fillRect(fx, fy, fw, fh);
      x.fillStyle = '#f42a41'; x.beginPath(); x.arc(fx + fw * 0.45, fy + fh / 2, fh * 0.33, 0, Math.PI * 2); x.fill();
    }
    if (soot > 0) {
      const g = x.createLinearGradient(0, h, 0, h * (1 - 0.35 * soot));
      g.addColorStop(0, `rgba(40,30,20,${0.6 * soot})`); g.addColorStop(1, 'rgba(40,30,20,0)');
      x.fillStyle = g; x.fillRect(0, h * (1 - 0.35 * soot), w, h * 0.35 * soot);
    }
  });
}

function foilTextures() {
  const S = 512;
  const col = canvasTex(S, S, (x) => {
    const img = x.createImageData(S, S);
    for (let i = 0; i < S * S; i++) {
      const v = 0.75 + 0.25 * Math.random();
      img.data[i * 4] = 230 * v; img.data[i * 4 + 1] = 175 * v; img.data[i * 4 + 2] = 70 * v; img.data[i * 4 + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    // crinkle streaks
    for (let i = 0; i < 400; i++) { x.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,230,160' : '120,80,20'},0.25)`; x.lineWidth = 1 + Math.random() * 3; x.beginPath(); const a = Math.random() * S, b = Math.random() * S; x.moveTo(a, b); x.lineTo(a + (Math.random() - 0.5) * 80, b + (Math.random() - 0.5) * 80); x.stroke(); }
  });
  const nrm = canvasTex(S, S, (x) => {
    const img = x.createImageData(S, S);
    for (let i = 0; i < S * S; i++) { img.data[i * 4] = 128 + (Math.random() - 0.5) * 90; img.data[i * 4 + 1] = 128 + (Math.random() - 0.5) * 90; img.data[i * 4 + 2] = 255; img.data[i * 4 + 3] = 255; }
    x.putImageData(img, 0, 0);
  }, false);
  col.wrapS = col.wrapT = nrm.wrapS = nrm.wrapT = THREE.RepeatWrapping;
  col.repeat.set(3, 2); nrm.repeat.set(3, 2);
  return { col, nrm };
}

function capsuleTexture() {
  return canvasTex(1024, 512, (x, w, h) => {
    x.fillStyle = '#c9ccd0'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(40,40,45,0.35)'; x.lineWidth = 2;
    for (let i = 0; i < 24; i++) { x.beginPath(); x.moveTo(i * w / 24, 0); x.lineTo(i * w / 24, h); x.stroke(); }
    for (let j = 1; j < 6; j++) { x.beginPath(); x.moveTo(0, j * h / 6); x.lineTo(w, j * h / 6); x.stroke(); }
    // windows
    x.fillStyle = '#0d1420';
    for (const u of [0.1, 0.35, 0.6, 0.85]) { x.beginPath(); x.roundRect(u * w - 30, h * 0.32, 60, 70, 12); x.fill(); x.strokeStyle = '#5a5f66'; x.lineWidth = 6; x.stroke(); }
    // hatch
    x.strokeStyle = '#3d4248'; x.lineWidth = 5; x.strokeRect(w * 0.45, h * 0.55, w * 0.1, h * 0.3);
    x.fillStyle = '#16243f'; x.font = '700 40px Arial'; x.fillText('OV-1', w * 0.2, h * 0.85);
  });
}

function chuteTexture() {
  return canvasTex(512, 256, (x, w, h) => {
    for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#f5f5f0' : '#ff6a13'; x.fillRect(i * w / 16, 0, w / 16, h); }
    x.fillStyle = 'rgba(0,0,0,0.15)'; x.fillRect(0, h * 0.9, w, h * 0.1);
  });
}

function bellGeo(rThroat, rExit, len, seg = 32) {
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const r = rThroat + (rExit - rThroat) * Math.pow(t, 0.62);
    pts.push(new THREE.Vector2(r, -t * len));
  }
  const g = new THREE.LatheGeometry(pts, seg);
  return g;
}
function lathe(points, seg = 48) { return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), seg); }

export class RocketModel {
  constructor() {
    this.root = new THREE.Group(); // positioned at vehicle bottom point; oriented by vehicle q
    this.stack = new THREE.Group(); // stack coordinates
    this.root.add(this.stack);
    this.parts = {};
    this.plumes = [];
    this.time = 0;
    this.buildMaterials();
    this.build();
  }

  buildMaterials() {
    const foil = foilTextures();
    this.M = {
      coreWhite: new THREE.MeshStandardMaterial({ map: tankTexture({ text: 'ORBIT VOYAGER', soot: 0.8, rollMarks: true, flagSide: true }), roughness: 0.42, metalness: 0.05 }),
      upperWhite: new THREE.MeshStandardMaterial({ map: tankTexture({ text: 'OV', band: { color: '#16243f', y0: 0.0, y1: 0.07 } }), roughness: 0.42, metalness: 0.05 }),
      boosterWhite: new THREE.MeshStandardMaterial({ map: tankTexture({ soot: 0.9, band: { color: '#1a1a1a', y0: 0.0, y1: 0.05 }, rollMarks: true }), roughness: 0.45, metalness: 0.05 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.45, metalness: 0.05 }),
      black: new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.55, metalness: 0.2 }),
      carbon: new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.35, metalness: 0.4 }),
      nozzle: new THREE.MeshStandardMaterial({ color: 0x6d655c, roughness: 0.32, metalness: 0.92, side: THREE.DoubleSide }),
      nozzleVac: new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: 0.3, metalness: 0.9, side: THREE.DoubleSide }),
      steel: new THREE.MeshStandardMaterial({ color: 0xb8bcc0, roughness: 0.3, metalness: 0.9 }),
      silver: new THREE.MeshStandardMaterial({ color: 0xd6d9dc, roughness: 0.22, metalness: 0.95 }),
      foil: new THREE.MeshStandardMaterial({ map: foil.col, normalMap: foil.nrm, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.32, metalness: 0.85 }),
      capsule: new THREE.MeshStandardMaterial({ map: capsuleTexture(), roughness: 0.3, metalness: 0.75 }),
      shield: new THREE.MeshStandardMaterial({ color: 0x5a4330, roughness: 0.92, metalness: 0.0 }),
      chute: new THREE.MeshStandardMaterial({ map: chuteTexture(), roughness: 0.85, side: THREE.DoubleSide }),
      grid: new THREE.MeshStandardMaterial({ color: 0x9a9a98, roughness: 0.4, metalness: 0.8 }),
    };
  }

  add(group, geo, mat, y = 0, x = 0, z = 0) {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; group.add(m); return m;
  }

  build() {
    const M = this.M;
    // ---------- core stage
    const core = new THREE.Group(); core.name = 'core';
    const R = 2.3;
    this.add(core, new THREE.CylinderGeometry(R, R, 35.8, 64, 1, false), M.coreWhite, 3.2 + 35.8 / 2);
    this.add(core, new THREE.CylinderGeometry(R * 1.005, R * 1.005, 5.5, 64, 1, true), M.black, 39 + 2.75); // interstage
    this.add(core, new THREE.CylinderGeometry(R * 1.01, R * 1.03, 1.8, 64), M.black, 1.6 + 0.9); // engine skirt
    this.add(core, new THREE.CylinderGeometry(R * 0.98, R * 0.98, 0.15, 48), M.steel, 1.62); // heat shield plate
    // raceway
    this.add(core, new THREE.CylinderGeometry(0.18, 0.18, 34, 12), M.white, 3.3 + 17, R + 0.05, 0);
    // engines (octaweb)
    const coreNoz = [];
    const addEngine = (g, x, z, yTop, rT, rE, len, list, mat = M.nozzle) => {
      const b = this.add(g, bellGeo(rT, rE, len), mat, yTop, x, z);
      this.add(g, new THREE.CylinderGeometry(rT * 1.25, rT * 1.4, 0.5, 16), M.steel, yTop + 0.25, x, z);
      list.push({ x, z, y: yTop - len, r: rE });
      return b;
    };
    addEngine(core, 0, 0, 1.75, 0.22, 0.5, 1.7, coreNoz);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; addEngine(core, Math.cos(a) * 1.5, Math.sin(a) * 1.5, 1.75, 0.22, 0.5, 1.7, coreNoz); }
    // folded landing legs
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + Math.PI / 4;
      const leg = this.add(core, new THREE.BoxGeometry(0.7, 9.5, 0.28), M.carbon, 2.5 + 4.75, Math.cos(a) * (R + 0.15), Math.sin(a) * (R + 0.15));
      leg.rotation.y = -a + Math.PI / 2;
    }
    // grid fins (stowed)
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2;
      const fin = new THREE.Group();
      const frame = this.add(fin, new THREE.BoxGeometry(1.4, 1.6, 0.12), M.grid, 0);
      for (let k = -2; k <= 2; k++) { this.add(fin, new THREE.BoxGeometry(1.35, 0.04, 0.16), M.black, k * 0.3); this.add(fin, new THREE.BoxGeometry(0.04, 1.55, 0.16), M.black, 0, k * 0.27); }
      frame.visible = true;
      fin.position.set(Math.cos(a) * (R + 0.12), 42.6, Math.sin(a) * (R + 0.12));
      fin.rotation.y = -a + Math.PI / 2;
      core.add(fin);
    }
    // LOX frost (pre-launch ice on the cold tank walls)
    const frostTex = canvasTex(256, 512, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { const a = Math.random() * 0.5; x.fillStyle = `rgba(255,255,255,${a})`; const px = Math.random() * w, py = Math.random() * h; x.fillRect(px, py, 2 + Math.random() * 3, 6 + Math.random() * 40); }
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(0.5, 'rgba(240,248,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,.15)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
    });
    frostTex.wrapS = THREE.RepeatWrapping; frostTex.repeat.set(4, 1);
    this.frostMat = new THREE.MeshStandardMaterial({ map: frostTex, transparent: true, opacity: 0.9, roughness: 0.9, depthWrite: false });
    this.add(core, new THREE.CylinderGeometry(R * 1.006, R * 1.006, 15, 64, 1, true), this.frostMat, 23.5 + 7.5);
    this.add(core, new THREE.CylinderGeometry(R * 1.006, R * 1.006, 9, 64, 1, true), this.frostMat, 6 + 4.5);
    this.frost = 1;
    this.stack.add(core); this.parts.core = core;

    // ---------- side boosters
    const boosters = new THREE.Group(); boosters.name = 'boosters';
    const bNoz = [];
    this.boosterGroups = [];
    for (const side of [-1, 1]) {
      const bg = new THREE.Group();
      const rb = 1.5, bx = side * (R + rb + 0.25);
      this.add(bg, new THREE.CylinderGeometry(rb, rb, 29.5, 48), M.boosterWhite, 2.5 + 14.75, bx);
      this.add(bg, lathe([[0.001, 4.5], [0.35, 4.3], [0.8, 3.6], [1.2, 2.4], [1.45, 1.0], [rb, 0]]), M.white, 32, bx);
      this.add(bg, new THREE.CylinderGeometry(rb * 1.02, rb * 1.05, 1.2, 48), M.black, 1.9, bx);
      for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.5; addEngine(bg, bx + Math.cos(a) * 0.75, Math.sin(a) * 0.75, 1.5, 0.18, 0.42, 1.4, bNoz); }
      // attach struts
      for (const y of [6, 30]) { const s = this.add(bg, new THREE.CylinderGeometry(0.12, 0.12, 0.6, 8), M.steel, y, side * (R + 0.15)); s.rotation.z = Math.PI / 2; }
      boosters.add(bg); this.boosterGroups.push(bg);
    }
    this.stack.add(boosters); this.parts.boosters = boosters;

    // ---------- upper stage
    const upper = new THREE.Group(); upper.name = 'upper';
    const uNoz = [];
    addEngine(upper, 0, 0, 44.0, 0.35, 1.3, 4.3, uNoz, M.nozzleVac);
    this.add(upper, new THREE.CylinderGeometry(R, R, 11.5, 64), M.upperWhite, 44.5 + 5.75);
    this.add(upper, new THREE.CylinderGeometry(R * 0.9, R, 0.6, 64), M.black, 44.4);
    // engine plumbing
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; this.add(upper, new THREE.CylinderGeometry(0.08, 0.08, 1.2, 8), M.steel, 44.0, Math.cos(a) * 0.6, Math.sin(a) * 0.6); }
    this.stack.add(upper); this.parts.upper = upper;

    // ---------- adapter petals ("fairing")
    const fairing = new THREE.Group(); fairing.name = 'fairing';
    this.petals = [];
    for (let i = 0; i < 4; i++) {
      const pg = new THREE.Group();
      pg.position.y = 56;
      const m = this.add(pg, new THREE.CylinderGeometry(2.07, 2.3, 5.6, 24, 1, true, i * Math.PI / 2 + 0.01, Math.PI / 2 - 0.02), M.white, 2.8);
      m.material = M.white;
      const edge = this.add(pg, new THREE.BoxGeometry(0.06, 5.6, 0.1), M.black, 2.8, Math.cos(-i * Math.PI / 2) * 2.19, Math.sin(-i * Math.PI / 2) * 2.19);
      edge.visible = true;
      pg.userData.angle = i * Math.PI / 2 + Math.PI / 4;
      fairing.add(pg); this.petals.push(pg);
    }
    // close the inner side: double side render
    this.stack.add(fairing); this.parts.fairing = fairing;
    M.white.side = THREE.DoubleSide;

    // ---------- lander
    const lander = new THREE.Group(); lander.name = 'lander';
    const lNoz = [];
    addEngine(lander, 0, 0, 57.3, 0.25, 0.68, 1.2, lNoz, M.nozzleVac);
    const body = this.add(lander, new THREE.CylinderGeometry(1.75, 1.75, 3.3, 8), M.foil, 57.1 + 1.65);
    body.rotation.y = Math.PI / 8;
    this.add(lander, new THREE.CylinderGeometry(1.6, 1.75, 0.3, 8), M.silver, 60.55);
    this.add(lander, new THREE.CylinderGeometry(1.0, 1.1, 0.9, 32), M.silver, 61.15);
    // spherical tanks peeking
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; this.add(lander, new THREE.SphereGeometry(0.55, 20, 14), M.silver, 58.8, Math.cos(a) * 1.45, Math.sin(a) * 1.45); }
    // RCS quads
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2;
      const q = new THREE.Group(); q.position.set(Math.cos(a) * 1.85, 60.0, Math.sin(a) * 1.85);
      this.add(q, new THREE.BoxGeometry(0.3, 0.3, 0.3), M.steel, 0);
      for (const [dx, dy] of [[0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25]]) { const n = this.add(q, new THREE.ConeGeometry(0.07, 0.2, 8), M.black, dy, dx, 0); n.rotation.z = dx > 0 ? -Math.PI / 2 : dx < 0 ? Math.PI / 2 : dy < 0 ? Math.PI : 0; }
      q.rotation.y = -a;
      lander.add(q);
    }
    // antenna
    const mast = this.add(lander, new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), M.steel, 61.0, 1.2, 0.6);
    const dish = this.add(lander, new THREE.SphereGeometry(0.35, 16, 8, 0, Math.PI * 2, 0, 0.9), M.silver, 61.55, 1.2, 0.6);
    dish.rotation.x = Math.PI * 0.85;
    // legs
    this.legs = [];
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + Math.PI / 4;
      const pivot = new THREE.Group();
      pivot.position.set(Math.cos(a) * 1.7, 59.6, Math.sin(a) * 1.7);
      pivot.rotation.y = -a;
      const leg = new THREE.Group(); pivot.add(leg);
      // leg points along local +x (outward) and down
      const L = Math.hypot(1.6, 3.6);
      const strut = this.add(leg, new THREE.CylinderGeometry(0.09, 0.11, L, 10), M.steel, 0);
      strut.position.set(0.8, -1.8, 0); strut.rotation.z = Math.atan2(1.6, 3.6);
      const pad = this.add(leg, new THREE.CylinderGeometry(0.42, 0.48, 0.14, 20), M.silver, -3.55, 1.6, 0);
      pad.visible = true;
      const sec = this.add(leg, new THREE.CylinderGeometry(0.05, 0.05, 2.0, 8), M.steel, -2.2, 0.75, 0);
      sec.rotation.z = Math.PI / 2 - 0.35;
      pivot.userData.leg = leg;
      lander.add(pivot); this.legs.push(leg);
    }
    this.legDeploy = 0;
    this.setLegs(0);
    this.stack.add(lander); this.parts.lander = lander;

    // ---------- capsule
    const capsule = new THREE.Group(); capsule.name = 'capsule';
    const sh = this.add(capsule, new THREE.SphereGeometry(5.0, 48, 8, 0, Math.PI * 2, Math.PI - 0.41, 0.41), M.shield, 66.45);
    sh.scale.set(1, 0.18, 1); sh.position.y = 61.6 + 5.0 * 0.18 * Math.cos(0.41) * 0 + 0.85;
    this.add(capsule, new THREE.CylinderGeometry(2.0, 2.0, 0.25, 48), M.shield, 61.72);
    this.add(capsule, new THREE.CylinderGeometry(0.72, 2.0, 3.0, 48), M.capsule, 61.85 + 1.5);
    this.add(capsule, new THREE.CylinderGeometry(0.6, 0.72, 0.9, 32), M.silver, 64.85 + 0.45);
    this.add(capsule, new THREE.ConeGeometry(0.22, 0.4, 16), M.steel, 65.95);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.3; const b = this.add(capsule, new THREE.BoxGeometry(0.28, 0.4, 0.15), M.black, 63.9, Math.cos(a) * 1.2, Math.sin(a) * 1.2); b.rotation.y = -a; }
    this.stack.add(capsule); this.parts.capsule = capsule;

    // ---------- launch escape system
    const les = new THREE.Group(); les.name = 'les';
    this.add(les, new THREE.CylinderGeometry(0.8, 2.07, 3.15, 48, 1, true), M.white, 61.85 + 1.575);
    this.add(les, new THREE.CylinderGeometry(0.66, 0.8, 0.95, 32), M.white, 65.0 + 0.475);
    // truss
    const trussMat = M.steel;
    const tb = 65.95, tt = 69.9;
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + Math.PI / 4;
      const x0 = Math.cos(a) * 0.62, z0 = Math.sin(a) * 0.62, x1 = Math.cos(a) * 0.26, z1 = Math.sin(a) * 0.26;
      const len = Math.hypot(x1 - x0, tt - tb, z1 - z0);
      const m = this.add(les, new THREE.CylinderGeometry(0.045, 0.045, len, 6), trussMat, (tb + tt) / 2, (x0 + x1) / 2, (z0 + z1) / 2);
      m.lookAt(new THREE.Vector3(x1, tt, z1).add(new THREE.Vector3(0, 0, 0)));
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x1 - x0, tt - tb, z1 - z0).normalize());
    }
    for (let k = 1; k < 4; k++) { const y = tb + (tt - tb) * k / 4; const rr = 0.62 + (0.26 - 0.62) * k / 4; const ring = this.add(les, new THREE.TorusGeometry(rr, 0.03, 6, 4), trussMat, y); ring.rotation.x = Math.PI / 2; ring.rotation.z = Math.PI / 4; }
    this.add(les, new THREE.CylinderGeometry(0.33, 0.33, 3.5, 24), M.white, tt + 1.75);
    this.add(les, new THREE.ConeGeometry(0.33, 1.4, 24), M.black, tt + 3.5 + 0.7);
    this.add(les, new THREE.CylinderGeometry(0.36, 0.33, 0.4, 24), M.black, tt + 0.2);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; const n = this.add(les, bellGeo(0.06, 0.13, 0.35, 12), M.nozzle, tt + 0.15, Math.cos(a) * 0.3, Math.sin(a) * 0.3); n.rotation.z = Math.cos(a) * 0.5; n.rotation.x = -Math.sin(a) * 0.5; }
    this.stack.add(les); this.parts.les = les;

    // ---------- parachutes
    this.chutes = this.buildChutes();
    this.chutes.visible = false;
    this.root.add(this.chutes);

    // ---------- plumes
    this.plumeGroups = {
      core: this.makePlumes(coreNoz, 'kero', 1.0),
      boosters: this.makePlumes(bNoz, 'kero', 0.85),
      upper: this.makePlumes(uNoz, 'vac', 1.0),
      lander: this.makePlumes(lNoz, 'vac', 0.6),
    };
    core.add(this.plumeGroups.core);
    boosters.add(this.plumeGroups.boosters);
    upper.add(this.plumeGroups.upper);
    lander.add(this.plumeGroups.lander);
    this.nozzles = { core: coreNoz, boosters: bNoz, upper: uNoz, lander: lNoz };

    // re-entry plasma sheath
    const prof = [];
    for (let i = 0; i <= 20; i++) { const tt = i / 20; prof.push(new THREE.Vector2(2.2 + 2.6 * Math.pow(tt, 0.6), -0.8 + tt * 16)); }
    this.plasmaMat = new THREE.ShaderMaterial({
      uniforms: { uI: { value: 0 }, uTime: { value: 0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying float vY; varying vec3 vN; varying vec3 vV; varying vec3 vP;\nvoid main(){ vY = (position.y + 0.8) / 16.0; vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = normalize(-wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp;\n#include <logdepthbuf_vertex>\n}`,
      fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\n${NOISE_GLSL}\nuniform float uI, uTime; varying float vY; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){
          #include <logdepthbuf_fragment>
          float rim = 1.0 - abs(dot(normalize(vN), vV));
          float n = snoise(vec3(vP.x * 0.6, vP.y * 0.25 - uTime * 9.0, vP.z * 0.6)) * 0.5 + 0.5;
          float a = pow(1.0 - vY, 2.6) * (0.15 + 0.85 * rim * rim) * (0.5 + 0.7 * n) * uI * 0.55;
          vec3 c = mix(vec3(1.0, 0.95, 0.8), vec3(1.0, 0.35, 0.1), smoothstep(0.0, 0.35, vY));
          c = mix(c, vec3(0.9, 0.3, 0.9), smoothstep(0.5, 1.0, vY) * 0.4);
          gl_FragColor = vec4(c * a * 2.5, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.plasma = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), this.plasmaMat);
    this.plasma.visible = false; this.plasma.frustumCulled = false; this.plasma.renderOrder = 21;
    this.root.add(this.plasma);
    this.plasmaGlow = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 12), new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.plasmaGlow.scale.set(1, 0.35, 1);
    this.plasma.add(this.plasmaGlow);

    // engine glow light
    this.engineLight = new THREE.PointLight(0xffa860, 0, 400, 1.6);
    this.root.add(this.engineLight);
  }

  buildChutes() {
    const g = new THREE.Group();
    const canopyGeo = lathe(Array.from({ length: 14 }, (_, i) => { const t = i / 13; const a = t * Math.PI * 0.42; return [Math.sin(a) * 9 + 0.01, Math.cos(a) * 4 - 4]; }), 32);
    const lines = [];
    this.canopies = [];
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * Math.PI * 2;
      const cg = new THREE.Group();
      const ox = Math.cos(a) * 9, oz = Math.sin(a) * 9;
      cg.position.set(ox, 38, oz);
      cg.rotation.z = -Math.cos(a) * 0.22; cg.rotation.x = Math.sin(a) * 0.22;
      const m = new THREE.Mesh(canopyGeo, this.M.chute); m.castShadow = true; cg.add(m);
      g.add(cg); this.canopies.push(cg);
      for (let k = 0; k < 12; k++) {
        const b = k / 12 * Math.PI * 2;
        const rim = new THREE.Vector3(Math.cos(b) * 8.7, -2.6, Math.sin(b) * 8.7).applyEuler(cg.rotation).add(cg.position);
        lines.push(0, 0, 0, rim.x, rim.y, rim.z);
      }
    }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
    g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xdddddd, transparent: true, opacity: 0.7 })));
    return g;
  }

  makePlumes(nozzles, kind, scale) {
    const grp = new THREE.Group();
    const geo = new THREE.CylinderGeometry(1, 1, 1, 24, 24, true);
    geo.translate(0, -0.5, 0);
    for (const n of nozzles) {
      for (const layer of [0, 1]) {
        const mat = new THREE.ShaderMaterial({
          uniforms: {
            uThr: { value: 0 }, uP: { value: 1 }, uTime: { value: 0 }, uR0: { value: n.r * (layer ? 0.55 : 0.95) }, uLen: { value: 10 },
            uKind: { value: kind === 'kero' ? 0 : 1 }, uLayer: { value: layer },
          },
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
          vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>
            uniform float uR0, uLen, uP, uThr; varying float vS; varying vec3 vN; varying vec3 vV;
            void main(){
              float s = -position.y; vS = s;
              float expand = mix(3.2, 0.35, uP);
              float r = uR0 * (1.0 + s * expand * (0.6 + 0.4 * uThr)) * (0.7 + 0.3 * uThr);
              if (uP > 0.6) r *= 1.0 - 0.18 * sin(s * 20.0) * (uP - 0.6);
              vec3 p = vec3(position.x * r, -s * uLen, position.z * r);
              vec4 wp = modelMatrix * vec4(p, 1.0);
              vN = normalize(mat3(modelMatrix) * vec3(position.x, 0.0, position.z));
              vV = normalize(-wp.xyz);
              gl_Position = projectionMatrix * viewMatrix * wp;
              #include <logdepthbuf_vertex>
            }`,
          fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\n${NOISE_GLSL}
            uniform float uThr, uP, uTime, uKind, uLayer, uLen; varying float vS; varying vec3 vN; varying vec3 vV;
            void main(){
              #include <logdepthbuf_fragment>
              float edge = pow(abs(dot(normalize(vN), vV)), 1.3);
              float fall = pow(1.0 - vS, uKind > 0.5 ? 1.6 : 2.2);
              float diamonds = 1.0;
              if (uKind < 0.5 && uP > 0.25) diamonds = 0.65 + 0.35 * pow(abs(cos(vS * uLen * 0.42)), 6.0) * uP + 0.2;
              float flick = 0.85 + 0.15 * snoise(vec3(vS * 6.0 - uTime * 18.0, uTime * 5.0, uLayer));
              vec3 core = uKind < 0.5 ? vec3(1.0, 0.92, 0.75) : vec3(0.75, 0.85, 1.0);
              vec3 outer = uKind < 0.5 ? vec3(1.0, 0.45, 0.12) : vec3(0.35, 0.5, 1.0);
              vec3 col = mix(core, outer, smoothstep(0.0, 0.5, vS) * (1.0 - uLayer * 0.7));
              float I = edge * fall * diamonds * flick * uThr * (uLayer > 0.5 ? 2.2 : 1.0);
              if (uKind > 0.5) I *= 0.45 + 0.4 * uP;
              if (uLayer > 0.5) I *= 1.0 - smoothstep(0.15, 0.45, vS);
              gl_FragColor = vec4(col * I * 2.2, 1.0);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`,
        });
        const m = new THREE.Mesh(geo, mat);
        m.position.set(n.x, n.y, n.z);
        m.frustumCulled = false;
        m.renderOrder = 20;
        grp.add(m);
        this.plumes.push(m);
      }
    }
    grp.visible = false;
    return grp;
  }

  setLegs(d) {
    this.legDeploy = d;
    for (const leg of this.legs) {
      // stowed: legs swing up along the body; deployed: splayed
      leg.rotation.z = -(1 - d) * 0.45;
      leg.position.y = (1 - d) * 0.15;
    }
  }

  // apply vehicle state (attached parts etc.)
  sync(veh, dt, pressure) {
    this.time += dt;
    const P = veh.parts;
    for (const k of ['core', 'boosters', 'upper', 'fairing', 'lander', 'capsule', 'les']) {
      if (this.parts[k]) this.parts[k].visible = !!P[k].attached && this.parts[k].parent === this.stack;
    }
    let bottom = BOTTOM_Y.capsule;
    if (P.core.attached) bottom = BOTTOM_Y.core; else if (P.upper.attached) bottom = BOTTOM_Y.upper; else if (P.lander.attached) bottom = BOTTOM_Y.lander;
    this.stack.position.y = -bottom;
    this.bottom = bottom;
    // legs
    const want = P.lander.legs ? 1 : 0;
    if (Math.abs(this.legDeploy - want) > 0.001) this.setLegs(this.legDeploy + Math.sign(want - this.legDeploy) * Math.min(Math.abs(want - this.legDeploy), dt * 0.5));
    // plumes
    const k = veh.activeStageKey();
    const thr = veh.throttle;
    const lit = (key) => k === key && P[key].lit && thr > 0 && (P[key].fuel > 0 || veh.unlimitedFuel);
    const set = (grp, on, len) => {
      grp.visible = on;
      if (!on) return;
      for (const m of grp.children) { const u = m.material.uniforms; u.uThr.value = thr; u.uP.value = pressure; u.uTime.value = this.time; u.uLen.value = len * (0.5 + 0.5 * thr) * (1 + (1 - pressure) * 1.6); }
    };
    set(this.plumeGroups.core, lit('core'), 22);
    set(this.plumeGroups.boosters, k === 'core' && P.boosters.attached && P.boosters.lit && thr > 0 && P.boosters.fuel > 0, 18);
    set(this.plumeGroups.upper, lit('upper'), 26);
    set(this.plumeGroups.lander, lit('lander'), 9);
    const anyLit = lit('core') || lit('upper') || lit('lander');
    // nozzle heat glow
    const hot = (m, on) => { m.emissive.setRGB(1.0, 0.36, 0.1); m.emissiveIntensity += ((on ? 0.9 * thr : 0) - m.emissiveIntensity) * Math.min(1, dt * 0.8); };
    hot(this.M.nozzle, lit('core')); hot(this.M.nozzleVac, lit('upper') || lit('lander'));
    // frost sublimates after ignition
    if (P.core.lit) this.frost = Math.max(0, this.frost - dt * 0.03);
    this.frostMat.opacity = 0.9 * this.frost;
    this.engineLight.intensity = anyLit ? (lit('core') ? 9000 : 1500) * thr * (0.85 + Math.random() * 0.3) : 0;
    this.engineLight.position.set(0, -4, 0);
    // plasma
    const heatI = THREE.MathUtils.smoothstep(veh.heat || 0, 1.5e6, 1.6e7);
    this.plasma.visible = heatI > 0.01;
    if (this.plasma.visible) {
      const vl = new THREE.Vector3(veh.v.x, veh.v.y, veh.v.z).normalize().applyQuaternion(veh.q.clone().invert());
      this.plasma.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vl.negate());
      this.plasma.position.set(0, 0.2, 0);
      this.plasmaMat.uniforms.uI.value = heatI * (0.85 + Math.random() * 0.3);
      this.plasmaMat.uniforms.uTime.value = this.time;
      this.plasmaGlow.material.opacity = heatI * 0.6;
    }
    // chutes
    const ch = veh.chutesOn();
    this.chutes.visible = ch;
    if (ch) {
      const o = veh.chuteOpen || 0;
      const big = P.lander.attached ? 1.35 : 1;
      const top = (P.capsule.attached ? 65.9 : 61.6) - bottom;
      this.chutes.position.set(0, top, 0);
      const s = big * (0.15 + 0.85 * o);
      this.chutes.scale.set(s, big * (0.5 + 0.5 * o), s);
    }
  }

  // detach a part group (returns it, re-parented to caller-provided container)
  detach(kind) {
    const g = this.parts[kind];
    if (!g || g.parent !== this.stack) return null;
    const holder = new THREE.Group();
    holder.add(g);
    g.position.y = -(kind === 'boosters' || kind === 'core' ? 0 : kind === 'upper' ? BOTTOM_Y.upper : kind === 'lander' ? BOTTOM_Y.lander : 0);
    g.visible = true;
    if (this.plumeGroups[kind]) this.plumeGroups[kind].visible = false;
    return holder;
  }

  // worldspace nozzle exit positions for active stage (in root local coordinates)
  activeNozzles(veh) {
    const k = veh.activeStageKey();
    const out = [];
    if (!k) return out;
    const off = -this.bottom;
    for (const n of this.nozzles[k] || []) out.push({ x: n.x, y: n.y + off, z: n.z, r: n.r });
    if (k === 'core' && veh.parts.boosters.attached) for (const n of this.nozzles.boosters) out.push({ x: n.x, y: n.y + off, z: n.z, r: n.r });
    return out;
  }
}
