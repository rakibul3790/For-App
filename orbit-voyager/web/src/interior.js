// Walkable interiors: Mission Control Center (on Earth) and the orbital Space Station (zero-g).
import * as THREE from 'three';
import { bodyList, absPos } from './bodies.js';
import { t as tr, digits } from './i18n.js';

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw && draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.userData = { canvas: c };
  return t;
}
const rnd = (() => { let s = 99; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();

function tileTex(base, line, n = 8, size = 512) {
  const t = canvasTex(size, size, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,255,255'},${rnd() * 0.035})`; x.fillRect(rnd() * w, rnd() * h, 3, 3); }
    x.strokeStyle = line; x.lineWidth = 3;
    for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * w / n, 0); x.lineTo(i * w / n, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / n); x.lineTo(w, i * h / n); x.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function wallTex() {
  const t = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = '#d9dde2'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#c4cad1'; x.fillRect(0, h * 0.62, w, h * 0.38);
    x.fillStyle = '#2b6cb0'; x.fillRect(0, h * 0.6, w, 8);
    x.strokeStyle = 'rgba(80,90,100,.35)'; x.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function rackTex() {
  const t = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = '#e9ebe6'; x.fillRect(0, 0, w, h);
    const cols = ['#3b6ea8', '#c97b2b', '#7d8a96', '#a33', '#2e8b57', '#555'];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) {
      const px = i * w / 4 + 6, py = j * h / 6 + 6, pw = w / 4 - 12, ph = h / 6 - 12;
      x.fillStyle = rnd() < 0.3 ? '#d4d7d1' : '#f4f5f1'; x.fillRect(px, py, pw, ph);
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.strokeRect(px, py, pw, ph);
      if (rnd() < 0.6) { x.fillStyle = cols[Math.floor(rnd() * cols.length)]; x.fillRect(px + 6, py + 6, pw * 0.3, 8); }
      if (rnd() < 0.4) { x.fillStyle = '#222'; for (let k = 0; k < 4; k++) x.fillRect(px + 10 + k * 14, py + ph - 18, 8, 8); }
      if (rnd() < 0.25) { x.strokeStyle = '#444'; x.lineWidth = 3; x.beginPath(); x.moveTo(px, py + ph / 2); x.bezierCurveTo(px + pw / 3, py + ph, px + pw * 2 / 3, py, px + pw, py + ph / 2); x.stroke(); }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export class Interior {
  constructor(kind, envMap) {
    this.kind = kind;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(kind === 'base' ? 0x1a1e24 : 0x0d1014);
    this.scene.environment = envMap;
    this.scene.environmentIntensity = 0.38;
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.05, 400);
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0;
    this.hotspots = [];
    this.areas = []; this.obs = [];
    this.viewMats = [];
    this.screens = [];
    this.time = 0;
    this.M = {
      floor: new THREE.MeshStandardMaterial({ map: tileTex('#4a4f57', 'rgba(20,20,25,.6)', 8), roughness: 0.6, metalness: 0.1 }),
      wall: new THREE.MeshStandardMaterial({ map: wallTex(), roughness: 0.8 }),
      ceil: new THREE.MeshStandardMaterial({ map: tileTex('#e8eaec', 'rgba(150,150,150,.6)', 6), roughness: 0.9 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: 0.5, metalness: 0.3 }),
      desk: new THREE.MeshStandardMaterial({ color: 0x3a3f48, roughness: 0.35, metalness: 0.4 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x8a6440, roughness: 0.6 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.5 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.3, metalness: 0.85 }),
      blue: new THREE.MeshStandardMaterial({ color: 0x2c5aa0, roughness: 0.7 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xe0782a, roughness: 0.6 }),
      red: new THREE.MeshStandardMaterial({ color: 0xb33a2e, roughness: 0.6 }),
      fabric: new THREE.MeshStandardMaterial({ color: 0x2f4a6a, roughness: 0.95 }),
      light: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6e8, emissiveIntensity: 1.6 }),
      glow: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0x4fc3ff, emissiveIntensity: 1.5 }),
      rack: new THREE.MeshStandardMaterial({ map: rackTex(), roughness: 0.7 }),
      yellow: new THREE.MeshStandardMaterial({ color: 0xe8c33a, roughness: 0.5, metalness: 0.3 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x8fb4d0, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.25 }),
    };
    // shared console screens
    this.scrA = canvasTex(512, 320); this.scrB = canvasTex(512, 320); this.scrMap = canvasTex(1024, 640); this.scrStat = canvasTex(1024, 640);
    this.scrMatA = new THREE.MeshBasicMaterial({ map: this.scrA, toneMapped: false });
    this.scrMatB = new THREE.MeshBasicMaterial({ map: this.scrB, toneMapped: false });
    this.scrMatMap = new THREE.MeshBasicMaterial({ map: this.scrMap, toneMapped: false });
    this.scrMatStat = new THREE.MeshBasicMaterial({ map: this.scrStat, toneMapped: false });
    this.viewMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    if (kind === 'base') this.buildBase(); else this.buildStation();
  }

  add(geo, mat, x, y, z, parent = this.scene) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; }
  box(w, h, d, mat, x, y, z, obstacle = false) {
    const m = this.add(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
    if (obstacle) this.obs.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });
    return m;
  }
  // room with walls (door gaps: [{side:'n'|'s'|'e'|'w', at, w}]); n = -z
  room(x0, z0, x1, z1, h, doors = [], opts = {}) {
    const W = x1 - x0, D = z1 - z0;
    const f = this.add(new THREE.PlaneGeometry(W, D), opts.floor || this.M.floor, (x0 + x1) / 2, 0, (z0 + z1) / 2);
    f.rotation.x = -Math.PI / 2; f.material.map.repeat?.set(W / 4, D / 4);
    const c = this.add(new THREE.PlaneGeometry(W, D), this.M.ceil, (x0 + x1) / 2, h, (z0 + z1) / 2);
    c.rotation.x = Math.PI / 2;
    const T = 0.2;
    const seg = (side) => {
      const ds = doors.filter((d) => d.side === side).sort((a, b) => a.at - b.at);
      const horiz = side === 'n' || side === 's';
      const a0 = horiz ? x0 : z0, a1 = horiz ? x1 : z1;
      let cur = a0;
      const piece = (p0, p1) => {
        if (p1 - p0 < 0.01) return;
        const len = p1 - p0, mid = (p0 + p1) / 2;
        let m;
        if (horiz) m = this.add(new THREE.BoxGeometry(len, h, T), this.M.wall, mid, h / 2, side === 'n' ? z0 : z1);
        else m = this.add(new THREE.BoxGeometry(T, h, len), this.M.wall, side === 'w' ? x0 : x1, h / 2, mid);
        m.material = this.M.wall;
      };
      for (const d of ds) {
        piece(cur, d.at - d.w / 2);
        // lintel above door
        const lh = h - 2.4;
        if (lh > 0.05) {
          if (horiz) this.add(new THREE.BoxGeometry(d.w, lh, T), this.M.wall, d.at, 2.4 + lh / 2, side === 'n' ? z0 : z1);
          else this.add(new THREE.BoxGeometry(T, lh, d.w), this.M.wall, side === 'w' ? x0 : x1, 2.4 + lh / 2, d.at);
        }
        // door frame glow strip
        if (horiz) this.add(new THREE.BoxGeometry(d.w + 0.2, 0.08, T + 0.06), this.M.glow, d.at, 2.44, side === 'n' ? z0 : z1);
        else this.add(new THREE.BoxGeometry(T + 0.06, 0.08, d.w + 0.2), this.M.glow, side === 'w' ? x0 : x1, 2.44, d.at);
        cur = d.at + d.w / 2;
        // walkable bridge through the doorway
        if (horiz) { const z = side === 'n' ? z0 : z1; this.areas.push({ x0: d.at - d.w / 2, x1: d.at + d.w / 2, z0: z - 1.2, z1: z + 1.2 }); }
        else { const x = side === 'w' ? x0 : x1; this.areas.push({ x0: x - 1.2, x1: x + 1.2, z0: d.at - d.w / 2, z1: d.at + d.w / 2 }); }
      }
      piece(cur, a1);
    };
    ['n', 's', 'e', 'w'].forEach(seg);
    this.areas.push({ x0, x1, z0, z1 });
    // ceiling light panels
    for (let x = x0 + 2; x < x1 - 1; x += 4) for (let z = z0 + 2; z < z1 - 1; z += 4) {
      const l = this.add(new THREE.PlaneGeometry(1.4, 0.6), this.M.light, x, h - 0.01, z); l.rotation.x = Math.PI / 2;
    }
    const pl = new THREE.PointLight(0xfff2e0, 10 * (W * D) / 60, Math.max(W, D) * 1.6, 1.5);
    pl.position.set((x0 + x1) / 2, h - 0.5, (z0 + z1) / 2);
    this.scene.add(pl);
  }
  label(text, x, y, z, ry = 0, size = 0.35) {
    const tx = canvasTex(512, 96, (c, w, h) => { c.fillStyle = '#16243f'; c.fillRect(0, 0, w, h); c.fillStyle = '#4fc3ff'; c.fillRect(0, h - 8, w, 8); c.fillStyle = '#fff'; c.font = '700 54px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 - 2); });
    const m = this.add(new THREE.PlaneGeometry(size * 5.33, size), new THREE.MeshBasicMaterial({ map: tx }), x, y, z);
    m.rotation.y = ry; return m;
  }

  // ---------------- Mission Control Center ----------------
  buildBase() {
    const M = this.M;
    this.scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x3a3530, 0.6));
    // Control room
    this.room(-10, -8, 10, 8, 6, [{ side: 's', at: 0, w: 2.0 }]);
    this.label('MISSION CONTROL', 0, 5.2, 7.85, Math.PI, 0.45);
    // video wall
    this.box(18.6, 4.4, 0.25, M.dark, 0, 3.4, -7.8);
    const big = this.add(new THREE.PlaneGeometry(8.4, 3.9), this.viewMat, 0, 3.45, -7.66); void big;
    this.add(new THREE.PlaneGeometry(4.6, 3.9), this.scrMatMap, -6.6, 3.45, -7.66);
    this.add(new THREE.PlaneGeometry(4.6, 3.9), this.scrMatStat, 6.6, 3.45, -7.66);
    // console rows (curved, tiered look)
    const rows = [{ z: -3.5, n: 5 }, { z: 0.2, n: 6 }, { z: 3.8, n: 6 }];
    rows.forEach((r, ri) => {
      const span = r.n * 2.1;
      for (let i = 0; i < r.n; i++) {
        const x = -span / 2 + 1.05 + i * 2.1;
        const zc = r.z + Math.abs(x) * 0.06;
        this.box(2.0, 0.78, 0.9, M.desk, x, 0.39, zc, true);
        this.box(2.05, 0.06, 0.95, M.dark, x, 0.8, zc);
        // monitors
        for (const dx of [-0.48, 0.48]) {
          const mon = this.add(new THREE.BoxGeometry(0.85, 0.52, 0.05), M.dark, x + dx, 1.15, zc - 0.25);
          mon.rotation.x = -0.12;
          const sc = this.add(new THREE.PlaneGeometry(0.78, 0.46), (i + ri + (dx > 0 ? 1 : 0)) % 2 ? this.scrMatA : this.scrMatB, x + dx, 1.15, zc - 0.22);
          sc.rotation.x = -0.12;
        }
        // chair
        this.chair(x, zc + 0.85, 0);
      }
    });
    // flight director station (interactive)
    this.box(3.2, 0.9, 1.1, M.desk, 0, 0.45, 6.4, true);
    this.box(3.3, 0.06, 1.15, M.blue, 0, 0.92, 6.4);
    const fd = this.add(new THREE.PlaneGeometry(1.4, 0.8), this.scrMatMap, 0, 1.45, 6.1); fd.rotation.x = -0.25;
    this.hotspots.push({ p: new THREE.Vector3(0, 1.2, 5.4), r: 2.2, key: 'hs_plan', action: 'plan' });
    // windows to the launch pad (east wall) with exterior view
    const win = this.add(new THREE.PlaneGeometry(7, 3), this.viewMat, 9.86, 2.8, 2.5); win.rotation.y = -Math.PI / 2;
    this.add(new THREE.BoxGeometry(0.1, 3.2, 7.2), M.dark, 9.95, 2.8, 2.5);
    // flags/plants
    this.plant(-9, 7); this.plant(9, 7);

    // Corridor
    this.room(-2, 8, 2, 32, 3.2, [{ side: 'n', at: 0, w: 2.0 }, { side: 'w', at: 13, w: 1.8 }, { side: 'e', at: 12, w: 1.8 }, { side: 'e', at: 25, w: 1.8 }, { side: 'w', at: 27, w: 1.8 }]);
    this.label('QUARTERS', -1.85, 2.75, 13, Math.PI / 2, 0.22);
    this.label('KITCHEN', 1.85, 2.75, 12, -Math.PI / 2, 0.22);
    this.label('DINING', 1.85, 2.75, 25, -Math.PI / 2, 0.22);
    this.label('SUIT UP · PAD', -1.85, 2.75, 27, Math.PI / 2, 0.22);

    // Crew quarters (west)
    this.room(-12, 9, -2, 19, 3.2, [{ side: 'e', at: 13, w: 1.8 }], { floor: new THREE.MeshStandardMaterial({ map: tileTex('#5a4a3a', 'rgba(30,20,10,.4)', 4), roughness: 0.8 }) });
    for (let i = 0; i < 3; i++) this.bunk(-11, 10.5 + i * 3);
    for (let i = 0; i < 4; i++) this.box(0.8, 2.1, 0.6, M.steel, -4 - i * 0.85, 1.05, 18.5, true);
    this.box(1.6, 0.75, 0.8, M.wood, -6.5, 0.375, 10, true);
    this.hotspots.push({ p: new THREE.Vector3(-9.5, 1, 13.5), r: 2.2, key: 'hs_sleep', action: 'sleep' });

    // Kitchen (east)
    this.room(2, 9, 12, 18, 3.2, [{ side: 'e', at: 0, w: 0 }, { side: 'w', at: 12, w: 1.8 }]);
    this.kitchen();
    this.hotspots.push({ p: new THREE.Vector3(9, 1, 13.5), r: 2.4, key: 'hs_cook', action: 'cook' });

    // Dining (east)
    this.room(2, 20, 12, 30, 3.2, [{ side: 'w', at: 25, w: 1.8 }]);
    for (const [x, z] of [[5, 23], [9, 23], [5, 27], [9, 27]]) this.table(x, z);
    const dw = this.add(new THREE.PlaneGeometry(8, 2.2), this.viewMat, 7, 1.8, 29.88); dw.rotation.y = Math.PI;
    this.hotspots.push({ p: new THREE.Vector3(7, 1, 25), r: 2.6, key: 'hs_eat', action: 'eat' });

    // Suit-up room + exit to pad (west)
    this.room(-12, 21, -2, 32, 3.2, [{ side: 'e', at: 27, w: 1.8 }]);
    for (let i = 0; i < 5; i++) this.suitRack(-11.2, 22.5 + i * 1.6);
    this.box(0.2, 2.4, 1.6, M.orange, -11.9, 1.2, 30.5);
    this.label('LAUNCH PAD →', -11.8, 2.75, 30.5, Math.PI / 2, 0.26);
    this.hotspots.push({ p: new THREE.Vector3(-10.5, 1, 30.4), r: 1.8, key: 'hs_pad', action: 'pad' });

    // posters of the worlds along the corridor and dining room
    const poster = (title, c1, c2, ring, x, z, ry) => {
      const tx = canvasTex(256, 360, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#050b1a'); g.addColorStop(1, '#16243f'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(255,255,255,${rnd() * 0.8})`; c.fillRect(rnd() * w, rnd() * h * 0.75, 1.5, 1.5); }
        const pg = c.createRadialGradient(w * 0.42, h * 0.38, 8, w / 2, h * 0.42, 90); pg.addColorStop(0, c1); pg.addColorStop(1, c2);
        c.fillStyle = pg; c.beginPath(); c.arc(w / 2, h * 0.42, 80, 0, 7); c.fill();
        if (ring) { c.strokeStyle = 'rgba(230,210,170,.8)'; c.lineWidth = 7; c.beginPath(); c.ellipse(w / 2, h * 0.42, 118, 26, -0.3, 0, 7); c.stroke(); }
        c.fillStyle = '#fff'; c.font = '800 30px Arial'; c.textAlign = 'center'; c.fillText(title, w / 2, h - 50);
        c.fillStyle = '#4fc3ff'; c.font = '600 16px Arial'; c.fillText('ORBIT VOYAGER PROGRAM', w / 2, h - 22);
      });
      const m = this.add(new THREE.PlaneGeometry(0.9, 1.26), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 }), x, 1.7, z);
      m.rotation.y = ry;
      this.add(new THREE.BoxGeometry(0.96, 1.32, 0.03), M.dark, x - Math.sin(ry) * 0.02, 1.7, z - Math.cos(ry) * 0.02).rotation.y = ry;
    };
    poster('MOON', '#e8e8e8', '#5a5a5a', false, -1.88, 17, Math.PI / 2);
    poster('MARS', '#ffb07a', '#7a2a12', false, 1.88, 17, -Math.PI / 2);
    poster('SATURN', '#f5e2b0', '#8a6a3a', true, -1.88, 21, Math.PI / 2);
    poster('EARTH', '#7fc4ff', '#0d3a7a', false, 1.88, 21, -Math.PI / 2);
    poster('EUROPA', '#f0e6d8', '#8a5a3a', false, 11.88, 23, -Math.PI / 2);
    poster('JUPITER', '#f0d0a8', '#8a5a32', false, 11.88, 27, -Math.PI / 2);
    // wall clock in control room
    this.add(new THREE.CircleGeometry(0.45, 32), M.white, -9.88, 4.6, -4).rotation.y = Math.PI / 2;
    this.pos.set(0, 1.65, 4.6); this.yaw = 0; this.pitch = -0.05;
    this.gravity = true;
  }
  chair(x, z, ry) {
    const M = this.M;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; this.scene.add(g);
    this.add(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 8), M.steel, 0, 0.23, 0, g);
    this.add(new THREE.BoxGeometry(0.55, 0.1, 0.55), M.fabric, 0, 0.5, 0, g);
    this.add(new THREE.BoxGeometry(0.55, 0.6, 0.08), M.fabric, 0, 0.85, 0.26, g);
    this.add(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 5), M.dark, 0, 0.03, 0, g);
  }
  plant(x, z) {
    this.add(new THREE.CylinderGeometry(0.3, 0.25, 0.6, 12), this.M.white, x, 0.3, z);
    const leaves = new THREE.MeshStandardMaterial({ color: 0x2f7a3a, roughness: 0.8 });
    for (let i = 0; i < 6; i++) { const l = this.add(new THREE.ConeGeometry(0.2, 1.1, 6), leaves, x + Math.cos(i) * 0.12, 1.1, z + Math.sin(i) * 0.12); l.rotation.set(Math.sin(i * 2) * 0.4, 0, Math.cos(i * 3) * 0.4); }
  }
  bunk(x, z) {
    const M = this.M;
    this.box(2.1, 0.12, 1.0, M.steel, x + 1.05, 0.45, z, true);
    this.box(2.0, 0.18, 0.92, M.white, x + 1.05, 0.6, z);
    this.box(2.1, 0.12, 1.0, M.steel, x + 1.05, 1.75, z);
    this.box(2.0, 0.18, 0.92, M.white, x + 1.05, 1.9, z);
    this.box(1.2, 0.08, 0.9, M.blue, x + 1.4, 0.73, z); this.box(1.2, 0.08, 0.9, M.red, x + 1.4, 2.03, z);
    this.box(0.4, 0.12, 0.6, M.white, x + 0.3, 0.75, z); this.box(0.4, 0.12, 0.6, M.white, x + 0.3, 2.05, z);
    for (const dx of [0.02, 2.08]) for (const dz of [-0.48, 0.48]) this.box(0.06, 2.2, 0.06, M.steel, x + dx, 1.1, z + dz);
  }
  kitchen() {
    const M = this.M;
    this.box(8, 0.9, 0.7, M.white, 7.5, 0.45, 9.45, true);
    this.box(8, 0.05, 0.75, M.dark, 7.5, 0.92, 9.45);
    this.box(8, 0.8, 0.4, M.white, 7.5, 2.2, 9.3);
    this.box(0.9, 2.0, 0.75, M.steel, 11.4, 1.0, 10.2, true); // fridge
    this.box(0.04, 0.6, 0.04, M.dark, 11.0, 1.2, 10.6);
    for (let i = 0; i < 4; i++) { const b = this.add(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 16), M.dark, 4.6 + (i % 2) * 0.4, 0.96, 9.3 + Math.floor(i / 2) * 0.32); void b; }
    this.box(0.5, 0.4, 0.35, M.dark, 6.5, 1.14, 9.35); // coffee machine
    this.box(0.6, 0.12, 0.45, M.steel, 9, 0.9, 9.4); // sink
    // island
    this.box(3, 0.9, 1.2, M.wood, 7.5, 0.45, 14, true);
    for (let i = 0; i < 3; i++) this.add(new THREE.CylinderGeometry(0.2, 0.18, 0.7, 12), M.dark, 6.5 + i, 0.35, 15.1);
    // fruit bowl
    this.add(new THREE.SphereGeometry(0.25, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.white, 7.5, 1.1, 14);
    const fr = [0xd6342c, 0xf2b134, 0x6cbf3a];
    for (let i = 0; i < 5; i++) this.add(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshStandardMaterial({ color: fr[i % 3], roughness: 0.5 }), 7.4 + (i % 3) * 0.08, 1.02, 13.95 + (i % 2) * 0.08);
  }
  table(x, z) {
    const M = this.M;
    this.box(1.8, 0.06, 1.0, M.wood, x, 0.76, z, true);
    this.add(new THREE.CylinderGeometry(0.06, 0.08, 0.74, 8), M.steel, x, 0.37, z);
    for (const [dx, dz, ry] of [[-0.5, 0.75, 0], [0.5, 0.75, 0], [-0.5, -0.75, Math.PI], [0.5, -0.75, Math.PI]]) this.chair(x + dx, z + dz, ry);
    for (const dx of [-0.5, 0.5]) { this.add(new THREE.CylinderGeometry(0.14, 0.12, 0.03, 16), M.white, x + dx, 0.8, z + 0.25); this.add(new THREE.CylinderGeometry(0.04, 0.035, 0.12, 10), M.blue, x + dx + 0.2, 0.85, z + 0.15); }
  }
  suitRack(x, z) {
    const M = this.M;
    const g = new THREE.Group(); g.position.set(x, 0, z); this.scene.add(g);
    this.add(new THREE.CapsuleGeometry(0.25, 0.6, 4, 10), M.white, 0, 1.35, 0, g);
    this.add(new THREE.SphereGeometry(0.2, 16, 12), M.white, 0, 1.95, 0, g);
    const v = this.add(new THREE.SphereGeometry(0.17, 16, 10, -1.2, 2.4, 0.7, 1.4), new THREE.MeshStandardMaterial({ color: 0xffc66b, metalness: 1, roughness: 0.08 }), 0.05, 1.96, 0, g); v.rotation.y = Math.PI / 2;
    for (const s of [-1, 1]) { this.add(new THREE.CapsuleGeometry(0.08, 0.5, 4, 8), M.white, 0, 1.3, s * 0.32, g); this.add(new THREE.CapsuleGeometry(0.1, 0.6, 4, 8), M.white, 0, 0.6, s * 0.13, g); }
    this.add(new THREE.BoxGeometry(0.3, 0.6, 0.45), M.white, -0.25, 1.4, 0, g);
    this.obs.push({ x0: x - 0.4, x1: x + 0.4, z0: z - 0.5, z1: z + 0.5 });
  }

  // ---------------- Space Station (zero-g) ----------------
  buildStation() {
    const M = this.M;
    this.scene.add(new THREE.HemisphereLight(0xeaf2ff, 0x5a6068, 1.0));
    this.boxes = [];
    const hs = 1.1;
    const tube = (x0, x1, label, opts = {}) => {
      const L = x1 - x0, cx = (x0 + x1) / 2;
      const h = opts.h || hs;
      this.boxes.push({ min: new THREE.Vector3(x0, -h, -h), max: new THREE.Vector3(x1, h, h) });
      const mats = [M.rack, M.rack, opts.floorMat || M.rack, M.rack];
      // 4 walls as planes
      const walls = [[0, h, 0, Math.PI / 2, 0], [0, -h, 0, -Math.PI / 2, 0], [0, 0, h, 0, Math.PI], [0, 0, -h, 0, 0]];
      walls.forEach(([, y, z, rx, ry], i) => {
        const p = this.add(new THREE.PlaneGeometry(L, h * 2), mats[i], cx, y, z);
        p.rotation.set(rx, ry, 0);
        if (i < 2) p.rotation.set(rx, 0, 0);
        p.material.map.repeat?.set(L / 2.2, 1);
      });
      // corner light strips + handrails
      for (const [y, z] of [[h - 0.05, h - 0.05], [h - 0.05, -h + 0.05]]) this.add(new THREE.BoxGeometry(L - 0.4, 0.05, 0.12), M.light, cx, y, z * 0.92);
      for (const [y, z] of [[-h + 0.25, h - 0.08], [h - 0.25, -h + 0.08]]) this.add(new THREE.BoxGeometry(L - 1, 0.04, 0.04), M.yellow, cx, y, z);
      const pl = new THREE.PointLight(0xf4f8ff, 10 * L / 6, L * 1.3, 1.6); pl.position.set(cx, 0.3, 0); this.scene.add(pl);
      if (label) this.label(label, cx, h - 0.3, -h + 0.02, 0, 0.18);
      // hatch rings at both ends
      for (const x of [x0, x1]) { const r = this.add(new THREE.TorusGeometry(0.75, 0.06, 8, 24), M.steel, x, 0, 0); r.rotation.y = Math.PI / 2; }
    };
    tube(11.5, 19.2, 'DOCKING NODE');
    tube(1.2, 11.5, 'LABORATORY');
    tube(-3.4, 1.2, 'NODE 1', { h: 1.3 });
    tube(-12.5, -3.4, 'GALLEY');
    tube(-18.5, -12.5, 'SERVICE');
    // side modules along Z (quarters +z, exercise -z)
    const side = (z0, z1, label) => {
      const cz = (z0 + z1) / 2, L = Math.abs(z1 - z0);
      const zmin = Math.min(z0, z1), zmax = Math.max(z0, z1);
      this.boxes.push({ min: new THREE.Vector3(-1.2 - hs, -hs, zmin), max: new THREE.Vector3(-1.2 + hs, hs, zmax) });
      const walls = [[-1.2, hs, cz, Math.PI / 2, 0], [-1.2, -hs, cz, -Math.PI / 2, 0], [-1.2 + hs, 0, cz, 0, -Math.PI / 2], [-1.2 - hs, 0, cz, 0, Math.PI / 2]];
      walls.forEach(([x, y, z, rx, ry], i) => {
        const p = this.add(new THREE.PlaneGeometry(i < 2 ? hs * 2 : L, i < 2 ? L : hs * 2), M.rack, x, y, z);
        p.rotation.set(rx, ry, 0);
        if (i < 2) { p.rotation.set(rx, 0, 0); p.rotation.z = Math.PI / 2; p.scale.set(L / (hs * 2), hs * 2 / L, 1); }
      });
      this.add(new THREE.BoxGeometry(0.12, 0.05, L - 0.4), M.light, -1.2, hs - 0.05, cz);
      const pl = new THREE.PointLight(0xf4f8ff, 10, L * 1.4, 1.6); pl.position.set(-1.2, 0.3, cz); this.scene.add(pl);
      this.label(label, -1.2 + hs - 0.02, hs - 0.3, cz, -Math.PI / 2, 0.18);
    };
    side(1.3, 8.8, 'CREW QUARTERS');
    side(-1.3, -8.8, 'EXERCISE');
    // cupola below node 1
    this.boxes.push({ min: new THREE.Vector3(-2.1, -3.3, -0.9), max: new THREE.Vector3(-0.3, -1.2, 0.9) });
    const cup = this.add(new THREE.CylinderGeometry(1.0, 1.3, 2.1, 7, 1, true), M.rack, -1.2, -2.25, 0); cup.material = M.white; cup.material.side = THREE.DoubleSide;
    const cw = this.add(new THREE.CircleGeometry(0.85, 32), this.viewMat, -1.2, -3.32, 0); cw.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + 0.2; const w = this.add(new THREE.PlaneGeometry(0.7, 0.9), this.viewMat, -1.2 + Math.cos(a) * 1.08, -2.5, Math.sin(a) * 1.08); w.lookAt(-1.2 + Math.cos(a) * 3, -3.4, Math.sin(a) * 3); }
    this.label('CUPOLA', -1.2, -1.45, 0.92, Math.PI, 0.14);
    // props: laptops on lab racks, experiment glovebox
    for (let x = 2; x < 11; x += 2.5) { const lp = this.add(new THREE.BoxGeometry(0.45, 0.03, 0.32), M.dark, x, -0.2, -1.0); lp.rotation.x = 0.2; const scr = this.add(new THREE.PlaneGeometry(0.42, 0.27), this.scrMatA, x, -0.05, -1.07); scr.rotation.x = 0.1; }
    this.box(1.2, 0.8, 0.5, M.glass, 6, 0, 0.85);
    // galley: table + food + warmer
    this.box(1.2, 0.05, 0.8, M.steel, -8, -0.75, 0);
    this.add(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), M.steel, -8, -0.93, 0);
    for (let i = 0; i < 6; i++) { const f = this.add(new THREE.BoxGeometry(0.16, 0.04, 0.12), [M.orange, M.blue, M.red][i % 3], -8.4 + (i % 3) * 0.3, -0.7, -0.2 + Math.floor(i / 3) * 0.3); f.rotation.y = rnd(); }
    this.box(0.6, 0.4, 0.4, M.steel, -6, 0.5, -0.9);
    this.hotspots.push({ p: new THREE.Vector3(-8, 0, 0), r: 1.6, key: 'hs_eat', action: 'eat' });
    // floating items in galley
    this.floaters = [];
    for (let i = 0; i < 5; i++) { const f = this.add(new THREE.BoxGeometry(0.12, 0.05, 0.09), [M.orange, M.blue, M.red, M.yellow, M.white][i], -7 - i * 0.6, 0.3 + rnd() * 0.4, -0.3 + rnd() * 0.6); this.floaters.push({ m: f, ph: rnd() * 6 }); }
    // quarters: sleep stations
    for (let i = 0; i < 4; i++) {
      const z = 2.4 + i * 1.6;
      this.box(0.05, 2.0, 1.4, M.white, -1.2 + 1.0, 0, z);
      const bag = this.add(new THREE.CapsuleGeometry(0.28, 1.1, 4, 10), M.blue, -1.2 + 0.8, 0, z);
      bag.rotation.z = 0;
    }
    this.hotspots.push({ p: new THREE.Vector3(-1.2, 0, 5), r: 1.8, key: 'hs_sleep', action: 'sleep' });
    // exercise
    this.box(1.6, 0.12, 0.7, M.dark, -1.2, -1.0, -4);
    this.box(0.5, 0.6, 0.3, M.dark, -1.2, -0.75, -6.5);
    // docking hatch -> back to ship
    const hatch = this.add(new THREE.CylinderGeometry(0.72, 0.72, 0.1, 32), M.steel, 19.15, 0, 0); hatch.rotation.z = Math.PI / 2;
    this.add(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 12), M.yellow, 19.05, 0.3, 0).rotation.z = Math.PI / 2;
    this.label('TO SHIP', 18.4, 0.8, 1.08, Math.PI, 0.18);
    this.hotspots.push({ p: new THREE.Vector3(18.4, 0, 0), r: 1.6, key: 'hs_ship', action: 'ship' });
    this.pos.set(17.5, 0, 0); this.yaw = Math.PI / 2; this.pitch = 0;
    this.gravity = false;
  }

  // ---------------- movement ----------------
  valid(p) {
    const r = 0.32;
    if (this.kind === 'base') {
      let inside = false;
      for (const a of this.areas) if (p.x >= a.x0 + r && p.x <= a.x1 - r && p.z >= a.z0 + r && p.z <= a.z1 - r) { inside = true; break; }
      if (!inside) return false;
      for (const o of this.obs) if (p.x > o.x0 - r && p.x < o.x1 + r && p.z > o.z0 - r && p.z < o.z1 + r) return false;
      return true;
    }
    for (const b of this.boxes) if (p.x >= b.min.x + r && p.x <= b.max.x - r && p.y >= b.min.y + r && p.y <= b.max.y - r && p.z >= b.min.z + r && p.z <= b.max.z - r) return true;
    return false;
  }
  update(dt, inp) {
    this.time += dt;
    const fwd = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    const flatF = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const move = new THREE.Vector3();
    if (this.gravity) {
      move.addScaledVector(flatF, -inp.y * 3.2).addScaledVector(right, inp.x * 3.2);
      this.bob = (this.bob || 0) + move.length() * dt * 2.2;
      const step = move.multiplyScalar(dt);
      const tryMove = (d) => { const n = this.pos.clone().add(d); if (this.valid(n)) { this.pos.copy(n); return true; } return false; };
      if (!tryMove(step)) { tryMove(new THREE.Vector3(step.x, 0, 0)); tryMove(new THREE.Vector3(0, 0, step.z)); }
      this.pos.y = 1.65 + Math.sin(this.bob * 3) * 0.03;
    } else {
      // zero-g: inertial drift with soft damping, thrust from joystick along view
      const up = new THREE.Vector3(0, 1, 0);
      const acc = new THREE.Vector3().addScaledVector(fwd, -inp.y * 2.2).addScaledVector(right, inp.x * 2.2).addScaledVector(up, (inp.up - inp.down) * 2.2);
      this.vel.addScaledVector(acc, dt).multiplyScalar(Math.exp(-dt * 1.4));
      const step = this.vel.clone().multiplyScalar(dt);
      for (const ax of ['x', 'y', 'z']) { const n = this.pos.clone(); n[ax] += step[ax]; if (this.valid(n)) this.pos.copy(n); else this.vel[ax] *= -0.3; }
      for (const f of this.floaters || []) { f.m.rotation.x += dt * 0.3; f.m.rotation.y += dt * 0.2; f.m.position.y += Math.sin(this.time * 0.5 + f.ph) * dt * 0.03; }
    }
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.pos.clone().add(fwd));
    // nearest hotspot
    let best = null, bd = 1e9;
    for (const h of this.hotspots) { const d = h.p.distanceTo(this.pos); if (d < h.r && d < bd) { bd = d; best = h; } }
    return best;
  }

  // ---------------- dynamic screens ----------------
  drawScreens(game) {
    const veh = game.veh, tt = game.t;
    // telemetry monitors
    const drawTele = (tex, variant) => {
      const c = tex.userData.canvas, x = c.getContext('2d'), w = c.width, h = c.height;
      x.fillStyle = '#04101e'; x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(79,195,255,.25)'; x.lineWidth = 1;
      for (let i = 0; i < 10; i++) { x.beginPath(); x.moveTo(0, i * h / 10); x.lineTo(w, i * h / 10); x.stroke(); }
      x.strokeStyle = variant ? '#7ee787' : '#4fc3ff'; x.lineWidth = 3; x.beginPath();
      for (let i = 0; i <= 100; i++) { const yy = h * 0.55 + Math.sin(i * 0.2 + this.time * (variant ? 2 : 1.3)) * 30 * Math.sin(i * 0.05 + variant) + Math.sin(i * 0.9 + this.time * 3) * 6; i ? x.lineTo(i * w / 100, yy) : x.moveTo(0, yy); }
      x.stroke();
      x.fillStyle = '#9fd8ff'; x.font = '700 26px monospace';
      x.fillText(variant ? 'GUIDANCE · NAV' : 'PROPULSION · EECOM', 16, 36);
      x.fillStyle = '#ffd54f'; x.font = '700 22px monospace';
      x.fillText(`T+ ${Math.floor(tt)} s`, 16, h - 20);
      x.fillText(`Δv ${Math.round(veh.deltaV())}`, w - 200, h - 20);
      tex.needsUpdate = true;
    };
    drawTele(this.scrA, 0); drawTele(this.scrB, 1);
    // solar system map
    {
      const c = this.scrMap.userData.canvas, x = c.getContext('2d'), w = c.width, h = c.height;
      x.fillStyle = '#020812'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#4fc3ff'; x.font = '700 34px Arial'; x.fillText(tr('ssMap'), 24, 48);
      const cx = w / 2, cy = h / 2 + 20;
      const scale = (r) => Math.pow(r / 1.36e10, 0.42) * 120;
      x.fillStyle = '#ffd27a'; x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.fill();
      for (const b of bodyList) {
        if (!b.parentBody || b.parentBody.id !== 'sun') continue;
        const R = scale(b.a);
        x.strokeStyle = 'rgba(160,200,255,.25)'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
        const p = absPos(b, tt), ang = Math.atan2(-p.z, p.x);
        const px = cx + Math.cos(ang) * R, py = cy - Math.sin(ang) * R;
        x.fillStyle = '#dfeaff'; x.beginPath(); x.arc(px, py, 6, 0, 7); x.fill();
        x.font = '600 20px Arial'; x.fillText(tr(b.id), px + 9, py - 8);
      }
      this.scrMap.needsUpdate = true;
    }
    // mission status
    {
      const c = this.scrStat.userData.canvas, x = c.getContext('2d'), w = c.width, h = c.height;
      x.fillStyle = '#020812'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#7ee787'; x.font = '700 34px Arial'; x.fillText(tr('missionStatus'), 24, 48);
      x.fillStyle = '#dfeaff'; x.font = '600 28px Arial';
      const plan = game.plan;
      const lines = [
        `${tr('destination')}: ${plan ? tr(plan.station ? 'station' : plan.target) : '—'}`,
        `${tr('landing')}: ${plan && plan.land ? (plan.site ? tr('siteChosen') : tr('auto')) : '—'}`,
        `${tr('vehicle')}: ORBIT VOYAGER · OV-1`,
        `Δv: ${Math.round(veh.deltaV())} m/s`,
        `${tr('time')}: ${Math.floor(tt / 86400)}d ${new Date((tt % 86400) * 1000).toISOString().substr(11, 8)}`,
        `${tr('weather')}: GO · ${tr('range')}: GO`,
      ];
      lines.forEach((l, i) => x.fillText(digits(l), 30, 110 + i * 62));
      x.fillStyle = Math.floor(this.time * 2) % 2 ? '#ffd54f' : '#ff8a5c'; x.font = '800 40px Arial'; x.fillText(tr('readyForLaunch'), 30, h - 40);
      this.scrStat.needsUpdate = true;
    }
  }
}
