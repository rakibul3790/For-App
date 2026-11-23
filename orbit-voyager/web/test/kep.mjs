import { kepler, elements, V } from '../src/orbit.js';
import { fixPeriapsis } from '../src/autopilot.js';
const mu = 3.81e11;
let r = {x:5.25e7, y:0, z:0}; let v = {x:-830, y:0, z:0};
v = fixPeriapsis(r, v, mu, 3.75e5);
console.log('el', elements(r,v,mu));
for (const dt of [1, 60, 300, 1000, 10000, 30000, 61000]) {
  const s = kepler(r, v, dt, mu);
  // numeric check
  let rr = V.copy(r), vv = V.copy(v); const h = Math.min(1, dt/1000);
  for (let t=0; t<dt-1e-9; t+=h){ const rn=V.len(rr); const a=V.scale(rr,-mu/rn**3); vv=V.addScaled(vv,a,h); rr=V.addScaled(rr,vv,h);} 
  console.log(dt, (V.len(s.r)/1e3).toFixed(1), (V.len(rr)/1e3).toFixed(1), V.len(s.v).toFixed(1));
}
