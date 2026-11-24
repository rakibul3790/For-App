// Planet rendering: quadtree cube-sphere terrain, gas giants, sun, rings, clouds, atmosphere shells.
import * as THREE from 'three';
import { genNode, cubeToSphere, N } from './terrainGen.js';
import { NOISE_GLSL, ATMO_PARS, atmoUniforms } from './shaders.js';


// atmosphere optical parameters per body (vertical optical depth, scale height factor)
const ATMO_LOOK = {
  earth: { tauR: [0.05, 0.115, 0.26], tauM: [0.035, 0.035, 0.035], hm: 0.2, g: 0.76 },
  mars: { tauR: [0.006, 0.008, 0.012], tauM: [0.32, 0.2, 0.12], hm: 0.7, g: 0.65 },
  venus: { tauR: [1.4, 1.1, 0.55], tauM: [2.4, 1.9, 1.1], hm: 0.9, g: 0.7 },
  titan: { tauR: [0.9, 0.55, 0.2], tauM: [1.6, 1.0, 0.45], hm: 0.9, g: 0.7 },
  jupiter: { tauR: [0.25, 0.22, 0.18], tauM: [0.1, 0.09, 0.07], hm: 0.5, g: 0.7 },
  saturn: { tauR: [0.25, 0.23, 0.17], tauM: [0.1, 0.09, 0.07], hm: 0.5, g: 0.7 },
  uranus: { tauR: [0.12, 0.25, 0.3], tauM: [0.05, 0.06, 0.07], hm: 0.5, g: 0.7 },
  neptune: { tauR: [0.08, 0.15, 0.35], tauM: [0.05, 0.06, 0.08], hm: 0.5, g: 0.7 },
};

// shared index buffer for a node grid + skirts
let SHARED_INDEX = null;
function sharedIndex() {
  if (SHARED_INDEX) return SHARED_INDEX;
  const idx = [];
  const W = N + 1;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  // skirts: ring of 4*N+4 extra verts after grid, ordered per edge
  const base = W * W;
  const edge = (gi, si) => { // gi: grid index fn(k), si: skirt start
    for (let k = 0; k < N; k++) {
      const a = gi(k), b = gi(k + 1), c = si + k, d = si + k + 1;
      idx.push(a, b, c, b, d, c);
      idx.push(a, c, b, b, c, d); // both windings (cheap, avoids holes from either side)
    }
  };
  edge((k) => k, base); // bottom row j=0
  edge((k) => N * W + k, base + W); // top row
  edge((k) => k * W, base + 2 * W); // left col
  edge((k) => k * W + N, base + 3 * W); // right col
  SHARED_INDEX = new THREE.BufferAttribute(new Uint32Array(idx), 1);
  return SHARED_INDEX;
}

// tileable detail texture
let DETAIL_TEX = null;
export function detailTexture() {
  if (DETAIL_TEX) return DETAIL_TEX;
  const S = 256;
  const data = new Float32Array(S * S);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let o = 2; o <= 7; o++) {
    const g = 1 << o; const amp = 1 / Math.pow(1.7, o - 2);
    const grid = new Float32Array(g * g).map(() => rnd());
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const fx = x / S * g, fy = y / S * g;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const v = (a, b) => grid[((b % g) * g) + (a % g)];
      const val = v(x0, y0) * (1 - sx) * (1 - sy) + v(x0 + 1, y0) * sx * (1 - sy) + v(x0, y0 + 1) * (1 - sx) * sy + v(x0 + 1, y0 + 1) * sx * sy;
      data[y * S + x] += val * amp;
    }
  }
  let mn = 1e9, mx = -1e9; for (const v of data) { mn = Math.min(mn, v); mx = Math.max(mx, v); }
  const px = new Uint8Array(S * S * 4);
  for (let i = 0; i < S * S; i++) { const v = Math.round((data[i] - mn) / (mx - mn) * 255); px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = v; px[i * 4 + 3] = 255; }
  DETAIL_TEX = new THREE.DataTexture(px, S, S, THREE.RGBAFormat);
  DETAIL_TEX.wrapS = DETAIL_TEX.wrapT = THREE.RepeatWrapping;
  DETAIL_TEX.magFilter = THREE.LinearFilter; DETAIL_TEX.minFilter = THREE.LinearMipmapLinearFilter;
  DETAIL_TEX.generateMipmaps = true; DETAIL_TEX.needsUpdate = true;
  return DETAIL_TEX;
}

let DETAIL_NRM = null;
export function detailNormal() {
  if (DETAIL_NRM) return DETAIL_NRM;
  const src = detailTexture().image; const S = src.width, d = src.data;
  const px = new Uint8Array(S * S * 4);
  const hgt = (x, y) => d[(((y + S) % S) * S + ((x + S) % S)) * 4] / 255;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = (hgt(x + 1, y) - hgt(x - 1, y)) * 3.2, dy = (hgt(x, y + 1) - hgt(x, y - 1)) * 3.2;
    const l = Math.hypot(dx, dy, 1);
    const i = (y * S + x) * 4;
    px[i] = (-dx / l * 0.5 + 0.5) * 255; px[i + 1] = (-dy / l * 0.5 + 0.5) * 255; px[i + 2] = (1 / l * 0.5 + 0.5) * 255; px[i + 3] = 255;
  }
  DETAIL_NRM = new THREE.DataTexture(px, S, S, THREE.RGBAFormat);
  DETAIL_NRM.wrapS = DETAIL_NRM.wrapT = THREE.RepeatWrapping;
  DETAIL_NRM.magFilter = THREE.LinearFilter; DETAIL_NRM.minFilter = THREE.LinearMipmapLinearFilter; DETAIL_NRM.generateMipmaps = true;
  DETAIL_NRM.repeat.set(1 / 7, 1 / 7);
  DETAIL_NRM.needsUpdate = true;
  return DETAIL_NRM;
}
const TIME_U = { value: 0 };
export function setTerrainTime(t) { TIME_U.value = t; }

function bindAtmo(uniforms, atmoU) { Object.assign(uniforms, atmoU); }

function terrainMaterial(pv) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, metalness: 0.0, normalMap: detailNormal(), normalScale: new THREE.Vector2(0.9, 0.9) });
  mat.onBeforeCompile = (sh) => {
    bindAtmo(sh.uniforms, pv.atmoU);
    sh.uniforms.uDetail = { value: detailTexture() };
    sh.uniforms.uTime = TIME_U;
    sh.uniforms.uSunTCam = pv.sunTCamU;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 extra;\nvarying vec2 vExtra;\nvarying vec2 vDuv;\nvarying vec3 vInsc;\nvarying vec3 vExt;\nvarying vec3 vSunT;\nvarying vec3 vWN;\nvarying float vDist;\n' + ATMO_PARS)
      .replace('#include <fog_vertex>', `#include <fog_vertex>
        vec4 wpA = modelMatrix * vec4(transformed, 1.0);
        vec3 roA = -uAPlanet;
        float tA = length(wpA.xyz);
        vInsc = aScatter(roA, wpA.xyz / tA, tA, 5, vExt);
        vSunT = uAOn > 0.5 ? aSunT(wpA.xyz - uAPlanet) : vec3(1.0);
        vExtra = extra; vDuv = uv; vDist = tA;
        vWN = normalize(mat3(modelMatrix) * objectNormal);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uDetail;\nuniform float uTime;\nuniform vec3 uSunTCam;\nuniform vec3 uASun;\nvarying vec2 vExtra;\nvarying vec2 vDuv;\nvarying vec3 vInsc;\nvarying vec3 vExt;\nvarying vec3 vSunT;\nvarying vec3 vWN;\nvarying float vDist;\n')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float dA = texture2D(uDetail, vDuv / 9.0).r;
        float dB = texture2D(uDetail, vDuv / 83.0).r;
        float dC = texture2D(uDetail, vDuv / 1.3).r;
        float fadeC = 1.0 - smoothstep(30.0, 120.0, vDist);
        float det = mix(0.8, 1.18, dA * 0.45 + dB * 0.4 + 0.15) * mix(1.0, mix(0.85, 1.12, dC), fadeC);
        diffuseColor.rgb *= mix(det, 1.0, vExtra.x);
        float mA = texture2D(uDetail, vDuv / 640.0).r, mB = texture2D(uDetail, vDuv / 3100.0 + 0.37).r;
        float macro = mix(0.86, 1.14, mA * 0.55 + mB * 0.45);
        diffuseColor.rgb *= mix(macro, 1.0, vExtra.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 0.98, 0.92), (mB - 0.5) * 0.6 * (1.0 - vExtra.x));`)
      .replace('#include <normal_fragment_maps>', `
        vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        float nfade = 1.0 - smoothstep(150.0, 1400.0, vDist);
        mapN.xy *= normalScale * nfade;
        if (vExtra.x > 0.5) {
          vec2 w1 = texture2D(normalMap, vDuv / 31.0 + vec2(uTime * 0.011, uTime * 0.006)).xy * 2.0 - 1.0;
          vec2 w2 = texture2D(normalMap, vDuv / 87.0 - vec2(uTime * 0.007, uTime * 0.012)).xy * 2.0 - 1.0;
          mapN = vec3((w1 + w2) * 0.22 * (0.3 + 0.7 * nfade), 1.0);
        }
        normal = normalize( tbn * mapN );`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.12, vExtra.x);')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float nightA = smoothstep(0.02, -0.18, dot(normalize(vWN), uASun));
        totalEmissiveRadiance += vec3(1.0, 0.72, 0.38) * vExtra.y * nightA * 0.9;`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        vec3 ratioA = clamp(vSunT / max(uSunTCam, vec3(0.03)), 0.0, 2.5);
        gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(1.0), ratioA, 0.9) * vExt + vInsc;`);
  };
  mat.customProgramCacheKey = () => 'terrainA';
  return mat;
}


// ---------------- terrain worker pool ----------------
/* global __WORKER_SRC__ */
const POOL = { workers: [], busy: 0, cb: new Map(), nextId: 1, ok: false };
(function initPool() {
  try {
    if (typeof Worker === 'undefined' || typeof __WORKER_SRC__ === 'undefined') return;
    const url = URL.createObjectURL(new Blob([__WORKER_SRC__], { type: 'text/javascript' }));
    const n = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 4) - 1));
    for (let i = 0; i < n; i++) {
      const w = new Worker(url);
      w.onmessage = (e) => { POOL.busy--; const f = POOL.cb.get(e.data.id); POOL.cb.delete(e.data.id); f && f(e.data); };
      w.onerror = () => { POOL.ok = false; };
      POOL.workers.push(w);
    }
    POOL.ok = true;
  } catch (e) { POOL.ok = false; }
})();
let rr = 0;
const PENDING = new Map(); // id -> {t, node}
function requestNode(msg, cb, node) {
  const id = POOL.nextId++;
  POOL.cb.set(id, (d) => { PENDING.delete(id); cb(d); });
  PENDING.set(id, { t: performance.now(), node });
  POOL.busy++;
  POOL.workers[rr++ % POOL.workers.length].postMessage({ ...msg, id });
}
// watchdog: if workers stop answering, fall back to main-thread generation
function checkPool() {
  if (!POOL.ok) return;
  const now = performance.now();
  for (const [, p] of PENDING) {
    if (now - p.t > 6000) {
      POOL.ok = false;
      for (const [, q] of PENDING) q.node.queued = false;
      PENDING.clear(); POOL.cb.clear(); POOL.busy = 0;
      for (const w of POOL.workers) w.terminate();
      return;
    }
  }
}
export function terrainPoolSize() { checkPool(); return POOL.ok ? POOL.workers.length : 0; }

// ---------------- Quadtree terrain ----------------
class QNode {
  constructor(qt, face, level, x0, y0, size, parent) {
    this.qt = qt; this.face = face; this.level = level; this.x0 = x0; this.y0 = y0; this.size = size; this.parent = parent;
    this.children = null; this.mesh = null; this.ready = false; this.queued = false; this.lastUsed = 0; this.alive = true;
    const c = cubeToSphere(face, x0 + size / 2, y0 + size / 2, { x: 0, y: 0, z: 0 });
    this.dir = c;
    this.worldSize = qt.body.R * Math.PI / 2 * (size / 2);
    this.center = { x: c.x * qt.body.R, y: c.y * qt.body.R, z: c.z * qt.body.R };
    this.angRad = (size / 2) * Math.PI / 4 * 1.5; // angular radius approx
  }
}

export class TerrainQT {
  constructor(body, pv) {
    this.body = body; this.pv = pv;
    this.group = new THREE.Group();
    this.material = terrainMaterial(pv);
    this.roots = [];
    for (let f = 0; f < 6; f++) this.roots.push(new QNode(this, f, 0, -1, -1, 2, null));
    this.queue = [];
    const faceM = body.R * Math.PI / 2;
    this.maxLevelBase = Math.max(4, Math.min(15, Math.round(Math.log2(faceM / N / 2.0))));
    this.maxLevel = this.maxLevelBase;
    this.frame = 0;
    this.nodeCount = 0;
    this.quality = 1.0;
    this.maxH = body.id === 'mars' ? 12000 : body.id === 'earth' ? 7000 : 6000;
  }

  build(node) {
    this.makeMesh(node, genNode(this.body.id, node.face, node.x0, node.y0, node.size));
  }
  request(node) {
    node.queued = true;
    requestNode({ body: this.body.id, face: node.face, x0: node.x0, y0: node.y0, size: node.size }, (d) => {
      node.queued = false;
      if (node.alive) this.makeMesh(node, d);
      this.pump();
    }, node);
  }
  setUltra(on) { this.maxLevel = this.maxLevelBase + (on ? 1 : 0); }
  pump() {
    const cap = terrainPoolSize() * 2;
    const want = this.wantList || [];
    for (const w of want) {
      if (POOL.busy >= cap) break;
      if (w.n.ready || w.n.queued || !w.n.alive) continue;
      this.request(w.n);
    }
  }
  makeMesh(node, d) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(d.nor, 3));
    g.setAttribute('color', new THREE.BufferAttribute(d.col, 3));
    g.setAttribute('extra', new THREE.BufferAttribute(d.ext, 2));
    g.setAttribute('uv', new THREE.BufferAttribute(d.duv, 2));
    g.setIndex(sharedIndex());
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), d.radius * 1.05 + 10);
    const mesh = new THREE.Mesh(g, this.material);
    mesh.receiveShadow = true;
    mesh.visible = false;
    this.group.add(mesh);
    node.center = { x: d.center[0], y: d.center[1], z: d.center[2] };
    node.mesh = mesh; node.ready = true; node.queued = false;
    node.radius = d.radius;
    this.nodeCount++;
  }

  disposeNode(n) {
    if (n.children) { for (const c of n.children) this.disposeNode(c); n.children = null; }
    if (n.mesh) { this.group.remove(n.mesh); n.mesh.geometry.dispose(); n.mesh = null; this.nodeCount--; }
    n.ready = false; n.alive = false;
  }

  // cam: camera position relative to body centre (double), budgetMs: generation time budget
  update(cam, camRelPlanet, budgetMs) {
    this.frame++;
    const R = this.body.R;
    const camR = Math.hypot(cam.x, cam.y, cam.z);
    const camDir = { x: cam.x / camR, y: cam.y / camR, z: cam.z / camR };
    const horizon = camR > R ? Math.acos(Math.min(1, R / camR)) : 0.4;
    const extraAng = Math.acos(Math.min(1, R / (R + this.maxH)));
    const visible = [];
    const want = [];
    const K = 1.0 * this.quality;
    const visit = (n) => {
      n.lastUsed = this.frame;
      // horizon cull
      const dotc = n.dir.x * camDir.x + n.dir.y * camDir.y + n.dir.z * camDir.z;
      const ang = Math.acos(Math.max(-1, Math.min(1, dotc)));
      if (camR > R * 1.0005 && ang - n.angRad > horizon + extraAng + 0.02) return;
      const dx = n.center.x - cam.x, dy = n.center.y - cam.y, dz = n.center.z - cam.z;
      const dist = Math.max(1, Math.hypot(dx, dy, dz) - (n.radius || n.worldSize * 0.75));
      const split = n.level < this.maxLevel && dist < n.worldSize * K;
      if (split) {
        if (!n.children) {
          const h = n.size / 2;
          n.children = [
            new QNode(this, n.face, n.level + 1, n.x0, n.y0, h, n), new QNode(this, n.face, n.level + 1, n.x0 + h, n.y0, h, n),
            new QNode(this, n.face, n.level + 1, n.x0, n.y0 + h, h, n), new QNode(this, n.face, n.level + 1, n.x0 + h, n.y0 + h, h, n),
          ];
        }
        const allReady = n.children.every((c) => c.ready);
        if (allReady) { for (const c of n.children) visit(c); return; }
        for (const c of n.children) if (!c.ready) want.push({ n: c, d: dist });
      } else if (n.children) {
        // merge after a while
        n.mergeAt = n.mergeAt || this.frame;
        if (this.frame - n.mergeAt > 90) { for (const c of n.children) this.disposeNode(c); n.children = null; n.mergeAt = 0; }
      }
      if (!split) n.mergeAt = n.mergeAt || this.frame; else n.mergeAt = 0;
      if (n.ready) visible.push(n);
      else want.push({ n, d: dist });
    };
    for (const r of this.roots) {
      if (!r.ready) this.build(r);
      visit(r);
    }
    // build wanted nodes nearest first
    want.sort((a, b) => a.d - b.d);
    if (terrainPoolSize() > 0) {
      this.wantList = want;
      this.pump();
    } else {
      const t0 = performance.now();
      for (const w of want) {
        if (w.n.ready) continue;
        this.build(w.n);
        if (performance.now() - t0 > budgetMs) break;
      }
    }
    // hide all, show visible
    for (const c of this.group.children) c.visible = false;
    for (const n of visible) {
      const m = n.mesh;
      m.visible = true;
      m.position.set(n.center.x + camRelPlanet.x, n.center.y + camRelPlanet.y, n.center.z + camRelPlanet.z);
    }
    this.pending = want.length;
    return visible.length;
  }

  // how complete is detail around the camera (for loading screens)
  busy() { return this.pending > 0; }
}

// ---------------- gas giant ----------------
const GAS_LOOK = {
  jupiter: { c: [[0.83, 0.72, 0.58], [0.62, 0.45, 0.32], [0.93, 0.88, 0.8], [0.7, 0.55, 0.42]], bands: 18, turb: 0.9, spot: [0.9, 0.42, 0.28] },
  saturn: { c: [[0.86, 0.78, 0.6], [0.75, 0.65, 0.46], [0.92, 0.86, 0.7], [0.8, 0.7, 0.52]], bands: 22, turb: 0.4, spot: null },
  uranus: { c: [[0.62, 0.85, 0.88], [0.58, 0.82, 0.86], [0.68, 0.88, 0.9], [0.6, 0.83, 0.87]], bands: 8, turb: 0.15, spot: null },
  neptune: { c: [[0.28, 0.45, 0.85], [0.22, 0.36, 0.75], [0.4, 0.58, 0.92], [0.25, 0.4, 0.8]], bands: 10, turb: 0.5, spot: [0.1, 0.16, 0.4] },
};

function gasMaterial(id, pv) {
  const L = GAS_LOOK[id];
  return new THREE.ShaderMaterial({
    uniforms: {
      uC0: { value: new THREE.Vector3(...L.c[0]) }, uC1: { value: new THREE.Vector3(...L.c[1]) }, uC2: { value: new THREE.Vector3(...L.c[2]) }, uC3: { value: new THREE.Vector3(...L.c[3]) },
      uBands: { value: L.bands }, uTurb: { value: L.turb }, uSpot: { value: new THREE.Vector3(...(L.spot || [0, 0, 0])) }, uHasSpot: { value: L.spot ? 1 : 0 },
      uSun: pv.sunDirU, uSunI: pv.sunIU, uTime: pv.timeU, uRing: { value: id === 'saturn' ? 1 : 0 },
    },
    vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 vP; varying vec3 vN; varying vec3 vV;\nvoid main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;\n#include <logdepthbuf_vertex>\n}`,
    fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\n${NOISE_GLSL}
      uniform vec3 uC0,uC1,uC2,uC3,uSpot,uSun; uniform float uBands,uTurb,uHasSpot,uSunI,uTime,uRing;
      varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 p = normalize(vP);
        float lat = p.y;
        float w = fbm3(p * vec3(2.0, 8.0, 2.0) + vec3(uTime * 0.00002, 0.0, 0.0), 5) * uTurb;
        float w2 = snoise(p * vec3(6.0, 30.0, 6.0)) * 0.15 * uTurb;
        float b = lat * uBands + w * 2.5 + w2;
        float s1 = sin(b), s2 = sin(b * 2.37 + 1.3);
        vec3 col = mix(uC0, uC1, smoothstep(-0.6, 0.6, s1));
        col = mix(col, uC2, smoothstep(0.55, 0.95, s2) * 0.7);
        col = mix(col, uC3, smoothstep(0.3, 0.9, snoise(p * 3.0 + w) ) * 0.35);
        // polar darkening
        col *= mix(1.0, 0.75, smoothstep(0.65, 0.98, abs(lat)));
        if (uHasSpot > 0.5) {
          vec3 sc = normalize(vec3(0.6, -0.36, 0.71));
          vec3 d = p - sc; d.y *= 2.2;
          float r = length(d);
          float swirl = snoise(p * 18.0 + vec3(r * 10.0)) * 0.3;
          col = mix(col, uSpot, smoothstep(0.17, 0.08, r + swirl * 0.04) * 0.85);
        }
        vec3 n = normalize(vN);
        float ndl = dot(n, uSun);
        float diff = smoothstep(-0.08, 0.5, ndl) * (0.4 + 0.6 * max(ndl, 0.0));
        float limb = pow(max(dot(n, normalize(vV)), 0.0), 0.35);
        vec3 c = col * diff * limb * uSunI;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function ringMaterial(id, pv, R) {
  return new THREE.ShaderMaterial({
    uniforms: { uSun: pv.sunDirU, uSunI: pv.sunIU, uPlanetPos: pv.planetPosU, uR: { value: R }, uIn: { value: id === 'saturn' ? 1.25 : 1.6 }, uOut: { value: id === 'saturn' ? 2.35 : 2.0 }, uFaint: { value: id === 'saturn' ? 1.0 : 0.25 } },
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
    vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 vW; varying vec2 vL;\nvoid main(){ vL = position.xy; vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;\n#include <logdepthbuf_vertex>\n}`,
    fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>
      uniform vec3 uSun, uPlanetPos; uniform float uSunI, uR, uIn, uOut, uFaint;
      varying vec3 vW; varying vec2 vL;
      float hash(float n){ return fract(sin(n)*43758.5453); }
      void main(){
        #include <logdepthbuf_fragment>
        float r = length(vL) / uR;
        if (r < uIn || r > uOut) discard;
        float x = (r - uIn) / (uOut - uIn);
        float d = 0.7 + 0.18 * sin(x * 61.0) * sin(x * 23.0 + 1.0) + 0.12 * sin(x * 9.0);
        d *= 0.8 + 0.2 * hash(floor(x * 140.0));
        d *= smoothstep(0.0, 0.05, x) * smoothstep(1.0, 0.92, x);
        d *= 1.0 - 0.9 * smoothstep(0.47, 0.49, x) * smoothstep(0.55, 0.53, x); // Cassini-like gap
        d *= 1.0 - 0.6 * smoothstep(0.82, 0.83, x) * smoothstep(0.86, 0.85, x);
        d *= uFaint;
        vec3 col = mix(vec3(0.78, 0.7, 0.58), vec3(0.95, 0.9, 0.8), hash(floor(x * 60.0)));
        // planet shadow
        vec3 p = vW - uPlanetPos;
        float tc = dot(-p, uSun);
        float sh = 1.0;
        if (tc > 0.0) { vec3 pc = p + uSun * tc; if (length(pc) < uR) sh = 0.12; }
        gl_FragColor = vec4(col * uSunI * sh * 0.8, d * 0.7);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function cloudMaterial(id, pv, opaque) {
  return new THREE.ShaderMaterial({
    uniforms: { uSun: pv.sunDirU, uSunI: pv.sunIU, uTime: pv.timeU, uOpaque: { value: opaque ? 1 : 0 }, uTint: { value: new THREE.Vector3(...(id === 'venus' ? [0.95, 0.85, 0.6] : id === 'titan' ? [0.85, 0.55, 0.22] : [1, 1, 1])) }, uInside: { value: 0 } },
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 vP; varying vec3 vN; varying vec3 vW;\nvoid main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;\n#include <logdepthbuf_vertex>\n}`,
    fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\n${NOISE_GLSL}
      uniform vec3 uSun, uTint; uniform float uSunI, uTime, uOpaque, uInside;
      varying vec3 vP; varying vec3 vN; varying vec3 vW;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 p = normalize(vP);
        float a;
        if (uOpaque > 0.5) {
          float w = fbm3(p * vec3(3.0, 9.0, 3.0) + vec3(uTime * 0.00001), 5);
          a = 0.97;
          vec3 col = uTint * (0.85 + 0.25 * w);
          float ndl = dot(normalize(vN), uSun);
          gl_FragColor = vec4(col * smoothstep(-0.1, 0.6, ndl) * uSunI, a);
        } else {
          vec3 q = p * 5.0 + vec3(uTime * 0.000004, 0.0, 0.0);
          float w = fbm3(q + fbm3(q * 0.7, 3) * 0.8, 6);
          float lat = abs(p.y);
          float cover = 0.27 + 0.12 * sin(lat * 9.0);
          a = smoothstep(cover, cover + 0.22, w) * 0.95;
          float fine = snoise(p * 260.0) * 0.08 + snoise(p * 1400.0) * 0.05;
          a = clamp(a + fine * a, 0.0, 1.0);
          float ndl = dot(normalize(vN), uSun);
          vec3 sunc = mix(vec3(1.0, 0.45, 0.2), vec3(1.0), smoothstep(-0.05, 0.35, ndl));
          vec3 col = sunc * smoothstep(-0.12, 0.25, ndl) * (0.85 + 0.15 * w);
          // from below: grazing fade
          if (uInside > 0.5) { a *= smoothstep(0.0, 0.25, abs(dot(normalize(vW), normalize(vN)))); col *= 0.8; }
          gl_FragColor = vec4(col * uSunI, a);
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function skyMaterial(pv) {
  return new THREE.ShaderMaterial({
    uniforms: { ...pv.atmoU, uSamples: { value: 10 } },
    transparent: true, depthWrite: false, side: THREE.BackSide,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 vW;\nvoid main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;\n#include <logdepthbuf_vertex>\n}`,
    fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\n${ATMO_PARS}
      uniform int uSamples;
      varying vec3 vW;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 rd = normalize(vW);
        vec3 T;
        vec3 c = aScatter(-uAPlanet, rd, 1e20, uSamples, T);
        float a = 1.0 - (T.r + T.g + T.b) / 3.0;
        gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function sunMaterial(pv) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: pv.timeU },
    vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 vP; varying vec3 vN; varying vec3 vV;\nvoid main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;\n#include <logdepthbuf_vertex>\n}`,
    fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\n${NOISE_GLSL}
      uniform float uTime; varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 p = normalize(vP);
        float g = fbm3(p * 40.0 + vec3(uTime * 0.0003), 4) * 0.5 + 0.5;
        float s = snoise(p * 6.0 + vec3(uTime * 0.00005));
        float mu = max(dot(normalize(vN), normalize(vV)), 0.0);
        float limb = pow(mu, 0.45);
        vec3 col = mix(vec3(1.0, 0.55, 0.2), vec3(1.0, 0.95, 0.85), limb) * (0.8 + 0.35 * g) * (1.0 - 0.2 * smoothstep(0.5, 0.9, s));
        gl_FragColor = vec4(col * 40.0, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,250,235,1)'); g.addColorStop(0.08, 'rgba(255,240,210,0.85)');
  g.addColorStop(0.25, 'rgba(255,200,140,0.25)'); g.addColorStop(0.6, 'rgba(255,170,110,0.05)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------------- Planet view ----------------
export class PlanetView {
  constructor(body, scene) {
    this.body = body;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.sunDirU = { value: new THREE.Vector3(1, 0, 0) };
    this.sunIU = { value: 3.0 };
    this.timeU = { value: 0 };
    this.planetPosU = { value: new THREE.Vector3() };
    this.sunTCamU = { value: new THREE.Vector3(1, 1, 1) };
    this.atmoU = atmoUniforms();
    this.atmoU.uAPlanet.value = this.planetPosU.value;
    this.atmoU.uASun.value = this.sunDirU.value;
    this.atmoU.uABetaR.value = new THREE.Vector3();
    this.atmoU.uABetaM.value = new THREE.Vector3();
    const A = body.atmo, L = ATMO_LOOK[body.id];
    if (A && L) {
      const HR = A.H, HM = A.H * L.hm;
      this.atmoU.uAR.value = body.R; this.atmoU.uARA.value = body.R + A.h;
      this.atmoU.uAHR.value = HR; this.atmoU.uAHM.value = HM;
      this.atmoU.uABetaR.value.set(L.tauR[0] / HR, L.tauR[1] / HR, L.tauR[2] / HR);
      this.atmoU.uABetaM.value.set(L.tauM[0] / HM, L.tauM[1] / HM, L.tauM[2] / HM);
      this.atmoU.uAMieG.value = L.g; this.atmoU.uAOn.value = 1;
    } else { this.atmoU.uAR.value = body.R; this.atmoU.uARA.value = body.R * 1.01; this.atmoU.uAHR.value = 1000; this.atmoU.uAHM.value = 1000; }

    if (body.type === 'rocky') {
      this.terrain = new TerrainQT(body, this);
      this.group.add(this.terrain.group);
    } else if (body.type === 'gas') {
      this.sphere = new THREE.Mesh(new THREE.SphereGeometry(body.R, 128, 64), gasMaterial(body.id, this));
      this.group.add(this.sphere);
      if (body.rings || body.id === 'uranus') {
        const g = new THREE.RingGeometry(body.R * 1.2, body.R * 2.4, 256, 1);
        this.ring = new THREE.Mesh(g, ringMaterial(body.id, this, body.R));
        this.ring.rotation.x = -Math.PI / 2 + (body.id === 'saturn' ? 0.45 : 1.45);
        this.group.add(this.ring);
      }
    } else if (body.type === 'star') {
      this.sphere = new THREE.Mesh(new THREE.SphereGeometry(body.R, 96, 48), sunMaterial(this));
      this.group.add(this.sphere);
      this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true, transparent: true }));
      this.group.add(this.glow);
    }
    if (A && L) {
      this.sky = new THREE.Mesh(new THREE.SphereGeometry(body.R + A.h, 96, 48), skyMaterial(this));
      this.sky.renderOrder = 5;
      this.group.add(this.sky);
    }
    if (body.id === 'earth' || body.id === 'venus' || body.id === 'titan') {
      const opaque = body.id !== 'earth';
      const h = body.id === 'earth' ? 7500 : body.atmo.h * 0.55;
      this.clouds = new THREE.Mesh(new THREE.SphereGeometry(body.R + h, 160, 80), cloudMaterial(body.id, this, opaque));
      this.clouds.renderOrder = 4;
      this.cloudH = h;
      this.group.add(this.clouds);
    }
  }

  // relPos: planet centre relative to camera (double vector); camRel: camera relative to planet centre
  update(relPos, sunDirFromPlanet, sunI, time, budgetMs, camRel, quality) {
    this.planetPosU.value.set(relPos.x, relPos.y, relPos.z);
    this.sunDirU.value.set(sunDirFromPlanet.x, sunDirFromPlanet.y, sunDirFromPlanet.z);
    this.sunIU.value = sunI;
    this.atmoU.uASunI.value = sunI * 7.5;
    this.timeU.value = time;
    const d = Math.hypot(relPos.x, relPos.y, relPos.z);
    // cull planets that would be sub-pixel (still keep the sun & gas giants as tiny spheres)
    const angular = this.body.R / Math.max(d, 1);
    this.group.visible = angular > 2e-5 || this.body.type === 'star';
    if (!this.group.visible) return;
    if (this.terrain) {
      this.terrain.quality = quality;
      this.terrain.group.position.set(0, 0, 0);
      this.terrain.update(camRel, relPos, angular > 0.002 ? budgetMs : budgetMs * 0.2);
    }
    if (this.sphere) this.sphere.position.set(relPos.x, relPos.y, relPos.z);
    if (this.ring) this.ring.position.set(relPos.x, relPos.y, relPos.z);
    if (this.sky) this.sky.position.set(relPos.x, relPos.y, relPos.z);
    if (this.clouds) {
      this.clouds.position.set(relPos.x, relPos.y, relPos.z);
      this.clouds.rotation.y = time * 2e-6;
      const camAlt = Math.hypot(camRel.x, camRel.y, camRel.z) - this.body.R;
      this.clouds.material.uniforms.uInside.value = camAlt < this.cloudH ? 1 : 0;
      if (this.body.id !== 'earth') this.clouds.visible = camAlt > this.cloudH;
    }
    if (this.glow) {
      this.glow.position.set(relPos.x, relPos.y, relPos.z);
      const s = Math.max(this.body.R * 9, d * 0.06);
      this.glow.scale.set(s, s, 1);
    }
  }
}
