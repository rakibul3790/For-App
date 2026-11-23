'use strict';
/* BlockLand — WebGL renderer: world, entities, particles, sky, clouds, overlays */
const cv=$('gl');
const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'})||cv.getContext('experimental-webgl');
function shader(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function program(vs,fs,attrs,unis){const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vs));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const o={p,a:{},u:{}};attrs.forEach(a=>o.a[a]=gl.getAttribLocation(p,a));unis.forEach(u=>o.u[u]=gl.getUniformLocation(p,u));return o}
let PW_,PC,PCL,atlasTex,cloudTex,dynBuf,lineBuf,skyBuf,entBuf;
function initGL(){
  PW_=program(
`attribute vec3 aPos;attribute vec2 aUV;attribute vec3 aL;uniform mat4 uMVP;uniform vec3 uCam;uniform vec2 uFogR;
varying vec2 vUV;varying vec3 vL;varying float vFog;
void main(){gl_Position=uMVP*vec4(aPos,1.0);vUV=aUV;vL=aL;float d=length(aPos-uCam);vFog=clamp((d-uFogR.x)/(uFogR.y-uFogR.x),0.0,1.0);}`,
`precision mediump float;uniform sampler2D uTex;uniform float uSun;uniform vec3 uFog;uniform float uAT;uniform vec3 uTint;uniform float uAlpha;uniform vec3 uAdd;
varying vec2 vUV;varying vec3 vL;varying float vFog;
float br(float f){return 0.55*f/(4.0-3.0*f)+0.45*f;}
void main(){vec4 c=texture2D(uTex,vUV);if(c.a<uAT)discard;
float s=br(clamp(vL.y,0.0,1.0))*uSun;float b=br(clamp(vL.z,0.0,1.0));
vec3 li=max(vec3(s),vec3(b)*vec3(1.0,0.9,0.74));li=max(li,vec3(0.035));
vec3 col=c.rgb*vL.x*li*uTint+uAdd;col=mix(col,uFog,vFog*vFog);gl_FragColor=vec4(col,c.a*uAlpha);}`,
  ['aPos','aUV','aL'],['uMVP','uCam','uFogR','uTex','uSun','uFog','uAT','uTint','uAlpha','uAdd']);
  PC=program(`attribute vec3 aPos;uniform mat4 uMVP;void main(){gl_Position=uMVP*vec4(aPos,1.0);gl_PointSize=2.0;}`,
  `precision mediump float;uniform vec4 uColor;void main(){gl_FragColor=uColor;}`,['aPos'],['uMVP','uColor']);
  PCL=program(`attribute vec3 aPos;uniform mat4 uMVP;varying vec3 vW;void main(){vW=aPos;gl_Position=uMVP*vec4(aPos,1.0);}`,
  `precision mediump float;uniform sampler2D uTex;uniform vec2 uOff;uniform vec3 uCam;uniform float uFar;uniform vec3 uCol;varying vec3 vW;
void main(){vec4 t=texture2D(uTex,vW.xz/384.0+uOff);float d=length(vW.xz-uCam.xz)/uFar;float a=t.a*0.82*(1.0-smoothstep(0.45,1.0,d));if(a<0.01)discard;gl_FragColor=vec4(uCol,a);}`,
  ['aPos'],['uMVP','uTex','uOff','uCam','uFar','uCol']);
  atlasTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,atlasTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,aimg);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  cloudTex=gl.createTexture();
  {const n=32,R=mulberry32(77),g=new Float32Array(n*n);for(let i=0;i<n*n;i++)g[i]=R();
   const im=new ImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)s+=g[((y+dy+n)%n)*n+((x+dx+n)%n)];
     const o=(y*n+x)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=s/9>.56?255:0}
   gl.bindTexture(gl.TEXTURE_2D,cloudTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT)}
  dynBuf=gl.createBuffer();lineBuf=gl.createBuffer();skyBuf=gl.createBuffer();entBuf=gl.createBuffer();
}
const STARS=(()=>{const R=mulberry32(9),a=[];for(let i=0;i<260;i++){const u=R()*2-1,t=R()*Math.PI*2,r=Math.sqrt(1-u*u);a.push(r*Math.cos(t),u,r*Math.sin(t))}return a})();
function bindW(buf){gl.bindBuffer(gl.ARRAY_BUFFER,buf);const A=PW_.a;
  gl.enableVertexAttribArray(A.aPos);gl.vertexAttribPointer(A.aPos,3,gl.FLOAT,false,32,0);
  gl.enableVertexAttribArray(A.aUV);gl.vertexAttribPointer(A.aUV,2,gl.FLOAT,false,32,12);
  gl.enableVertexAttribArray(A.aL);gl.vertexAttribPointer(A.aL,3,gl.FLOAT,false,32,20)}
function unbindW(){const A=PW_.a;gl.disableVertexAttribArray(A.aPos);gl.disableVertexAttribArray(A.aUV);gl.disableVertexAttribArray(A.aL)}
function drawPC(arr,mode,count,color){gl.useProgram(PC.p);gl.bindBuffer(gl.ARRAY_BUFFER,lineBuf);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(PC.a.aPos);gl.vertexAttribPointer(PC.a.aPos,3,gl.FLOAT,false,12,0);gl.uniform4fv(PC.u.uColor,color);gl.drawArrays(mode,0,count);gl.disableVertexAttribArray(PC.a.aPos)}

/* ---------- dynamic geometry builder (entities, items, overlays) ---------- */
let EB=new Float32Array(8*6*2000),EN=0;
function eReset(){EN=0}
function ePut(x,y,z,u,v,s,sk,bl){if(EN+8>EB.length){const n=new Float32Array(EB.length*2);n.set(EB);EB=n}EB[EN++]=x;EB[EN++]=y;EB[EN++]=z;EB[EN++]=u;EB[EN++]=v;EB[EN++]=s;EB[EN++]=sk;EB[EN++]=bl}
// affine 3x4 matrices: [m00,m01,m02,tx, m10,m11,m12,ty, m20,m21,m22,tz]
const MI=()=>[1,0,0,0,0,1,0,0,0,0,1,0];
function mMul(a,b){const o=new Array(12);for(let r=0;r<3;r++){for(let c=0;c<3;c++)o[r*4+c]=a[r*4]*b[c]+a[r*4+1]*b[4+c]+a[r*4+2]*b[8+c];o[r*4+3]=a[r*4]*b[3]+a[r*4+1]*b[7]+a[r*4+2]*b[11]+a[r*4+3]}return o}
const mT=(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z];
const mS=(s)=>[s,0,0,0,0,s,0,0,0,0,s,0];
const mRY=(a)=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,0,1,0,0,-s,0,c,0]};
const mRX=(a)=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,-s,0,0,s,c,0]};
const mRZ=(a)=>{const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,0,s,c,0,0,0,0,1,0]};
const mApply=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]];
/* cuboid in local space [x0..x1]x[y0..y1]x[z0..z1], tiles: array of 6 tile ids (FACES order) */
function eCube(m,x0,y0,z0,x1,y1,z1,tiles,sk,bl,uvr){
  for(let f=0;f<6;f++){const F=FACES[f],t=tiles[f];if(t<0)continue;const u0=(t%TPR)*TSZ,v0=Math.floor(t/TPR)*TSZ;
    const r=uvr||[0,0,1,1];
    for(const k of ORD0){const c=F.c[k];const p=mApply(m,c[0]?x1:x0,c[1]?y1:y0,c[2]?z1:z0);
      ePut(p[0],p[1],p[2],u0+(r[0]+UVK[k][0]*(r[2]-r[0]))*TSZ,v0+(r[1]+UVK[k][1]*(r[3]-r[1]))*TSZ,F.s,sk,bl)}}
}
function eBillboard(x,y,z,size,tile,sk,bl,r,u){const t=tile,u0=(t%TPR)*TSZ,v0=Math.floor(t/TPR)*TSZ;
  const C=[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,-1,0,1],[1,1,1,0],[-1,1,0,0]];
  for(const q of C)ePut(x+(r[0]*q[0]+u[0]*q[1])*size,y+(r[1]*q[0]+u[1]*q[1])*size,z+(r[2]*q[0]+u[2]*q[1])*size,u0+q[2]*TSZ,v0+q[3]*TSZ,1,sk,bl)}
function eFlush(){if(!EN)return;gl.bindBuffer(gl.ARRAY_BUFFER,entBuf);gl.bufferData(gl.ARRAY_BUFFER,EB.subarray(0,EN),gl.DYNAMIC_DRAW);bindW(entBuf);gl.drawArrays(gl.TRIANGLES,0,EN/8);EN=0}

/* ---------- main render ---------- */
let curW=0,curH=0;
const cam={e:[0,0,0],f:[0,0,-1],r:[1,0,0],u:[0,1,0],fov:70*Math.PI/180,asp:1};
function resize(){const dpr=Math.min(window.devicePixelRatio||1,2)*S.res;const w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr);
  if(w!==curW||h!==curH){cv.width=curW=w;cv.height=curH=h}if(typeof placeJoyHome==='function')placeJoyHome()}
function skyState(){
  const a=W.time*Math.PI*2,sh=Math.sin(a),day=clamp(sh*3+.35,0,1);
  const dc=[.49,.69,1],nc=[.02,.025,.07],sc=[.98,.56,.32];
  let c=[nc[0]+(dc[0]-nc[0])*day,nc[1]+(dc[1]-nc[1])*day,nc[2]+(dc[2]-nc[2])*day];
  const s=Math.max(0,1-Math.abs(sh)*3.2)*.55;c=[c[0]+(sc[0]-c[0])*s,c[1]+(sc[1]-c[1])*s,c[2]+(sc[2]-c[2])*s];
  return{c,sun:.14+.86*day,a,day}}
let shake=0;
function render(dt){
  resize();gl.viewport(0,0,curW,curH);
  const sk=skyState();let fog=sk.c.slice();
  const R=rd();let fogFar=R*16-2,fogNear=fogFar*.55;
  const bob=(S.bob&&P.ground&&!P.fly&&!P.dead)?Math.sin(P.walk*2.2)*.055:0;
  let eye=[P.x,P.y+(P.sneak?1.32:EYE)+bob,P.z];
  if(P.dead)eye[1]=P.y+.3;
  if(shake>0){shake=Math.max(0,shake-dt);eye=[eye[0]+rand(-.15,.15)*shake*4,eye[1]+rand(-.15,.15)*shake*4,eye[2]+rand(-.15,.15)*shake*4]}
  const eyeWater=P.eyeWater;
  if(eyeWater){fog=[.06*sk.sun,.16*sk.sun,.42*sk.sun];fogNear=0;fogFar=14}
  gl.clearColor(fog[0],fog[1],fog[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const f=lookVec(),asp=curW/curH,far=Math.max(R*16*1.5+40,200);
  const proj=perspective(cam.fov,asp,.06,far),V=viewM(eye,f,[0,1,0]),mvp=mul4(proj,V.m);
  cam.e=eye;cam.f=f;cam.r=V.r;cam.u=V.u;cam.asp=asp;
  const FP=planes(mvp);
  // sky: stars, sun, moon
  gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(PC.p);gl.uniformMatrix4fv(PC.u.uMVP,false,mvp);
  if(!eyeWater){const D=far*.7;
    if(sk.day<.6){const st=new Float32Array(STARS.length);for(let i=0;i<STARS.length;i+=3){st[i]=eye[0]+STARS[i]*D;st[i+1]=eye[1]+STARS[i+1]*D;st[i+2]=eye[2]+STARS[i+2]*D}
      drawPC(st,gl.POINTS,STARS.length/3,[1,1,1,(1-sk.day/.6)*.9])}
    const disc=(dir,size,col)=>{const up=Math.abs(dir[1])>.95?[1,0,0]:[0,1,0];let ax=[dir[1]*up[2]-dir[2]*up[1],dir[2]*up[0]-dir[0]*up[2],dir[0]*up[1]-dir[1]*up[0]];let l=Math.hypot(...ax);ax=ax.map(v=>v/l*size);
      let ay=[dir[1]*ax[2]-dir[2]*ax[1],dir[2]*ax[0]-dir[0]*ax[2],dir[0]*ax[1]-dir[1]*ax[0]];l=Math.hypot(...ay);ay=ay.map(v=>v/l*size);
      const c=[eye[0]+dir[0]*D,eye[1]+dir[1]*D,eye[2]+dir[2]*D],pt=(a,b)=>[c[0]+ax[0]*a+ay[0]*b,c[1]+ax[1]*a+ay[1]*b,c[2]+ax[2]*a+ay[2]*b];
      drawPC(new Float32Array([...pt(-1,-1),...pt(1,-1),...pt(1,1),...pt(-1,-1),...pt(1,1),...pt(-1,1)]),gl.TRIANGLES,6,col)};
    const sd=[Math.cos(sk.a),Math.sin(sk.a),.25],sl=Math.hypot(...sd),sdir=sd.map(v=>v/sl);
    if(sdir[1]>-.2){disc(sdir,D*.11,[1,.93,.6,.22]);disc(sdir,D*.07,[1,.97,.78,1])}
    const md=sdir.map(v=>-v);if(md[1]>-.2)disc(md,D*.055,[.88,.91,1,1]);
  }
  gl.disable(gl.BLEND);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
  // world
  gl.useProgram(PW_.p);const U=PW_.u;
  gl.uniformMatrix4fv(U.uMVP,false,mvp);gl.uniform3fv(U.uCam,eye);gl.uniform2f(U.uFogR,fogNear,fogFar);
  gl.uniform1f(U.uSun,eyeWater?sk.sun*.7:sk.sun);gl.uniform3fv(U.uFog,fog);gl.uniform1f(U.uAT,.5);gl.uniform1f(U.uAlpha,1);
  const baseTint=eyeWater?[.55,.75,1]:[1,1,1];gl.uniform3fv(U.uTint,baseTint);gl.uniform3f(U.uAdd,0,0,0);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atlasTex);gl.uniform1i(U.uTex,0);
  const vis=[];
  for(const c of chunks.values()){if(!c.meshed)continue;const x0=c.cx*16,z0=c.cz*16;if(!boxIn(FP,x0,0,z0,x0+16,CH,z0+16))continue;vis.push(c);if(c.n){bindW(c.vb);gl.drawArrays(gl.TRIANGLES,0,c.n)}}
  // entities
  gl.disable(gl.CULL_FACE);
  drawEntities(V,FP,baseTint);
  // particles
  eReset();for(const p of parts){const l=getLight(Math.floor(p.x),Math.floor(p.y),Math.floor(p.z));const t=p.t,u0=(t%TPR)*TSZ+p.ou/AW,v0=Math.floor(t/TPR)*TSZ+p.ov/AW,us=4/AW,s=p.s||.08;
    const C=[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,-1,0,1],[1,1,1,0],[-1,1,0,0]];
    for(const q of C)ePut(p.x+(V.r[0]*q[0]+V.u[0]*q[1])*s,p.y+(V.r[1]*q[0]+V.u[1]*q[1])*s,p.z+(V.r[2]*q[0]+V.u[2]*q[1])*s,u0+q[2]*us,v0+q[3]*us,p.sh||.95,l[0]/15,l[1]/15)}
  eFlush();
  // crack overlay
  if(brk&&brk.prog>0){const st=Math.min(9,Math.floor(brk.prog*10)),t=TILES['destroy'+st],e=.003,bh=COLH[getB(brk.x,brk.y,brk.z)]||1;
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(U.uAT,.01);
    eReset();eCube(MI(),brk.x-e,brk.y-e,brk.z-e,brk.x+1+e,brk.y+bh+e,brk.z+1+e,[t,t,t,t,t,t],1,1);eFlush();
    gl.depthMask(true);gl.disable(gl.BLEND);gl.uniform1f(U.uAT,.5)}
  unbindW();
  // selection outline
  if(hover&&hover.b!==undefined){const e=.004,bh=(COLH[hover.b]||1),x0=hover.x-e,y0=hover.y-e,z0=hover.z-e,x1=hover.x+1+e,y1=hover.y+bh+e,z1=hover.z+1+e;
    const L=[x0,y0,z0,x1,y0,z0,x1,y0,z0,x1,y0,z1,x1,y0,z1,x0,y0,z1,x0,y0,z1,x0,y0,z0,x0,y1,z0,x1,y1,z0,x1,y1,z0,x1,y1,z1,x1,y1,z1,x0,y1,z1,x0,y1,z1,x0,y1,z0,
      x0,y0,z0,x0,y1,z0,x1,y0,z0,x1,y1,z0,x1,y0,z1,x1,y1,z1,x0,y0,z1,x0,y1,z1];
    gl.uniformMatrix4fv(PC.u.uMVP,false,mvp);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(PC.p);gl.uniformMatrix4fv(PC.u.uMVP,false,mvp);gl.lineWidth(2);drawPC(new Float32Array(L),gl.LINES,24,[0,0,0,.75]);gl.disable(gl.BLEND)}
  // water
  gl.useProgram(PW_.p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(U.uAT,.01);
  vis.sort((a,b)=>((b.cx*16+8-eye[0])**2+(b.cz*16+8-eye[2])**2)-((a.cx*16+8-eye[0])**2+(a.cz*16+8-eye[2])**2));
  for(const c of vis){if(c.wn){bindW(c.wb);gl.drawArrays(gl.TRIANGLES,0,c.wn)}}
  unbindW();
  // clouds
  if(S.clouds&&!eyeWater){const cy=CH+22,ext=far*.95;const v=new Float32Array([eye[0]-ext,cy,eye[2]-ext,eye[0]+ext,cy,eye[2]-ext,eye[0]+ext,cy,eye[2]+ext,eye[0]-ext,cy,eye[2]-ext,eye[0]+ext,cy,eye[2]+ext,eye[0]-ext,cy,eye[2]+ext]);
    gl.useProgram(PCL.p);gl.uniformMatrix4fv(PCL.u.uMVP,false,mvp);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,cloudTex);gl.uniform1i(PCL.u.uTex,0);
    gl.uniform2f(PCL.u.uOff,(performance.now()/1000)*.0025,0);gl.uniform3fv(PCL.u.uCam,eye);gl.uniform1f(PCL.u.uFar,ext);const cl=.35+.65*sk.day;gl.uniform3f(PCL.u.uCol,cl,cl,cl*1.02);
    gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);gl.bufferData(gl.ARRAY_BUFFER,v,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(PCL.a.aPos);gl.vertexAttribPointer(PCL.a.aPos,3,gl.FLOAT,false,12,0);
    gl.drawArrays(gl.TRIANGLES,0,6);gl.disableVertexAttribArray(PCL.a.aPos)}
  gl.depthMask(true);gl.disable(gl.BLEND);
}
