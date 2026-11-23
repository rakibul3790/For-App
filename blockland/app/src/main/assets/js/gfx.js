'use strict';
/* BlockLand — WebGL renderer: atmospheric sky & space, world, water, entities, hand, rain, clouds, overlays */
const cv=$('gl');
const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'})||cv.getContext('experimental-webgl');
function shader(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function program(vs,fs,attrs,unis){const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vs));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const o={p,a:{},u:{}};attrs.forEach(a=>o.a[a]=gl.getAttribLocation(p,a));unis.forEach(u=>o.u[u]=gl.getUniformLocation(p,u));return o}
let PW_,PC,PCL,PSKY,atlasTex,cloudTex,dynBuf,lineBuf,skyBuf,entBuf,triBuf;
const HP='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
const SKY_FS=HP+`
uniform vec3 uR,uU,uF,uSun,uZen,uHor;uniform vec2 uTan;uniform float uDay,uSpace,uStars,uTime,uAlt,uRain,uDim;uniform vec2 uOff;
varying vec2 vP;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+1.7;a*=.5;}return s;}
vec3 galaxy(vec3 d,vec3 c,vec3 ax,float size,float arms,vec3 col,float tilt){
 float cd=dot(d,c);if(cd<.9)return vec3(0.);vec3 t1=normalize(cross(c,ax)),t2=cross(c,t1);
 vec2 q=vec2(dot(d,t1),dot(d,t2))/size;q.y*=tilt;float r=length(q);if(r>1.4)return vec3(0.);
 float th=atan(q.y,q.x);float sp=.5+.5*sin(arms*th-log(r+.03)*4.5);
 float n=vn(vec3(q*9.,1.));float disk=exp(-r*3.)*(.25+.75*pow(sp,2.5))*(.6+.6*n);
 return col*disk*.9+vec3(1.,.93,.8)*exp(-r*r*55.)*1.6;}
vec3 planetSaturn(vec3 d,vec3 c,float rad){
 vec3 t1=normalize(cross(c,vec3(0.,1.,0.))),t2=cross(c,t1);vec2 q=vec2(dot(d,t1),dot(d,t2))/rad;if(dot(d,c)<0.)return vec3(-1.);
 float r=length(q);vec3 col=vec3(-1.);
 vec2 rq=vec2(q.x*cos(.35)-q.y*sin(.35),q.x*sin(.35)+q.y*cos(.35));float er=length(vec2(rq.x,rq.y*3.4));
 bool ringF=er>1.35&&er<2.3&&rq.y<0.;bool ringB=er>1.35&&er<2.3&&rq.y>=0.;
 vec3 ringC=vec3(.85,.75,.58)*(.55+.45*sin(er*38.))*smoothstep(1.35,1.45,er)*(1.-smoothstep(2.15,2.3,er));
 if(ringB&&r>1.)col=ringC;
 if(r<1.){float z=sqrt(1.-r*r);vec3 n=normalize(q.x*t1+q.y*t2+z*(-c));float li=max(dot(n,uSun),0.)*.9+.06;
  float band=.5+.5*sin(q.y*16.+vn(vec3(q*6.,2.))*3.);col=mix(vec3(.85,.7,.45),vec3(.95,.85,.65),band)*li;}
 if(ringF)col=ringC;return col;}
void main(){
 vec3 d=normalize(uF+vP.x*uTan.x*uR+vP.y*uTan.y*uU);
 float h=d.y;
 vec3 sky=mix(uHor,uZen,pow(clamp(h,0.,1.),.5));
 if(h<0.)sky=mix(uHor,uHor*.82,clamp(-h*4.,0.,1.));
 float sd=max(dot(d,uSun),0.);float sunUp=smoothstep(-.18,.05,uSun.y);
 float sunset=clamp(1.-abs(uSun.y)*3.5,0.,1.)*(1.-uSpace)*(1.-uRain*.8);
 sky+=vec3(1.,.42,.12)*pow(sd,5.)*sunset*.85*(1.-clamp(h*2.5,0.,1.));
 sky+=vec3(1.,.8,.55)*pow(sd,48.)*.45*sunUp*(1.-uRain);
 sky*=1.-uSpace;
 if(uStars>.01){
  vec3 col=vec3(0.);float a=uTime;vec3 s2=vec3(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a),d.z);
  vec3 g=s2*170.;vec3 id=floor(g);float hs=h31(id);
  if(hs>.982){vec3 fp=fract(g)-.5;float st=pow(max(0.,1.-length(fp)*2.3),2.5);vec3 sc=mix(vec3(1.,.78,.55),vec3(.68,.8,1.),h31(id+7.));col+=sc*st*(.5+.9*h31(id+3.))*(.75+.25*sin(uTime*300.+hs*90.));}
  if(h31(floor(s2*400.))>.992)col+=vec3(.55);
  vec3 bn=normalize(vec3(.35,.25,.9));float band=exp(-pow(dot(s2,bn),2.)*14.);
  float mw=fbm(s2*4.2),dust=fbm(s2*8.5+3.);
  col+=band*(vec3(.45,.5,.8)*mw*1.1+vec3(1.,.82,.65)*pow(mw,3.)*1.6)*(1.-smoothstep(.45,.68,dust)*.8);
  float n1=fbm(s2*2.1+11.),n2=fbm(s2*2.9-5.),n3=fbm(s2*3.7+23.);
  col+=vec3(.7,.12,.5)*smoothstep(.56,.86,n1)*.55+vec3(.08,.38,.62)*smoothstep(.58,.9,n2)*.5+vec3(.9,.45,.1)*smoothstep(.64,.92,n3)*.25;
  col+=galaxy(s2,normalize(vec3(-.5,.55,-.67)),vec3(.2,1.,.1),.17,2.,vec3(.65,.72,1.),2.2);
  col+=galaxy(s2,normalize(vec3(.72,.32,.6)),vec3(1.,.3,.2),.1,2.,vec3(1.,.72,.55),1.4);
  col+=galaxy(s2,normalize(vec3(.12,-.45,.88)),vec3(0.,1.,.5),.12,3.,vec3(.85,.6,1.),3.);
  col+=galaxy(s2,normalize(vec3(-.8,-.2,.55)),vec3(.3,.9,0.),.08,2.,vec3(.6,1.,.9),1.8);
  sky+=col*uStars*(1.-uRain);
  if(uSpace>.01){vec3 ps=planetSaturn(d,normalize(vec3(-.6,.25,.75)),.06);if(ps.x>=0.)sky=mix(sky,ps,uSpace);}
 }
 float sunR=.026;if(sd>cos(sunR))sky=mix(sky,vec3(1.,.97,.86)*1.6,(1.-uRain*.7)*smoothstep(-.12,0.,uSun.y));
 sky+=vec3(1.,.9,.7)*pow(sd,900.)*1.5*(1.-uRain);
 sky+=vec3(1.,.95,.85)*pow(sd,12.)*uSpace*.35;
 vec3 md=-uSun;float mdd=dot(d,md);
 if(mdd>cos(.03)){vec3 t1=normalize(cross(md,vec3(0.001,1.,0.))),t2=cross(md,t1);vec2 q=vec2(dot(d,t1),dot(d,t2))/.03;
  float cr=fbm(vec3(q*3.,5.));float lit=.75+.25*cr-smoothstep(.55,.7,vn(vec3(q*5.,9.)))*.25;sky=mix(sky,vec3(.92,.93,.98)*lit,(1.-uRain*.8)*smoothstep(-.1,.05,md.y)*(1.-sunUp*.6));}
 sky+=vec3(.6,.7,.9)*pow(max(mdd,0.),300.)*.25*(1.-uDay);
 if(uSpace>.01){float Rp=6000.;vec3 o=vec3(0.,Rp+uAlt,0.);float b=dot(o,d),c=dot(o,o)-Rp*Rp,disc=b*b-c;
  if(disc>0.&&-b-sqrt(disc)>0.){float t=-b-sqrt(disc);vec3 p=o+d*t,n=normalize(p);vec3 sp=n*6.+vec3(uOff.x,0.,uOff.y);
   float land=fbm(sp*1.3),cl=fbm(sp*2.6+vec3(uTime*.6,0.,0.));
   vec3 sc=land>.52?mix(vec3(.25,.45,.18),vec3(.55,.48,.32),smoothstep(.55,.7,land)):mix(vec3(.02,.12,.35),vec3(.05,.25,.5),smoothstep(.35,.52,land));
   if(land>.68)sc=vec3(.9);sc=mix(sc,vec3(1.),smoothstep(.55,.72,cl)*.9);
   float li=max(dot(n,uSun),0.);vec3 surf=sc*(li*.95+.03);
   float haze=1.-exp(-t/(uAlt*1.2+300.));surf=mix(surf,vec3(.45,.65,1.)*(li*.9+.05),clamp(haze*.75,0.,1.));
   sky=mix(sky,surf,uSpace);}
  else{float dm=sqrt(max(dot(o,o)-b*b,0.));if(b<0.){float g2=exp(-max(dm-Rp,0.)/(Rp*.0035));float day2=clamp(dot(normalize(o+d*(-b)),uSun)+.35,0.,1.);sky+=vec3(.3,.55,1.)*g2*day2*uSpace*.75;}}
 }
 gl_FragColor=vec4(sky*uDim,1.);
}`;
function initGL(){
  PW_=program(
`attribute vec3 aPos;attribute vec2 aUV;attribute vec3 aL;uniform mat4 uMVP;uniform vec3 uCam;uniform vec2 uFogR;uniform float uTime,uWind;
varying vec2 vUV;varying vec3 vL;varying float vFog;varying vec3 vW;
void main(){vec3 p=aPos;float sh=aL.x;
 if(sh>3.5){sh-=4.;float w=sin(uTime*1.7+p.x*.6+p.z*.8)*.022*uWind;p.x+=w;p.z+=w*.7;}
 else if(sh>1.5){sh-=2.;p.x+=sin(uTime*2.3+p.x*1.3+p.z*.9)*.075*uWind;p.z+=cos(uTime*1.9+p.z*1.1+p.x*.4)*.055*uWind;}
 gl_Position=uMVP*vec4(p,1.0);vUV=aUV;vL=vec3(sh,aL.y,aL.z);vW=p;float d=length(p-uCam);vFog=clamp((d-uFogR.x)/(uFogR.y-uFogR.x),0.0,1.0);}`,
HP+`uniform sampler2D uTex;uniform float uSun;uniform vec3 uFog;uniform float uAT;uniform vec3 uTint;uniform float uAlpha;uniform vec3 uAdd;uniform float uLiq,uTime;uniform vec3 uCam,uSunDir;
varying vec2 vUV;varying vec3 vL;varying float vFog;varying vec3 vW;
float br(float f){return .55*f/(4.-3.*f)+.45*f;}
void main(){vec4 c=texture2D(uTex,vUV);if(c.a<uAT)discard;
float s=br(clamp(vL.y,0.,1.))*uSun;float b=br(clamp(vL.z,0.,1.));
vec3 li=max(vec3(s)*vec3(1.,1.,1.02),vec3(b)*vec3(1.,.88,.7));li=max(li,vec3(.03));
vec3 col=c.rgb*vL.x*li*uTint+uAdd;float a=c.a*uAlpha;
if(uLiq>.5){
 if(c.a>.97){col*=1.+.18*sin(uTime*1.6+vW.x*1.3+vW.z*.9);col=max(col,c.rgb*.85);}
 else{float wv=sin(vW.x*2.1+uTime*1.8)*sin(vW.z*1.7-uTime*1.4);col*=.92+.1*wv;
  if(vL.x>.99){vec3 v=normalize(uCam-vW);vec3 n=normalize(vec3(sin(vW.x*1.7+uTime*1.3)*.07,1.,cos(vW.z*1.9+uTime*1.1)*.07));
   float fr=pow(1.-max(dot(v,n),0.),3.);col=mix(col,uFog*1.05,fr*.55);a=mix(a,.95,fr);
   float sp=pow(max(dot(reflect(-uSunDir,n),v),0.),90.)*uSun*clamp(vL.y*1.2-.2,0.,1.);col+=vec3(1.,.95,.8)*sp*1.4;a=max(a,sp);}}}
col=mix(col,uFog,vFog*vFog);gl_FragColor=vec4(col,a);}`,
  ['aPos','aUV','aL'],['uMVP','uCam','uFogR','uTex','uSun','uFog','uAT','uTint','uAlpha','uAdd','uLiq','uTime','uWind','uSunDir']);
  PC=program(`attribute vec3 aPos;uniform mat4 uMVP;void main(){gl_Position=uMVP*vec4(aPos,1.0);gl_PointSize=2.0;}`,
  `precision mediump float;uniform vec4 uColor;void main(){gl_FragColor=uColor;}`,['aPos'],['uMVP','uColor']);
  PCL=program(`attribute vec3 aPos;uniform mat4 uMVP;varying vec3 vW;void main(){vW=aPos;gl_Position=uMVP*vec4(aPos,1.0);}`,
  `precision mediump float;uniform sampler2D uTex;uniform vec2 uOff;uniform vec3 uCam;uniform float uFar,uA;uniform vec3 uCol;varying vec3 vW;
void main(){vec4 t=texture2D(uTex,vW.xz/384.0+uOff);float d=length(vW.xz-uCam.xz)/uFar;float a=t.a*0.82*uA*(1.0-smoothstep(0.45,1.0,d));if(a<0.01)discard;gl_FragColor=vec4(uCol,a);}`,
  ['aPos'],['uMVP','uTex','uOff','uCam','uFar','uCol','uA']);
  PSKY=program(`attribute vec2 aP;varying vec2 vP;void main(){vP=aP;gl_Position=vec4(aP,0.9999,1.0);}`,SKY_FS,['aP'],
    ['uR','uU','uF','uSun','uZen','uHor','uTan','uDay','uSpace','uStars','uTime','uAlt','uRain','uOff','uDim']);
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
  triBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,triBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
}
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
const MI=()=>[1,0,0,0,0,1,0,0,0,0,1,0];
function mMul(a,b){const o=new Array(12);for(let r=0;r<3;r++){for(let c=0;c<3;c++)o[r*4+c]=a[r*4]*b[c]+a[r*4+1]*b[4+c]+a[r*4+2]*b[8+c];o[r*4+3]=a[r*4]*b[3]+a[r*4+1]*b[7]+a[r*4+2]*b[11]+a[r*4+3]}return o}
const mT=(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z];
const mS=(s)=>[s,0,0,0,0,s,0,0,0,0,s,0];
const mRY=(a)=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,0,1,0,0,-s,0,c,0]};
const mRX=(a)=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,-s,0,0,s,c,0]};
const mRZ=(a)=>{const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,0,s,c,0,0,0,0,1,0]};
const mApply=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]];
function eCube(m,x0,y0,z0,x1,y1,z1,tiles,sk,bl,uvr){
  for(let f=0;f<6;f++){const F=FACES[f],t=tiles[f];if(t<0)continue;const u0=(t%TPR)*TSZ,v0=Math.floor(t/TPR)*TSZ;const r=uvr||[0,0,1,1];
    for(const k of ORD0){const c=F.c[k];const p=mApply(m,c[0]?x1:x0,c[1]?y1:y0,c[2]?z1:z0);
      ePut(p[0],p[1],p[2],u0+(r[0]+UVK[k][0]*(r[2]-r[0]))*TSZ,v0+(r[1]+UVK[k][1]*(r[3]-r[1]))*TSZ,F.s,sk,bl)}}}
function eFlush(){if(!EN)return;gl.bindBuffer(gl.ARRAY_BUFFER,entBuf);gl.bufferData(gl.ARRAY_BUFFER,EB.subarray(0,EN),gl.DYNAMIC_DRAW);bindW(entBuf);gl.drawArrays(gl.TRIANGLES,0,EN/8);EN=0}

/* ---------- weather (rain / snow) particles ---------- */
const drops=[];
function updateRain(dt,eye){
  const want=W&&W.rainLevel>.02&&S.weather?Math.floor(420*W.rainLevel):0;
  while(drops.length>want)drops.pop();
  for(let i=0;i<want;i++){
    if(i>=drops.length)drops.push({x:0,y:-999,z:0,gy:0,snow:false,desert:false});
    const d=drops[i];d.y-=(d.snow?3:16)*dt;if(d.snow)d.x+=Math.sin(d.y*1.3+i)*dt*.6;
    if(d.y<d.gy){if(d.y>-500&&!d.snow&&!d.desert&&Math.random()<.3)parts.push({x:d.x,y:d.gy+.05,z:d.z,vx:rand(-.5,.5),vy:rand(1,2),vz:rand(-.5,.5),life:.15,t:TILES.water,ou:2,ov:2,g:14,s:.03,sh:1});
      const a=Math.random()*6.283,r=Math.sqrt(Math.random())*16;d.x=eye[0]+Math.cos(a)*r;d.z=eye[2]+Math.sin(a)*r;
      let top=CH-1;const bx=Math.floor(d.x),bz=Math.floor(d.z);while(top>0&&!SKYB[getB(bx,top,bz)])top--;d.gy=top+1;
      d.y=Math.max(d.gy,eye[1]+rand(4,14));terrain(bx,bz);d.snow=tB===BIO_SNOW;d.desert=tB===BIO_DESERT}
  }
}

/* ---------- main render ---------- */
let curW=0,curH=0,shake=0,skyNow=null,skyVis=1;
const cam={e:[0,0,0],f:[0,0,-1],r:[1,0,0],u:[0,1,0],fov:70*Math.PI/180,asp:1};
function resize(){const dpr=Math.min(window.devicePixelRatio||1,2)*S.res;const w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr);
  if(w!==curW||h!==curH){cv.width=curW=w;cv.height=curH=h}if(typeof placeJoyHome==='function')placeJoyHome()}
function mix3(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function skyState(){
  const a=W.time*Math.PI*2,sh=Math.sin(a),day=clamp(sh*3+.35,0,1),rain=W.rainLevel||0;
  let zen=mix3([.008,.012,.035],[.22,.46,.92],day),hor=mix3([.03,.04,.09],[.62,.78,1],day);
  const s=Math.max(0,1-Math.abs(sh)*3.2)*.6;hor=mix3(hor,[1,.55,.3],s);zen=mix3(zen,[.3,.3,.55],s*.4);
  const g=.42*day+.03;zen=mix3(zen,[g*.9,g*.92,g],rain*.85);hor=mix3(hor,[g,g,g*1.02],rain*.85);
  return{zen,hor,c:hor,sun:(.14+.86*day)*(1-rain*.4),a,day}}
function render(dt){
  resize();gl.viewport(0,0,curW,curH);
  const sk=skyState();skyNow=sk;
  const R=rd();let fogFar=R*16-2,fogNear=fogFar*.55;if(W.rainLevel>0){fogFar*=1-W.rainLevel*.35;fogNear*=1-W.rainLevel*.6}
  const bob=(S.bob&&P.ground&&!P.fly&&!P.dead&&S.view===0)?Math.sin(P.walk*2.2)*.055:0;
  const head=[P.x,P.y+(P.sneak?1.32:EYE)+bob,P.z];if(P.dead)head[1]=P.y+.3;
  const look=lookVec();let f=look,eye=head.slice();
  if(S.view>0&&!P.dead){const dir=S.view===1?f.map(v=>-v):f;let dist=4;for(let t=.3;t<=4;t+=.1){const p=[head[0]+dir[0]*t,head[1]+dir[1]*t,head[2]+dir[2]*t];if(OPQ[getB(Math.floor(p[0]),Math.floor(p[1]),Math.floor(p[2]))]){dist=Math.max(.2,t-.3);break}}
    eye=[head[0]+dir[0]*dist,head[1]+dir[1]*dist,head[2]+dir[2]*dist];if(S.view===2)f=f.map(v=>-v)}
  if(shake>0){shake=Math.max(0,shake-dt);eye=[eye[0]+rand(-.15,.15)*shake*4,eye[1]+rand(-.15,.15)*shake*4,eye[2]+rand(-.15,.15)*shake*4]}
  const eyeLava=getB(Math.floor(eye[0]),Math.floor(eye[1]),Math.floor(eye[2]))===B.LAVA,eyeWater=P.eyeWater&&!eyeLava&&S.view===0;
  const space=clamp((eye[1]-140)/360,0,1);
  const el=getLight(Math.floor(eye[0]),Math.floor(eye[1]),Math.floor(eye[2]))[0]/15;skyVis+=(el-skyVis)*Math.min(1,dt*1.5);
  const dim=eye[1]<SEA+18?clamp(skyVis*1.25,0,1):1;
  let fog=sk.hor.map(v=>v*(1-space)*dim);
  if(eyeWater){fog=[.05*sk.sun,.15*sk.sun,.4*sk.sun];fogNear=0;fogFar=14}
  if(eyeLava){fog=[.9,.3,.05];fogNear=0;fogFar=2.5}
  const asp=curW/curH,far=Math.max(R*16*1.5+40,200),t=performance.now()/1000;
  const proj=perspective(cam.fov,asp,.06,far),V=viewM(eye,f,[0,1,0]),mvp=mul4(proj,V.m);
  // aiming always uses the player's own eyes and look direction
  const Vp=viewM(head,look,[0,1,0]);cam.e=head;cam.f=look;cam.r=Vp.r;cam.u=Vp.u;cam.asp=asp;cam.mvp=mvp;cam.eye=eye;
  const FP=planes(mvp);
  const sdv=[Math.cos(sk.a),Math.sin(sk.a),.25],sl=Math.hypot(...sdv),sunDir=sdv.map(v=>v/sl);
  updateRain(dt,eye);
  // sky
  gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);
  if(eyeWater||eyeLava){gl.clearColor(fog[0],fog[1],fog[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
  else{gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(PSKY.p);const U2=PSKY.u,th=Math.tan(cam.fov/2);
    gl.uniform3fv(U2.uR,V.r);gl.uniform3fv(U2.uU,V.u);gl.uniform3fv(U2.uF,f);gl.uniform2f(U2.uTan,th*asp,th);gl.uniform3fv(U2.uSun,sunDir);
    gl.uniform3fv(U2.uZen,sk.zen);gl.uniform3fv(U2.uHor,sk.hor);gl.uniform1f(U2.uDay,sk.day);gl.uniform1f(U2.uSpace,space);
    gl.uniform1f(U2.uStars,Math.max(clamp(1-sk.day*1.5,0,1)*.95,space));gl.uniform1f(U2.uTime,W.time*6.283*.5+t*.0004);gl.uniform1f(U2.uAlt,Math.max(1,eye[1]-SEA));gl.uniform1f(U2.uRain,W.rainLevel*(1-space));
    gl.uniform2f(U2.uOff,P.x/6000,P.z/6000);gl.uniform1f(U2.uDim,dim);
    gl.bindBuffer(gl.ARRAY_BUFFER,triBuf);gl.enableVertexAttribArray(PSKY.a.aP);gl.vertexAttribPointer(PSKY.a.aP,2,gl.FLOAT,false,8,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(PSKY.a.aP)}
  gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
  const terrainVisible=eye[1]<92+fogFar;
  gl.useProgram(PW_.p);const U=PW_.u;
  gl.uniformMatrix4fv(U.uMVP,false,mvp);gl.uniform3fv(U.uCam,eye);gl.uniform2f(U.uFogR,fogNear,fogFar);
  gl.uniform1f(U.uSun,eyeWater?sk.sun*.7:sk.sun);gl.uniform3fv(U.uFog,fog);gl.uniform1f(U.uAT,.5);gl.uniform1f(U.uAlpha,1);
  gl.uniform1f(U.uTime,t);gl.uniform1f(U.uWind,1+W.rainLevel*1.5);gl.uniform3fv(U.uSunDir,sunDir);gl.uniform1f(U.uLiq,0);
  const baseTint=eyeWater?[.55,.75,1]:[1,1,1];gl.uniform3fv(U.uTint,baseTint);gl.uniform3f(U.uAdd,0,0,0);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atlasTex);gl.uniform1i(U.uTex,0);
  const vis=[];
  if(terrainVisible)for(const c of chunks.values()){if(!c.meshed)continue;const x0=c.cx*16,z0=c.cz*16;if(!boxIn(FP,x0,0,z0,x0+16,CH,z0+16))continue;vis.push(c);if(c.n){bindW(c.vb);gl.drawArrays(gl.TRIANGLES,0,c.n)}}
  gl.disable(gl.CULL_FACE);
  if(terrainVisible){
    drawEntities(V,FP,baseTint);
    if(S.view>0&&!P.dead&&!spectator()){eReset();buildPlayer();eFlush()}
    eReset();for(const p of parts){const l=getLight(Math.floor(p.x),Math.floor(p.y),Math.floor(p.z));const tt=p.t,u0=(tt%TPR)*TSZ+p.ou/AW,v0=Math.floor(tt/TPR)*TSZ+p.ov/AW,us=4/AW,s=p.s||.08;
      const C=[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,-1,0,1],[1,1,1,0],[-1,1,0,0]];
      for(const q of C)ePut(p.x+(V.r[0]*q[0]+V.u[0]*q[1])*s,p.y+(V.r[1]*q[0]+V.u[1]*q[1])*s,p.z+(V.r[2]*q[0]+V.u[2]*q[1])*s,u0+q[2]*us,v0+q[3]*us,p.sh||.95,l[0]/15,l[1]/15)}
    eFlush();
    if(brk&&brk.prog>0){const st=Math.min(9,Math.floor(brk.prog*10)),tl=TILES['destroy'+st],e=.003,bh=COLH[getB(brk.x,brk.y,brk.z)]||1;
      gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(U.uAT,.01);
      eReset();eCube(MI(),brk.x-e,brk.y-e,brk.z-e,brk.x+1+e,brk.y+bh+e,brk.z+1+e,[tl,tl,tl,tl,tl,tl],1,1);eFlush();
      gl.depthMask(true);gl.disable(gl.BLEND);gl.uniform1f(U.uAT,.5)}
  }
  unbindW();
  if(hover&&hover.b!==undefined){const e=.004,bh=(COLH[hover.b]||1),x0=hover.x-e,y0=hover.y-e,z0=hover.z-e,x1=hover.x+1+e,y1=hover.y+bh+e,z1=hover.z+1+e;
    const L=[x0,y0,z0,x1,y0,z0,x1,y0,z0,x1,y0,z1,x1,y0,z1,x0,y0,z1,x0,y0,z1,x0,y0,z0,x0,y1,z0,x1,y1,z0,x1,y1,z0,x1,y1,z1,x1,y1,z1,x0,y1,z1,x0,y1,z1,x0,y1,z0,
      x0,y0,z0,x0,y1,z0,x1,y0,z0,x1,y1,z0,x1,y0,z1,x1,y1,z1,x0,y0,z1,x0,y1,z1];
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(PC.p);gl.uniformMatrix4fv(PC.u.uMVP,false,mvp);gl.lineWidth(2);drawPC(new Float32Array(L),gl.LINES,24,[0,0,0,.75]);gl.disable(gl.BLEND)}
  gl.useProgram(PW_.p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(U.uAT,.01);gl.uniform1f(U.uLiq,1);
  vis.sort((a,b)=>((b.cx*16+8-eye[0])**2+(b.cz*16+8-eye[2])**2)-((a.cx*16+8-eye[0])**2+(a.cz*16+8-eye[2])**2));
  for(const c of vis){if(c.wn){bindW(c.wb);gl.drawArrays(gl.TRIANGLES,0,c.wn)}}
  gl.uniform1f(U.uLiq,0);unbindW();
  if(drops.length&&!eyeWater&&terrainVisible){const arr=new Float32Array(drops.length*6);let n=0,snow=0;for(const d of drops){if(d.y<-500||d.desert)continue;if(d.snow)snow++;const len=d.snow?.08:.55;arr[n++]=d.x;arr[n++]=d.y;arr[n++]=d.z;arr[n++]=d.x+(d.snow?.06:.03);arr[n++]=d.y+len;arr[n++]=d.z}
    if(n){const sn=snow>drops.length/2;gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(PC.p);gl.uniformMatrix4fv(PC.u.uMVP,false,mvp);gl.lineWidth(sn?3:1.5);
      drawPC(arr.subarray(0,n),gl.LINES,n/3,sn?[1,1,1,.8*sk.sun+.15]:[.65,.72,.9,.42*sk.sun+.12])}}
  const cloudA=clamp(1-(eye[1]-130)/60,0,1)*(1-W.rainLevel*.3);
  if(S.clouds&&!eyeWater&&cloudA>0){const cy=CH+22,ext=far*.95;const v=new Float32Array([eye[0]-ext,cy,eye[2]-ext,eye[0]+ext,cy,eye[2]-ext,eye[0]+ext,cy,eye[2]+ext,eye[0]-ext,cy,eye[2]-ext,eye[0]+ext,cy,eye[2]+ext,eye[0]-ext,cy,eye[2]+ext]);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(PCL.p);gl.uniformMatrix4fv(PCL.u.uMVP,false,mvp);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,cloudTex);gl.uniform1i(PCL.u.uTex,0);gl.uniform1f(PCL.u.uA,cloudA);
    gl.uniform2f(PCL.u.uOff,t*.0025,0);gl.uniform3fv(PCL.u.uCam,eye);gl.uniform1f(PCL.u.uFar,ext);const cl=(.1+.9*sk.day)*(1-W.rainLevel*.45)*dim;gl.uniform3f(PCL.u.uCol,cl,cl,cl*1.02);
    gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf);gl.bufferData(gl.ARRAY_BUFFER,v,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(PCL.a.aPos);gl.vertexAttribPointer(PCL.a.aPos,3,gl.FLOAT,false,12,0);
    gl.drawArrays(gl.TRIANGLES,0,6);gl.disableVertexAttribArray(PCL.a.aPos)}
  gl.disable(gl.BLEND);gl.depthMask(true);
  if(S.view===0&&S.hand&&!P.dead&&!spectator()&&state==='play')drawHand(asp,baseTint);
}
function drawHand(asp,tint){
  gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(PW_.p);const U=PW_.u;
  const proj=perspective(70*Math.PI/180,asp,.01,10);gl.uniformMatrix4fv(U.uMVP,false,proj);gl.uniform3f(U.uCam,0,0,0);gl.uniform2f(U.uFogR,1e4,2e4);gl.uniform3fv(U.uTint,tint);gl.uniform3f(U.uAdd,0,0,0);gl.uniform1f(U.uAT,.5);
  const lt=getLight(Math.floor(P.x),Math.floor(P.y+1.5),Math.floor(P.z)),sk=lt[0]/15,bl=lt[1]/15;
  const mv=Math.min(1,Math.hypot(P.vx,P.vz)/4.3)*(P.ground?1:0),bx=Math.sin(P.walk*1.1)*.025*mv,by=-Math.abs(Math.cos(P.walk*1.1))*.03*mv;
  const s=Math.sin(Math.min(1,P.swing)*Math.PI),s2=Math.sin(Math.sqrt(Math.min(1,P.swing))*Math.PI);
  const eat=eating>0?Math.sin(eating*18)*.02:0;
  eReset();
  const base=mMul(mT(.5+bx-s2*.18,-.36+by+s*.08+(eating>0?.1:0)+eat,-.7-s*.12),mRY(.12-s2*.35));
  const arm=mMul(mMul(base,mRX(1.45-s*.7)),mMul(mRZ(.18),mS(1/16)));
  const it=inv[sel];
  if(!it)eCube(arm,-2,-12,-2,2,2,2,pt('pl_arm'),sk,bl);
  else{const ti=itemTiles(it.id);
    if(ti.cube){const m=mMul(mMul(base,mT(-.08,-.1,-.25)),mMul(mRY(.75),mMul(mRX(.15),mS(.36))));eCube(m,-.5,-.5,-.5,.5,-.5+ti.h,.5,ti.t,sk,bl)}
    else{const m=mMul(mMul(base,mT(-.02,-.02,-.22)),mMul(mRY(-1.35),mMul(mRZ(.35),mS(.62))));eCube(m,-.5,-.5,-.01,.5,.5,.01,ti.t,sk,bl)}
    eCube(mMul(arm,mT(0,-3,4)),-2,-12,-2,2,-4,2,pt('pl_arm'),sk,bl)}
  eFlush();unbindW();
}
