'use strict';
/* BlockLand — shared helpers: random, hashing, noise, matrices, storage */
const $=id=>document.getElementById(id);
function loadJSON(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function saveJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rand=(a,b)=>a+Math.random()*(b-a);
const randi=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function hh(x,y,s){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return(h>>>0)/4294967296}
function hh3(x,y,z,s){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(z|0,-2048144789)+Math.imul(s|0,-1028477387)|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return(h>>>0)/4294967296}
const G3=[1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1];
function makeNoise(seed){
  const R=mulberry32(seed),p=new Uint8Array(256);for(let i=0;i<256;i++)p[i]=i;
  for(let i=255;i>0;i--){const j=Math.floor(R()*(i+1));const t=p[i];p[i]=p[j];p[j]=t}
  const perm=new Uint8Array(512),pm=new Uint8Array(512);for(let i=0;i<512;i++){perm[i]=p[i&255];pm[i]=perm[i]%12}
  const F2=.5*(Math.sqrt(3)-1),Gq=(3-Math.sqrt(3))/6,F3=1/3,Gc=1/6;
  function n2(xin,yin){
    const s=(xin+yin)*F2,i=Math.floor(xin+s),j=Math.floor(yin+s),t=(i+j)*Gq,x0=xin-(i-t),y0=yin-(j-t);
    const i1=x0>y0?1:0,j1=1-i1,x1=x0-i1+Gq,y1=y0-j1+Gq,x2=x0-1+2*Gq,y2=y0-1+2*Gq,ii=i&255,jj=j&255;let n=0,tt,g;
    tt=.5-x0*x0-y0*y0;if(tt>0){g=pm[ii+perm[jj]]*3;tt*=tt;n+=tt*tt*(G3[g]*x0+G3[g+1]*y0)}
    tt=.5-x1*x1-y1*y1;if(tt>0){g=pm[ii+i1+perm[jj+j1]]*3;tt*=tt;n+=tt*tt*(G3[g]*x1+G3[g+1]*y1)}
    tt=.5-x2*x2-y2*y2;if(tt>0){g=pm[ii+1+perm[jj+1]]*3;tt*=tt;n+=tt*tt*(G3[g]*x2+G3[g+1]*y2)}
    return 70*n;
  }
  function n3(xin,yin,zin){
    const s=(xin+yin+zin)*F3,i=Math.floor(xin+s),j=Math.floor(yin+s),k=Math.floor(zin+s),t=(i+j+k)*Gc;
    const x0=xin-(i-t),y0=yin-(j-t),z0=zin-(k-t);let i1,j1,k1,i2,j2,k2;
    if(x0>=y0){if(y0>=z0){i1=1;j1=0;k1=0;i2=1;j2=1;k2=0}else if(x0>=z0){i1=1;j1=0;k1=0;i2=1;j2=0;k2=1}else{i1=0;j1=0;k1=1;i2=1;j2=0;k2=1}}
    else{if(y0<z0){i1=0;j1=0;k1=1;i2=0;j2=1;k2=1}else if(x0<z0){i1=0;j1=1;k1=0;i2=0;j2=1;k2=1}else{i1=0;j1=1;k1=0;i2=1;j2=1;k2=0}}
    const x1=x0-i1+Gc,y1=y0-j1+Gc,z1=z0-k1+Gc,x2=x0-i2+2*Gc,y2=y0-j2+2*Gc,z2=z0-k2+2*Gc,x3=x0-1+3*Gc,y3=y0-1+3*Gc,z3=z0-1+3*Gc;
    const ii=i&255,jj=j&255,kk=k&255;let n=0,tt,g;
    tt=.6-x0*x0-y0*y0-z0*z0;if(tt>0){g=pm[ii+perm[jj+perm[kk]]]*3;tt*=tt;n+=tt*tt*(G3[g]*x0+G3[g+1]*y0+G3[g+2]*z0)}
    tt=.6-x1*x1-y1*y1-z1*z1;if(tt>0){g=pm[ii+i1+perm[jj+j1+perm[kk+k1]]]*3;tt*=tt;n+=tt*tt*(G3[g]*x1+G3[g+1]*y1+G3[g+2]*z1)}
    tt=.6-x2*x2-y2*y2-z2*z2;if(tt>0){g=pm[ii+i2+perm[jj+j2+perm[kk+k2]]]*3;tt*=tt;n+=tt*tt*(G3[g]*x2+G3[g+1]*y2+G3[g+2]*z2)}
    tt=.6-x3*x3-y3*y3-z3*z3;if(tt>0){g=pm[ii+1+perm[jj+1+perm[kk+1]]]*3;tt*=tt;n+=tt*tt*(G3[g]*x3+G3[g+1]*y3+G3[g+2]*z3)}
    return 32*n;
  }
  return {n2,n3};
}
/* ---------- matrices (column-major) ---------- */
function perspective(fy,asp,n,f){const t=1/Math.tan(fy/2),nf=1/(n-f);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(f+n)*nf,-1,0,0,2*f*n*nf,0])}
function mul4(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function viewM(e,f,up){let sx=f[1]*up[2]-f[2]*up[1],sy=f[2]*up[0]-f[0]*up[2],sz=f[0]*up[1]-f[1]*up[0];const l=Math.hypot(sx,sy,sz);sx/=l;sy/=l;sz/=l;
  const ux=sy*f[2]-sz*f[1],uy=sz*f[0]-sx*f[2],uz=sx*f[1]-sy*f[0];
  return{m:new Float32Array([sx,ux,-f[0],0,sy,uy,-f[1],0,sz,uz,-f[2],0,-(sx*e[0]+sy*e[1]+sz*e[2]),-(ux*e[0]+uy*e[1]+uz*e[2]),f[0]*e[0]+f[1]*e[1]+f[2]*e[2],1]),r:[sx,sy,sz],u:[ux,uy,uz]}}
function planes(m){const P=[];for(const [i,s] of [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]])P.push([m[3]+s*m[i],m[7]+s*m[4+i],m[11]+s*m[8+i],m[15]+s*m[12+i]]);return P}
function boxIn(P,x0,y0,z0,x1,y1,z1){for(const p of P){if(p[0]*(p[0]>0?x1:x0)+p[1]*(p[1]>0?y1:y0)+p[2]*(p[2]>0?z1:z0)+p[3]<0)return false}return true}
/* ray vs axis-aligned box: returns distance or -1 */
function rayBox(o,d,mn,mx){let t0=0,t1=1e9;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-9){if(o[i]<mn[i]||o[i]>mx[i])return -1;continue}
  let a=(mn[i]-o[i])/d[i],b=(mx[i]-o[i])/d[i];if(a>b){const t=a;a=b;b=t}if(a>t0)t0=a;if(b<t1)t1=b;if(t0>t1)return -1}return t0}
