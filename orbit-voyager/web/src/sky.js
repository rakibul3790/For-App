// Star field + Milky Way, always centred on the camera (infinitely far).
import * as THREE from 'three';
import { NOISE_GLSL } from './shaders.js';

const GAL_POLE = new THREE.Vector3(0.35, 0.82, -0.45).normalize();
const GAL_CENTER = new THREE.Vector3(0.88, -0.1, 0.46).normalize();

export class Sky {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.renderOrder = -10;
    scene.add(this.group);
    this.fade = { value: 1 };
    // stars
    const n = 9000;
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
    let s = 12345;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      // bias toward galactic plane
      do { v.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1); } while (v.lengthSq() > 1 || v.lengthSq() < 0.01);
      v.normalize();
      if (rnd() < 0.45) { const d = v.dot(GAL_POLE); v.addScaledVector(GAL_POLE, -d * 0.85).normalize(); }
      const R = 1e12;
      pos[i * 3] = v.x * R; pos[i * 3 + 1] = v.y * R; pos[i * 3 + 2] = v.z * R;
      const mag = Math.pow(rnd(), 3.2); // few bright stars
      size[i] = 1.0 + mag * 4.5;
      const t = rnd();
      let c;
      if (t < 0.12) c = [0.62, 0.72, 1.0]; else if (t < 0.35) c = [0.85, 0.9, 1.0]; else if (t < 0.7) c = [1.0, 0.98, 0.92]; else if (t < 0.9) c = [1.0, 0.85, 0.65]; else c = [1.0, 0.68, 0.48];
      const b = 0.35 + mag * 2.2;
      col[i * 3] = c[0] * b; col[i * 3 + 1] = c[1] * b; col[i * 3 + 2] = c[2] * b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(size, 1));
    this.starMat = new THREE.ShaderMaterial({
      uniforms: { uFade: this.fade, uPR: { value: 1 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nattribute float size; attribute vec3 color; varying vec3 vC; uniform float uPR;\nvoid main(){ vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; gl_PointSize = size * uPR;\n#include <logdepthbuf_vertex>\n}`,
      fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\nvarying vec3 vC; uniform float uFade;\nvoid main(){\n#include <logdepthbuf_fragment>\n vec2 d = gl_PointCoord - 0.5; float r = length(d); float a = smoothstep(0.5, 0.0, r); a = a * a; gl_FragColor = vec4(vC * a * uFade, 1.0);\n}`,
    });
    this.stars = new THREE.Points(g, this.starMat);
    this.stars.frustumCulled = false;
    this.group.add(this.stars);
    // milky way + faint nebulae on a sphere
    this.mwMat = new THREE.ShaderMaterial({
      uniforms: { uFade: this.fade, uPole: { value: GAL_POLE }, uCenter: { value: GAL_CENTER } },
      side: THREE.BackSide, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 vD;\nvoid main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);\n#include <logdepthbuf_vertex>\n}`,
      fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>\n${NOISE_GLSL}
        uniform float uFade; uniform vec3 uPole, uCenter; varying vec3 vD;
        void main(){
          #include <logdepthbuf_fragment>
          vec3 d = normalize(vD);
          float lat = dot(d, uPole);
          float band = exp(-lat * lat / 0.018);
          float core = pow(max(dot(d, uCenter), 0.0), 6.0);
          float n = fbm3(d * 6.0, 5) * 0.5 + 0.5;
          float dust = smoothstep(0.35, 0.75, fbm3(d * 11.0 + 3.0, 4) * 0.5 + 0.5) * exp(-lat * lat / 0.002);
          float I = band * (0.35 + 0.65 * n) * (1.0 + core * 2.5) * (1.0 - dust * 0.75);
          vec3 c = mix(vec3(0.75, 0.8, 1.0), vec3(1.0, 0.86, 0.68), core + 0.3) * I * 0.055;
          // faint coloured nebulae
          float neb = smoothstep(0.55, 0.9, fbm3(d * 2.5 + 11.0, 4) * 0.5 + 0.5);
          c += vec3(0.5, 0.15, 0.35) * neb * 0.012 + vec3(0.1, 0.25, 0.5) * smoothstep(0.6, 0.95, fbm3(d * 3.1 - 5.0, 3) * 0.5 + 0.5) * 0.01;
          gl_FragColor = vec4(c * uFade, 1.0);
        }`,
    });
    this.mw = new THREE.Mesh(new THREE.SphereGeometry(1.2e12, 64, 32), this.mwMat);
    this.mw.frustumCulled = false;
    this.group.add(this.mw);
    this.stars.renderOrder = -9; this.mw.renderOrder = -10;
    // distant galaxies
    const galTex = (seed, tilt) => {
      const c = document.createElement('canvas'); c.width = c.height = 256;
      const x = c.getContext('2d'); x.translate(128, 128); x.scale(1, tilt);
      const core = x.createRadialGradient(0, 0, 0, 0, 0, 40); core.addColorStop(0, 'rgba(255,240,215,1)'); core.addColorStop(1, 'rgba(255,220,180,0)');
      x.fillStyle = core; x.beginPath(); x.arc(0, 0, 40, 0, 7); x.fill();
      let s2 = seed;
      const r2 = () => { s2 = (s2 * 16807) % 2147483647; return s2 / 2147483647; };
      for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 700; i++) {
        const tt = r2(); const a = arm * Math.PI + tt * 4.2; const rr = 10 + tt * 105;
        const px = Math.cos(a) * rr + (r2() - 0.5) * 16 * (1 - tt * 0.5), py = Math.sin(a) * rr + (r2() - 0.5) * 16;
        x.fillStyle = r2() < 0.25 ? `rgba(160,190,255,${0.5 * (1 - tt)})` : `rgba(255,230,200,${0.35 * (1 - tt)})`;
        x.fillRect(px, py, 2, 2);
      }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    };
    const gals = [[new THREE.Vector3(-0.5, 0.42, -0.75), 0.035, 0.38, 3], [new THREE.Vector3(0.6, -0.55, 0.58), 0.02, 0.8, 11], [new THREE.Vector3(-0.2, -0.8, 0.55), 0.014, 0.5, 23], [new THREE.Vector3(0.75, 0.6, -0.2), 0.012, 0.9, 37]];
    this.galMats = [];
    for (const [dir, size, tilt, seed] of gals) {
      const m = new THREE.SpriteMaterial({ map: galTex(seed, tilt), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.85, rotation: seed });
      const sp = new THREE.Sprite(m);
      const R = 1e12; dir.normalize();
      sp.position.copy(dir.multiplyScalar(R)); sp.scale.set(R * size, R * size, 1);
      sp.renderOrder = -9; this.group.add(sp); this.galMats.push(m);
    }
  }
  setPixelRatio(pr) { this.starMat.uniforms.uPR.value = pr; }
  update() { for (const m of this.galMats || []) m.opacity = 0.85 * this.fade.value; }
}
