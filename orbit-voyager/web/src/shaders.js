// Shared GLSL: simplex noise + single-scattering atmosphere.
export const NOISE_GLSL = /* glsl */`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm3(vec3 p, int oct){ float s=0.0,a=0.5; for(int i=0;i<8;i++){ if(i>=oct)break; s+=a*snoise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=0.5;} return s; }
`;

// Atmosphere uniforms are prefixed with uA. All positions are relative to the camera (camera at origin).
export const ATMO_PARS = /* glsl */`
uniform vec3 uAPlanet;   // planet centre relative to camera
uniform float uAR;       // planet radius
uniform float uARA;      // atmosphere top radius
uniform vec3 uABetaR;
uniform vec3 uABetaM;
uniform float uAHR;
uniform float uAHM;
uniform vec3 uASun;      // unit direction to the sun
uniform float uASunI;
uniform float uAMieG;
uniform float uAOn;

vec2 aSphere(vec3 ro, vec3 rd, float r){
  float tc = -dot(ro, rd);
  vec3 pc = ro + rd * tc;
  float d2 = dot(pc, pc);
  float r2 = r * r;
  if (d2 > r2) return vec2(1.0, -1.0);
  float th = sqrt(r2 - d2);
  return vec2(tc - th, tc + th);
}
vec3 aSunT(vec3 p){
  float r = length(p);
  vec3 up = p / r;
  float mu = dot(up, uASun);
  // planet shadow
  vec2 hit = aSphere(p, uASun, uAR * 0.998);
  if (hit.y > 0.0 && hit.x < hit.y) return vec3(0.0);
  float h = max(r - uAR, 0.0);
  float XR = r / uAHR, XM = r / uAHM;
  float m = max(mu, 0.0);
  float cR = sqrt(XR * 1.5708), cM = sqrt(XM * 1.5708);
  float chR = cR / ((cR - 1.0) * m + 1.0);
  float chM = cM / ((cM - 1.0) * m + 1.0);
  float odR = exp(-h / uAHR) * uAHR * chR;
  float odM = exp(-h / uAHM) * uAHM * chM;
  return exp(-(uABetaR * odR + uABetaM * 1.1 * odM));
}
// single scattering along ray, returns inscattered light; T = view transmittance
vec3 aScatter(vec3 ro, vec3 rd, float tMax, int N, out vec3 T){
  T = vec3(1.0);
  if (uAOn < 0.5) return vec3(0.0);
  vec2 ta = aSphere(ro, rd, uARA);
  if (ta.x > ta.y) return vec3(0.0);
  float t0 = max(ta.x, 0.0);
  float t1 = min(ta.y, tMax);
  vec2 tp = aSphere(ro, rd, uAR);
  if (tp.x < tp.y && tp.x > 0.0) t1 = min(t1, tp.x);
  if (t1 <= t0) return vec3(0.0);
  float ds = (t1 - t0) / float(N);
  float odR = 0.0, odM = 0.0;
  vec3 sR = vec3(0.0), sM = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= N) break;
    vec3 p = ro + rd * (t0 + (float(i) + 0.5) * ds);
    float h = max(length(p) - uAR, 0.0);
    float dR = exp(-h / uAHR) * ds;
    float dM = exp(-h / uAHM) * ds;
    odR += dR * 0.5; odM += dM * 0.5;
    vec3 Tv = exp(-(uABetaR * odR + uABetaM * 1.1 * odM));
    vec3 Ts = aSunT(p);
    sR += dR * Ts * Tv;
    sM += dM * Ts * Tv;
    odR += dR * 0.5; odM += dM * 0.5;
  }
  T = exp(-(uABetaR * odR + uABetaM * 1.1 * odM));
  float mu = dot(rd, uASun);
  float pR = 0.0597 * (1.0 + mu * mu);
  float g = uAMieG;
  float pM = 0.1194 * ((1.0 - g * g) * (1.0 + mu * mu)) / ((2.0 + g * g) * pow(max(1.0 + g * g - 2.0 * g * mu, 1e-4), 1.5));
  return uASunI * (sR * uABetaR * pR + sM * uABetaM * pM);
}
`;

// helper uniforms for JS
export function atmoUniforms() {
  return {
    uAPlanet: { value: null }, uAR: { value: 1 }, uARA: { value: 1 }, uABetaR: { value: null }, uABetaM: { value: null },
    uAHR: { value: 1 }, uAHM: { value: 1 }, uASun: { value: null }, uASunI: { value: 20 }, uAMieG: { value: 0.76 }, uAOn: { value: 0 },
  };
}
