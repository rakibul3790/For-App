// Attitude indicator ("navball") rendered in a corner viewport of the main renderer.
import * as THREE from 'three';

function navTexture() {
  const W = 1024, H = 512;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const sky = x.createLinearGradient(0, 0, 0, H / 2); sky.addColorStop(0, '#1d4f9c'); sky.addColorStop(1, '#3d8be0');
  x.fillStyle = sky; x.fillRect(0, 0, W, H / 2);
  const gr = x.createLinearGradient(0, H / 2, 0, H); gr.addColorStop(0, '#a0682e'); gr.addColorStop(1, '#5a3512');
  x.fillStyle = gr; x.fillRect(0, H / 2, W, H / 2);
  x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, H / 2); x.lineTo(W, H / 2); x.stroke();
  x.lineWidth = 2; x.fillStyle = '#fff'; x.font = 'bold 18px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let p = -80; p <= 80; p += 10) {
    if (!p) continue;
    const y = H / 2 - p / 90 * H / 2;
    for (let k = 0; k < 8; k++) {
      const cx = (k + 0.5) * W / 8;
      x.beginPath(); x.moveTo(cx - (p % 30 ? 18 : 34), y); x.lineTo(cx + (p % 30 ? 18 : 34), y); x.stroke();
      if (p % 30 === 0) { x.fillText(String(Math.abs(p)), cx + 52, y); }
    }
  }
  // heading lines + labels (u=0 -> W, 0.25 -> S, 0.5 -> E, 0.75 -> N)
  const labels = { 0: 'W', 0.25: 'S', 0.5: 'E', 0.75: 'N' };
  for (let d = 0; d < 360; d += 15) {
    const u = d / 360;
    const X = u * W;
    x.globalAlpha = d % 45 ? 0.35 : 0.7;
    x.beginPath(); x.moveTo(X, 0); x.lineTo(X, H); x.stroke();
    x.globalAlpha = 1;
  }
  x.font = 'bold 34px Arial';
  for (const u in labels) { const X = u * W; x.fillStyle = '#ffd54f'; x.fillText(labels[u], X || W - 18, H / 2 - 26); x.fillText(labels[u], X || 18, H / 2 - 26); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

function markerTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  x.lineWidth = 9; x.strokeStyle = kind === 'pro' || kind === 'retro' ? '#d7f55a' : '#56d6ff';
  x.translate(64, 64);
  if (kind === 'pro') { x.beginPath(); x.arc(0, 0, 26, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(0, 0, 5, 0, 7); x.fillStyle = x.strokeStyle; x.fill(); for (const a of [0, -Math.PI / 2, Math.PI]) { x.beginPath(); x.moveTo(Math.cos(a) * 26, Math.sin(a) * 26); x.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); x.stroke(); } }
  else if (kind === 'retro') { x.beginPath(); x.arc(0, 0, 26, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.moveTo(-18, -18); x.lineTo(18, 18); x.moveTo(18, -18); x.lineTo(-18, 18); x.stroke(); for (const a of [Math.PI / 4, 3 * Math.PI / 4, -Math.PI / 2]) { x.beginPath(); x.moveTo(Math.cos(a) * 26, Math.sin(a) * 26); x.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); x.stroke(); } }
  else { x.beginPath(); x.arc(0, 0, 22, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.moveTo(0, -22); x.lineTo(0, -46); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Navball {
  constructor() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 10);
    this.camera.position.set(0, 0, 3.9); this.camera.lookAt(0, 0, 0);
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), new THREE.MeshBasicMaterial({ map: navTexture() }));
    this.scene.add(this.ball);
    this.markers = {};
    for (const k of ['pro', 'retro', 'tgt']) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex(k), depthTest: false, transparent: true }));
      s.scale.set(0.42, 0.42, 1); s.renderOrder = 2; this.scene.add(s); this.markers[k] = s;
    }
    this.qTmp = new THREE.Quaternion();
  }
  // q: vehicle attitude (world), up/north/east: horizon frame (world), pro: prograde dir (world) or null
  update(q, up, pro, tgt) {
    // basis: local X=E, Y=U, Z=S
    const U = new THREE.Vector3(up.x, up.y, up.z).normalize();
    let Nw = new THREE.Vector3(0, 1, 0).addScaledVector(U, -U.y);
    if (Nw.lengthSq() < 1e-6) Nw.set(1, 0, 0).addScaledVector(U, -U.x);
    Nw.normalize();
    const E = new THREE.Vector3().crossVectors(Nw, U).normalize(); // east
    const S = Nw.clone().negate();
    const mh = new THREE.Matrix4().makeBasis(E, U, S);
    const qh = new THREE.Quaternion().setFromRotationMatrix(mh);
    // vehicle frame: we view along vehicle +Y (nose) from the front -> map vehicle +Y to camera +Z (towards viewer)
    const qv = q.clone().invert();
    const qview = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1));
    const qfix = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI);
    const qAll = qfix.multiply(qview).multiply(qv);
    this.ball.quaternion.copy(qAll).multiply(qh);
    const place = (spr, dirW) => {
      if (!dirW) { spr.visible = false; return; }
      const d = new THREE.Vector3(dirW.x, dirW.y, dirW.z).normalize().applyQuaternion(qAll);
      spr.visible = d.z > 0.05;
      spr.position.copy(d.multiplyScalar(1.02));
    };
    place(this.markers.pro, pro);
    place(this.markers.retro, pro ? { x: -pro.x, y: -pro.y, z: -pro.z } : null);
    place(this.markers.tgt, tgt);
  }
  render(renderer, rect) {
    const r = renderer;
    const pr = r.getPixelRatio();
    r.setScissorTest(true);
    r.setViewport(rect.x, rect.y, rect.w, rect.h);
    r.setScissor(rect.x, rect.y, rect.w, rect.h);
    r.clearDepth();
    const tm = r.toneMapping; r.toneMapping = THREE.NoToneMapping;
    r.render(this.scene, this.camera);
    r.toneMapping = tm;
    r.setScissorTest(false);
    void pr;
  }
}
