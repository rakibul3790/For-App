// Smoke / fire / dust particles stored in body-relative double precision, rendered relative to camera.
import * as THREE from 'three';

const CAP = 2600;

export class Particles {
  constructor(scene) {
    this.n = 0;
    this.px = new Float64Array(CAP); this.py = new Float64Array(CAP); this.pz = new Float64Array(CAP);
    this.vx = new Float32Array(CAP); this.vy = new Float32Array(CAP); this.vz = new Float32Array(CAP);
    this.age = new Float32Array(CAP); this.life = new Float32Array(CAP);
    this.s0 = new Float32Array(CAP); this.s1 = new Float32Array(CAP);
    this.kind = new Uint8Array(CAP); this.drag = new Float32Array(CAP); this.rise = new Float32Array(CAP);
    this.body = null;
    const g = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(new Float32Array(CAP * 3), 3); this.aPos.setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.BufferAttribute(new Float32Array(CAP), 1); this.aSize.setUsage(THREE.DynamicDrawUsage);
    this.aCol = new THREE.BufferAttribute(new Float32Array(CAP * 4), 4); this.aCol.setUsage(THREE.DynamicDrawUsage);
    this.aEm = new THREE.BufferAttribute(new Float32Array(CAP), 1); this.aEm.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aPos); g.setAttribute('aSize', this.aSize); g.setAttribute('aCol', this.aCol); g.setAttribute('aEm', this.aEm);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 500 }, uSun: { value: new THREE.Vector3(1, 1, 1) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uAmb: { value: new THREE.Vector3(0.3, 0.3, 0.35) } },
      transparent: true, depthWrite: false,
      vertexShader: `#include <common>\n#include <logdepthbuf_pars_vertex>
        attribute float aSize; attribute vec4 aCol; attribute float aEm; uniform float uScale;
        varying vec4 vCol; varying float vEm; varying float vSeed;
        void main(){ vCol = aCol; vEm = aEm; vSeed = fract(float(gl_VertexID) * 0.618);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 900.0);
          #include <logdepthbuf_vertex>
        }`,
      fragmentShader: `#include <common>\n#include <logdepthbuf_pars_fragment>
        uniform vec3 uSun, uAmb; varying vec4 vCol; varying float vEm; varying float vSeed;
        void main(){
          #include <logdepthbuf_fragment>
          vec2 d = gl_PointCoord - 0.5;
          float r = length(d);
          float puff = 0.5 + 0.5 * sin(atan(d.y, d.x) * 5.0 + vSeed * 30.0) * 0.15;
          float a = smoothstep(0.5, 0.15, r + puff * 0.1);
          if (a <= 0.002) discard;
          float shade = 0.65 + 0.5 * (0.5 - d.y);
          vec3 lit = vCol.rgb * (uSun * shade * 0.9 + uAmb);
          vec3 c = mix(lit, vCol.rgb * 3.0, vEm);
          gl_FragColor = vec4(c, a * vCol.a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 15;
    scene.add(this.points);
  }

  clear() { this.n = 0; }

  emit(body, p, v, life, s0, s1, kind, drag = 0.6, rise = 0) {
    if (this.body !== body) { this.body = body; this.n = 0; }
    let i = this.n;
    if (i >= CAP) { i = Math.floor(Math.random() * CAP); } else this.n++;
    this.px[i] = p.x; this.py[i] = p.y; this.pz[i] = p.z;
    this.vx[i] = v.x; this.vy[i] = v.y; this.vz[i] = v.z;
    this.age[i] = 0; this.life[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.kind[i] = kind; this.drag[i] = drag; this.rise[i] = rise;
  }

  // camRel: camera position relative to body (doubles); upDir: function giving radial unit for rising smoke
  update(dt, camRel, sunCol, ambCol, sunDir, scale) {
    const n = this.n;
    let w = 0;
    const P = this.aPos.array, S = this.aSize.array, C = this.aCol.array, E = this.aEm.array;
    for (let i = 0; i < n; i++) {
      this.age[i] += dt;
      if (this.age[i] >= this.life[i]) continue;
      const k = Math.exp(-this.drag[i] * dt);
      this.vx[i] *= k; this.vy[i] *= k; this.vz[i] *= k;
      if (this.rise[i]) {
        const l = Math.hypot(this.px[i], this.py[i], this.pz[i]);
        this.vx[i] += this.px[i] / l * this.rise[i] * dt; this.vy[i] += this.py[i] / l * this.rise[i] * dt; this.vz[i] += this.pz[i] / l * this.rise[i] * dt;
      }
      this.px[i] += this.vx[i] * dt; this.py[i] += this.vy[i] * dt; this.pz[i] += this.vz[i] * dt;
      // compact
      if (w !== i) {
        this.px[w] = this.px[i]; this.py[w] = this.py[i]; this.pz[w] = this.pz[i];
        this.vx[w] = this.vx[i]; this.vy[w] = this.vy[i]; this.vz[w] = this.vz[i];
        this.age[w] = this.age[i]; this.life[w] = this.life[i]; this.s0[w] = this.s0[i]; this.s1[w] = this.s1[i];
        this.kind[w] = this.kind[i]; this.drag[w] = this.drag[i]; this.rise[w] = this.rise[i];
      }
      const t = this.age[w] / this.life[w];
      P[w * 3] = this.px[w] - camRel.x; P[w * 3 + 1] = this.py[w] - camRel.y; P[w * 3 + 2] = this.pz[w] - camRel.z;
      S[w] = this.s0[w] + (this.s1[w] - this.s0[w]) * Math.sqrt(t);
      const kd = this.kind[w];
      let r, g, b, a, em = 0;
      if (kd === 0) { r = g = b = 0.92; a = (1 - t) * Math.min(1, t * 8) * 0.55; } // white smoke/steam
      else if (kd === 1) { const f = Math.max(0, 1 - t * 2.5); r = 1; g = 0.55 + 0.35 * f; b = 0.2 + 0.5 * f; em = Math.max(0, 1 - t * 3); a = (1 - t) * 0.8; if (t > 0.3) { r = g = b = 0.72; } } // fire -> grey smoke
      else if (kd === 2) { r = 0.62; g = 0.52; b = 0.42; a = (1 - t) * Math.min(1, t * 5) * 0.5; } // dust
      else if (kd === 3) { r = 1; g = 0.5; b = 0.2; em = 1; a = (1 - t) * 0.7; } // plasma
      else { r = 0.3; g = 0.29; b = 0.27; a = (1 - t) * 0.55; } // dark smoke
      C[w * 4] = r; C[w * 4 + 1] = g; C[w * 4 + 2] = b; C[w * 4 + 3] = a; E[w] = em;
      w++;
    }
    this.n = w;
    this.points.geometry.setDrawRange(0, w);
    this.aPos.needsUpdate = true; this.aSize.needsUpdate = true; this.aCol.needsUpdate = true; this.aEm.needsUpdate = true;
    this.mat.uniforms.uSun.value.set(sunCol.r, sunCol.g, sunCol.b); this.mat.uniforms.uAmb.value.set(ambCol.r, ambCol.g, ambCol.b);
    this.mat.uniforms.uScale.value = scale;
  }
}
