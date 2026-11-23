'use strict';
/* BlockLand — world: terrain generation, chunks, lighting, meshing, block update rules, random ticks */
const CS=16,CH=96,SEA=34,DAYLEN=1200;
let W=null,NZ=null,CZ=null;
const chunks=new Map();
const ck=(cx,cz)=>cx+','+cz;
function getChunk(cx,cz){return chunks.get(ck(cx,cz))}
function getB(x,y,z){if(y<0)return B.BEDROCK;if(y>=CH)return 0;const c=chunks.get(ck(x>>4,z>>4));if(!c||!c.gen)return 0;return c.data[(x&15)+((z&15)<<4)+(y<<8)]}
function chunkLoaded(x,z){const c=chunks.get(ck(x>>4,z>>4));return !!(c&&c.gen)}
function getLight(x,y,z){if(y>=CH)return[15,0];if(y<0)return[0,0];const c=chunks.get(ck(x>>4,z>>4));if(!c||!c.sky)return[15,0];const i=(x&15)+((z&15)<<4)+(y<<8);return[c.sky[i],c.blk[i]]}

/* ---------- terrain ---------- */
const BIO_PLAINS=0,BIO_FOREST=1,BIO_DESERT=2,BIO_SNOW=3;
let tH=0,tB=0;
function terrain(x,z){
  const c=NZ.n2(x*.0024,z*.0024);
  const e=NZ.n2(x*.009,z*.009)*.6+NZ.n2(x*.021,z*.021)*.28+NZ.n2(x*.05,z*.05)*.12;
  let m=NZ.n2(x*.0042+50,z*.0042+80);m=m>.05?(m-.05)*(m-.05)*1.1:0;
  let h=SEA+3+c*11+e*8+m*62;h=Math.max(6,Math.min(CH-14,Math.floor(h)));
  const t=NZ.n2(x*.0019+500,z*.0019-300),f=NZ.n2(x*.011-200,z*.011+100);
  let b=BIO_PLAINS;if(h>SEA+28)b=BIO_SNOW;else if(t>.32&&h>SEA+1)b=BIO_DESERT;else if(f>.12)b=BIO_FOREST;
  tH=h;tB=b;
}
function isCave(x,y,z){const a=CZ.n3(x*.042,y*.07,z*.042),b=CZ.n3(x*.042+41.3,y*.07+17.7,z*.042-23.1);return a*a+b*b<.011}
function treeShape(set,x,h,z,th,log,leaves,rnd){
  for(let ly=h+th-2;ly<=h+th+1;ly++){const rad=ly<=h+th-1?2:1;
    for(let dz=-rad;dz<=rad;dz++)for(let dx=-rad;dx<=rad;dx++){
      if(rad===2&&Math.abs(dx)===2&&Math.abs(dz)===2&&rnd(dx,ly,dz)<.6)continue;
      if(rad===1&&ly===h+th+1&&Math.abs(dx)+Math.abs(dz)===2)continue;
      set(x+dx,ly,z+dz,leaves,false)}}
  for(let i=1;i<=th;i++)set(x,h+i,z,log,true);
}
function genChunk(c){
  const d=c.data,bx=c.cx*CS,bz=c.cz*CS;const idx=(x,y,z)=>x+(z<<4)+(y<<8);
  const spots=[];
  if(W.type==='flat'){
    for(let z=0;z<16;z++)for(let x=0;x<16;x++){d[idx(x,0,z)]=B.BEDROCK;d[idx(x,1,z)]=B.DIRT;d[idx(x,2,z)]=B.DIRT;d[idx(x,3,z)]=B.DIRT;d[idx(x,4,z)]=B.GRASS;spots.push([x,5,z,BIO_PLAINS])}
  }else{
    const H=new Int16Array(400),BIO=new Uint8Array(400);
    for(let z=-2;z<18;z++)for(let x=-2;x<18;x++){terrain(bx+x,bz+z);H[(x+2)+(z+2)*20]=tH;BIO[(x+2)+(z+2)*20]=tB}
    const seed=W.seed;
    for(let z=0;z<16;z++)for(let x=0;x<16;x++){
      const h=H[(x+2)+(z+2)*20],b=BIO[(x+2)+(z+2)*20],wx=bx+x,wz=bz+z;
      const top=Math.max(h,SEA),shore=h<=SEA+1,caveTop=h<SEA+3?h-6:h;
      for(let y=0;y<=top;y++){
        let id;
        if(y===0)id=B.BEDROCK;
        else if(y<=3&&hh3(wx,y,wz,seed)<.55/y)id=B.BEDROCK;
        else if(y<h-3){id=B.STONE;const r=hh3(wx,y,wz,seed+7);
          if(y<70&&r<.011)id=B.COAL;else if(y<48&&r<.017)id=B.IRON;else if(y<26&&r<.0195)id=B.GOLD;else if(y<15&&r<.021)id=B.DIAMOND;}
        else if(y<h){if(b===BIO_DESERT)id=y<h-2?B.SANDSTONE:B.SAND;else if(shore)id=B.SAND;else id=B.DIRT;}
        else if(y===h){if(h<SEA)id=NZ.n2(wx*.06,wz*.06)>.25?B.GRAVEL:B.SAND;else if(shore||b===BIO_DESERT)id=B.SAND;else if(b===BIO_SNOW)id=B.SNOWGRASS;else id=B.GRASS;}
        else id=y<=SEA?B.WATER:0;
        if(id&&id!==B.WATER&&id!==B.BEDROCK&&y>4&&y<=caveTop&&isCave(wx,y,wz))id=y<=10?B.LAVA:0;
        d[idx(x,y,z)]=id;
      }
    }
    const setT=(x,y,z,id,force)=>{if(x<0||x>15||z<0||z>15||y<0||y>=CH)return;const i=idx(x,y,z);if(d[i]===0||d[i]===B.TALLGRASS||(force&&isLeaves(d[i])))d[i]=id};
    for(let z=-2;z<18;z++)for(let x=-2;x<18;x++){
      const h=H[(x+2)+(z+2)*20],b=BIO[(x+2)+(z+2)*20],wx=bx+x,wz=bz+z;
      if(h<=SEA+1||h>CH-14)continue;
      const r=hh(wx,wz,seed+101),inside=x>=0&&x<16&&z>=0&&z<16;
      if(inside&&d[idx(x,h,z)]===0)continue;
      if(b===BIO_DESERT){if(r<.006){const th=1+((hh(wx,wz,seed+5)*3)|0);for(let i=1;i<=th;i++)setT(x,h+i,z,B.CACTUS)}continue}
      const chance=b===BIO_FOREST?.034:b===BIO_SNOW?.012:.0055;
      if(r<chance){
        if(inside&&!(d[idx(x,h,z)]===B.GRASS||d[idx(x,h,z)]===B.SNOWGRASS))continue;
        const th=4+((hh(wx,wz,seed+1)*3)|0),birch=b===BIO_FOREST&&hh(wx,wz,seed+2)<.3;
        treeShape(setT,x,h,z,th,birch?B.BIRCH:B.LOG,birch?B.BIRCH_LEAVES:B.LEAVES,(a,b2,c2)=>hh3(wx+a,b2,wz+c2,seed+3));
        if(inside)d[idx(x,h,z)]=B.DIRT;
      }else if(inside&&d[idx(x,h,z)]===B.GRASS&&d[idx(x,h+1,z)]===0){
        const r2=hh(wx,wz,seed+202);
        if(b===BIO_PLAINS&&r>.9993)d[idx(x,h+1,z)]=hh(wx,wz,seed+9)<.5?B.PUMPKIN:B.MELON;
        else if(r2<(b===BIO_FOREST?.08:.14))d[idx(x,h+1,z)]=B.TALLGRASS;
        else if(r2<.148)d[idx(x,h+1,z)]=B.DANDELION;else if(r2<.155)d[idx(x,h+1,z)]=B.POPPY;
        if(d[idx(x,h+1,z)]===0||d[idx(x,h+1,z)]===B.TALLGRASS)spots.push([x,h+1,z,b]);
      }
    }
  }
  const ed=W.edits[ck(c.cx,c.cz)];
  if(ed)for(const k in ed)d[+k]=ed[k];
  c.gen=true;c.dirty=true;
  if(typeof onChunkGenerated==='function')onChunkGenerated(c,spots);
}

/* ---------- lighting + meshing ---------- */
const MG=15,RW=CS+2*MG,RA=RW*RW,RH=CH+2;
const REG=new Uint8Array(RA*RH),SLA=new Uint8Array(RA*RH),BLA=new Uint8Array(RA*RH),QU=new Int32Array(1<<19),QM=(1<<19)-1,TOPR=new Int16Array(RA);
function buildRegion(c){
  REG.fill(0);
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
    const n=getChunk(c.cx+dx,c.cz+dz);if(!n||!n.gen)continue;const d=n.data;
    const lx0=Math.max(0,-MG-dx*16),lx1=Math.min(15,RW-1-MG-dx*16),lz0=Math.max(0,-MG-dz*16),lz1=Math.min(15,RW-1-MG-dz*16);
    if(lx0>lx1||lz0>lz1)continue;
    for(let y=0;y<CH;y++)for(let lz=lz0;lz<=lz1;lz++){const s=(y<<8)+(lz<<4);REG.set(d.subarray(s+lx0,s+lx1+1),(y+1)*RA+(lz+dz*16+MG)*RW+(lx0+dx*16+MG))}
  }
  REG.fill(B.BEDROCK,0,RA);
}
function bfs(L,qh,qt){
  while(qh!==qt){const i=QU[qh];qh=(qh+1)&QM;const l=L[i];if(l<=1)continue;
    const ry=(i/RA)|0,rem=i-ry*RA,rz=(rem/RW)|0,rx=rem-rz*RW;
    for(let k=0;k<6;k++){let j;
      if(k===0){if(rx===0)continue;j=i-1}else if(k===1){if(rx===RW-1)continue;j=i+1}else if(k===2){if(rz===0)continue;j=i-RW}
      else if(k===3){if(rz===RW-1)continue;j=i+RW}else if(k===4){if(ry<=1)continue;j=i-RA}else{if(ry>=RH-1)continue;j=i+RA}
      const b=REG[j];if(OPQ[b])continue;const nl=l-1-(SKYB[b]?1:0);
      if(nl>L[j]){L[j]=nl;QU[qt]=j;qt=(qt+1)&QM}}}
}
function computeLight(){
  SLA.fill(0);BLA.fill(0);
  for(let col=0;col<RA;col++){let t=-1;for(let y=CH-1;y>=0;y--){if(SKYB[REG[(y+1)*RA+col]]){t=y;break}}TOPR[col]=t;for(let ry=t+2;ry<RH;ry++)SLA[ry*RA+col]=15}
  let qt=0;
  for(let rz=0;rz<RW;rz++)for(let rx=0;rx<RW;rx++){const col=rz*RW+rx,t=TOPR[col];let mt=t;
    if(rx>0)mt=Math.max(mt,TOPR[col-1]);if(rx<RW-1)mt=Math.max(mt,TOPR[col+1]);if(rz>0)mt=Math.max(mt,TOPR[col-RW]);if(rz<RW-1)mt=Math.max(mt,TOPR[col+RW]);
    for(let y=t+1;y<=Math.min(mt+1,CH-1);y++){QU[qt]=(y+1)*RA+col;qt=(qt+1)&QM}}
  bfs(SLA,0,qt);
  qt=0;
  for(let i=RA;i<RA*(RH-1);i++){const e=LIGHT[REG[i]];if(e){BLA[i]=e;QU[qt]=i;qt=(qt+1)&QM}}
  bfs(BLA,0,qt);
}
const FACES=[
  {n:[1,0,0],c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],s:.8,t:1},
  {n:[-1,0,0],c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],s:.8,t:1},
  {n:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],s:1,t:0},
  {n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],s:.55,t:2},
  {n:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],s:.9,t:1},
  {n:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],s:.9,t:1},
];
{const STR=[1,RA,RW];for(const F of FACES){F.o=F.n[0]+F.n[1]*RA+F.n[2]*RW;const nax=F.n[0]?0:F.n[1]?1:2,ax=[0,1,2].filter(a=>a!==nax);F.ao=[];
  for(const c of F.c){const oa=(c[ax[0]]*2-1)*STR[ax[0]],ob=(c[ax[1]]*2-1)*STR[ax[1]];F.ao.push(oa,ob,oa+ob)}}}
const AOL=[.45,.64,.82,1],UVK=[[0,1],[1,1],[1,0],[0,0]],ORD0=[0,1,2,0,2,3],ORD1=[1,2,3,1,3,0];
const VS=8; // floats per vertex: x y z u v shade sky blk
let OA=new Float32Array(VS*6*16000),WA=new Float32Array(VS*6*4000);
const growF=a=>{const n=new Float32Array(a.length*2);n.set(a);return n};
const EPS=.0006;
const TORCH_DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
function meshChunk(c){
  buildRegion(c);computeLight();
  // keep this chunk's light for entities
  if(!c.sky){c.sky=new Uint8Array(CS*CS*CH);c.blk=new Uint8Array(CS*CS*CH)}
  for(let y=0;y<CH;y++)for(let z=0;z<16;z++){const s=(y+1)*RA+(z+MG)*RW+MG,d=(y<<8)+(z<<4);c.sky.set(SLA.subarray(s,s+16),d);c.blk.set(BLA.subarray(s,s+16),d)}
  let no=0,nw=0;const bx=c.cx*CS,bz=c.cz*CS;
  const ao=[0,0,0,0],Lsh=[0,0,0,0],Lsk=[0,0,0,0],Lbl=[0,0,0,0];
  const put=(arr,n,x,y,z,u,v,s,sk,bl)=>{arr[n]=x;arr[n+1]=y;arr[n+2]=z;arr[n+3]=u;arr[n+4]=v;arr[n+5]=s;arr[n+6]=sk;arr[n+7]=bl;return n+8};
  for(let y=0;y<CH;y++)for(let z=0;z<16;z++){let p=(y+1)*RA+(z+MG)*RW+MG;for(let x=0;x<16;x++,p++){
    const b=REG[p];if(b===0)continue;const rt=RTYPE[b];
    if(rt===1){ // cross plant
      if(no+VS*24>OA.length)OA=growF(OA);
      const tl=BT[b*4],u0=(tl%TPR)*TSZ+EPS,v0=Math.floor(tl/TPR)*TSZ+EPS,us=TSZ-2*EPS,sk=SLA[p]/15,bl=BLA[p]/15,wx=bx+x,wz=bz+z,a=.15,e=.85;
      const quads=[[[a,0,a],[e,0,e],[e,1,e],[a,1,a]],[[e,0,a],[a,0,e],[a,1,e],[e,1,a]]];
      for(const q of quads)for(const rev of [0,1]){const ord=rev?[0,2,1,0,3,2]:ORD0;for(const k of ord){const cc=q[k];no=put(OA,no,wx+cc[0],y+cc[1],wz+cc[2],u0+UVK[k][0]*us,v0+UVK[k][1]*us,cc[1]?2.95:.95,sk,bl)}}
      continue;
    }
    if(rt===2){ // torch
      if(no+VS*36>OA.length)OA=growF(OA);
      const tl=BT[b*4],tu=(tl%TPR)*TSZ,tv=Math.floor(tl/TPR)*TSZ,wd=BL[b].wall,cx0=bx+x+.5,cz0=bz+z+.5;
      let ox=0,oz=0,lean=0,y0=y;if(wd!==undefined){ox=TORCH_DIRS[wd][0];oz=TORCH_DIRS[wd][1];lean=1;y0=y+.2}
      const hw=1/16,ht=10/16;
      for(let f=0;f<6;f++){if(f===3)continue;const F=FACES[f];const ord=ORD0;
        for(const k of ord){const cc=F.c[k];const t=cc[1];const sh=lean?(.36-.26*t):0;
          const px=cx0+(cc[0]?hw:-hw)+ox*sh,pz=cz0+(cc[2]?hw:-hw)+oz*sh,py=y0+t*ht;
          let u,v;if(f===2){u=tu+(7+cc[0]*2)/16*TSZ;v=tv+(6+cc[2]*2)/16*TSZ}else{u=tu+(7+UVK[k][0]*2)/16*TSZ;v=tv+(6+UVK[k][1]*10)/16*TSZ}
          no=put(OA,no,px,py,pz,u,v,1,0,1)}}
      continue;
    }
    const liq=rt===4,half=rt===3,hgt=half?BL[b].h:1,def=BL[b];
    for(let f=0;f<6;f++){
      const F=FACES[f],q=p+F.o,nb=REG[q];
      if(!(half&&f===2)){if(nb!==0&&(OPQ[nb]||nb===b))continue}else if(OPQ[nb])continue;
      if(liq&&f!==2&&SOLID[nb])continue;
      const tl=(def.front&&f===FACEDIR[def.face])?BT[b*4+3]:BT[b*4+F.t];
      const u0=(tl%TPR)*TSZ+EPS,v0=Math.floor(tl/TPR)*TSZ+EPS,us=TSZ-2*EPS;
      if(liq){
        if(nw+VS*6>WA.length)WA=growF(WA);
        const low=LIQ[REG[p+RA]]?0:.12,sk=SLA[q]/15,bl=b===B.LAVA?1:BLA[q]/15;
        for(const k of ORD0){const cc=F.c[k];nw=put(WA,nw,bx+x+cc[0],y+cc[1]-(cc[1]?low:0),bz+z+cc[2],u0+UVK[k][0]*us,v0+UVK[k][1]*us,F.s,sk,bl)}
        continue;
      }
      if(no+VS*6>OA.length)OA=growF(OA);
      const em=LIGHT[b]/15;
      for(let k=0;k<4;k++){
        const ia=q+F.ao[k*3],ib=q+F.ao[k*3+1],ic=q+F.ao[k*3+2];
        const s1=OPQ[REG[ia]],s2=OPQ[REG[ib]],cn=OPQ[REG[ic]];
        ao[k]=(s1&&s2)?0:3-(s1+s2+cn);
        let sk=SLA[q],bl=BLA[q],n=1;
        if(!s1){sk+=SLA[ia];bl+=BLA[ia];n++}if(!s2){sk+=SLA[ib];bl+=BLA[ib];n++}if(!cn&&!(s1&&s2)){sk+=SLA[ic];bl+=BLA[ic];n++}
        Lsh[k]=F.s*AOL[ao[k]];Lsk[k]=sk/(n*15);Lbl[k]=Math.max(bl/(n*15),em);if(em)Lsh[k]=1;
      }
      const ord=(ao[0]+ao[2]<ao[1]+ao[3])?ORD1:ORD0;const sway=(b===B.LEAVES||b===B.BIRCH_LEAVES)?4:0;
      for(const k of ord){const cc=F.c[k];let yy=y+cc[1],vv=v0+UVK[k][1]*us;
        if(half&&cc[1]){yy=y+hgt;if(f!==2&&f!==3)vv=v0+(1-hgt)*TSZ}
        no=put(OA,no,bx+x+cc[0],yy,bz+z+cc[2],u0+UVK[k][0]*us,vv,Lsh[k]+sway,Lsk[k],Lbl[k])}
    }
  }}
  if(!c.vb){c.vb=gl.createBuffer();c.wb=gl.createBuffer()}
  gl.bindBuffer(gl.ARRAY_BUFFER,c.vb);gl.bufferData(gl.ARRAY_BUFFER,OA.subarray(0,no),gl.STATIC_DRAW);c.n=no/VS;
  gl.bindBuffer(gl.ARRAY_BUFFER,c.wb);gl.bufferData(gl.ARRAY_BUFFER,WA.subarray(0,nw),gl.STATIC_DRAW);c.wn=nw/VS;
  c.dirty=false;c.meshed=true;
}
function freeChunk(c){if(c.vb){gl.deleteBuffer(c.vb);gl.deleteBuffer(c.wb)}chunks.delete(ck(c.cx,c.cz))}
function neighborsReady(c){for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const n=getChunk(c.cx+dx,c.cz+dz);if(!n||!n.gen)return false}return true}

/* ---------- editing ---------- */
let batchChunks=null;
function setBlockRaw(x,y,z,id){
  if(y<0||y>=CH)return -1;const cx=x>>4,cz=z>>4,c=getChunk(cx,cz);if(!c||!c.gen)return -1;
  const lx=x&15,lz=z&15,i=lx+(lz<<4)+(y<<8),old=c.data[i];if(old===id)return old;c.data[i]=id;
  if(!W.demo){const k=ck(cx,cz);(W.edits[k]||(W.edits[k]={}))[i]=id;W.changed=true}
  const key=x+','+y+','+z;
  if(W.ticks[key]&&!(BL[id]&&BL[id].tick)&&id!==B.FARMLAND&&id!==B.FARMLAND_WET)delete W.ticks[key];
  if(BL[id]&&(BL[id].tick||id===B.FARMLAND||id===B.FARMLAND_WET))W.ticks[key]=1;
  return old;
}
function remeshAround(x,z,lightChanged){
  const cx=x>>4,cz=z>>4,lx=x&15,lz=z&15;
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
    const n=getChunk(cx+dx,cz+dz);if(!n||!n.gen)continue;
    const border=(dx===0||(dx<0&&lx===0)||(dx>0&&lx===15))&&(dz===0||(dz<0&&lz===0)||(dz>0&&lz===15));
    if(batchChunks){batchChunks.add(n);continue}
    if(border&&n.meshed&&neighborsReady(n))meshChunk(n);
    else if(border||lightChanged)n.dirty=true;
  }
}
function setBlock(x,y,z,id,noUpdate){
  const old=setBlockRaw(x,y,z,id);if(old<0||old===id)return old>=0&&old===id;
  remeshAround(x,z,LIGHT[old]!==LIGHT[id]||OPQ[old]!==OPQ[id]);
  if(isLog(old)&&!isLog(id))scheduleLeafDecay(x,y,z);
  if(!noUpdate)updateNeighbors(x,y,z);
  return true;
}
function beginBatch(){batchChunks=new Set()}
function endBatch(){const s=batchChunks;batchChunks=null;for(const n of s){if(n.meshed&&neighborsReady(n))meshChunk(n);else n.dirty=true}}

/* ---------- block update rules (support, gravity) ---------- */
let updDepth=0;
function updateNeighbors(x,y,z){
  if(updDepth>64)return;updDepth++;
  checkBlock(x,y+1,z);checkBlock(x,y,z);checkBlock(x+1,y,z);checkBlock(x-1,y,z);checkBlock(x,y,z+1);checkBlock(x,y,z-1);checkBlock(x,y-1,z);
  updDepth--;
}
function supported(b,x,y,z){
  const d=BL[b];if(!d||!d.support)return true;const below=getB(x,y-1,z);
  switch(d.support){
    case'soil':return isSoil(below);
    case'farm':return below===B.FARMLAND||below===B.FARMLAND_WET;
    case'below':return SOLID[below]&&RTYPE[below]===0&&!LIQ[below];
    case'cactus':return below===B.SAND||below===B.CACTUS;
    case'wall':{const t=TORCH_DIRS[d.wall],w=getB(x+t[0],y,z+t[1]);return SOLID[w]&&RTYPE[w]===0}
  }return true;
}
function checkBlock(x,y,z){
  if(y<0||y>=CH)return;const b=getB(x,y,z);if(!b)return;const d=BL[b];
  if(d.support&&!supported(b,x,y,z)){breakNatural(x,y,z);return}
  if(b===B.LAVA){for(const [a,c,e] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])if(isWater(getB(x+a,y+c,z+e))){setBlock(x,y,z,B.OBSIDIAN,true);sfx('fizz',x,y,z);spawnPuff(x+.5,y+.6,z+.5,6,.15);return}}
  if(d.fall){const below=getB(x,y-1,z);if(y>0&&(below===0||LIQ[below]||RTYPE[below]===1)){setBlock(x,y,z,0,true);spawnFalling(x,y,z,b);updateNeighbors(x,y,z)}}
}
function breakNatural(x,y,z){
  const b=getB(x,y,z);if(!b)return;setBlock(x,y,z,0,true);
  const drops=blockDrops(b,null);for(const [id,n] of drops)dropItem(x+.5,y+.3,z+.5,id,n);
  updateNeighbors(x,y,z);
}
/* drops for a block given the tool item (or null). Returns [[id,count]...] */
function blockDrops(b,toolItem){
  const d=BL[b];if(!d||d.liquid)return[];
  const tool=toolItem&&IT[toolItem.id]&&IT[toolItem.id].tool;
  if(toolItem&&toolItem.id===B.SHEARS&&(isLeaves(b)||b===B.TALLGRASS))return[[b,1]];
  if(d.lvl>0){if(!tool||tool.type!==d.tool||tool.lvl<d.lvl)return[]}
  if(d.needTool&&(!tool||tool.type!==d.tool))return[];
  if(d.drop==='leaves'){const out=[];if(Math.random()<.05)out.push([b===B.BIRCH_LEAVES?B.BIRCH_SAPLING:B.SAPLING,1]);if(b===B.LEAVES&&Math.random()<.005)out.push([B.APPLE,1]);
    if(Math.random()<.02)out.push([B.STICK,randi(1,2)]);return out}
  if(typeof d.drop==='function')return d.drop(toolItem);
  return[[b,1]];
}
/* time in seconds to break block b with item (MC formula) */
function breakTime(b,item,onGround,inWater){
  const d=BL[b];if(!d||d.hard<0)return Infinity;if(d.hard===0)return 0;
  const tool=item&&IT[item.id]&&IT[item.id].tool;
  let speed=1;
  if(tool&&tool.type===d.tool)speed=tool.speed;
  if(item&&item.id===B.SHEARS){if(isLeaves(b))speed=15;else if(d.shearable)speed=5}
  if(tool&&tool.type==='sword'&&(isLeaves(b)||b===B.PUMPKIN||b===B.MELON))speed=1.5;
  const canHarvest=!(d.lvl>0&&(!tool||tool.type!==d.tool||tool.lvl<d.lvl))&&!(d.needTool&&(!tool||tool.type!==d.tool));
  if(inWater)speed/=5;if(!onGround)speed/=5;
  const dmg=speed/d.hard/(canHarvest?30:100);
  if(dmg>=1)return 0;
  return Math.ceil(1/dmg)/20;
}

/* ---------- random ticks: crops, saplings, farmland, leaf decay ---------- */
const decayQ=[];
function scheduleLeafDecay(x,y,z){
  const logs=[];for(let dy=-9;dy<=9;dy++)for(let dz=-9;dz<=9;dz++)for(let dx=-9;dx<=9;dx++){const b=getB(x+dx,y+dy,z+dz);if(isLog(b))logs.push([x+dx,y+dy,z+dz])}
  for(let dy=-5;dy<=5;dy++)for(let dz=-5;dz<=5;dz++)for(let dx=-5;dx<=5;dx++){const px=x+dx,py=y+dy,pz=z+dz;if(!isLeaves(getB(px,py,pz)))continue;
    let near=false;for(const l of logs){if(Math.abs(l[0]-px)<=4&&Math.abs(l[1]-py)<=4&&Math.abs(l[2]-pz)<=4){near=true;break}}
    if(!near)decayQ.push({x:px,y:py,z:pz,t:rand(1,14)})}
}
function hasWaterNear(x,y,z){for(let dy=0;dy<=1;dy++)for(let dz=-4;dz<=4;dz++)for(let dx=-4;dx<=4;dx++)if(isWater(getB(x+dx,y+dy,z+dz)))return true;return false}
function growTree(x,y,z,birch){
  for(let i=1;i<=6;i++){const b=getB(x,y+i,z);if(b&&!isLeaves(b)&&RTYPE[b]!==1)return false}
  if(y+8>=CH)return false;
  const th=4+randi(0,2);beginBatch();
  setBlockRaw(x,y,z,0);
  treeShape((px,py,pz,id,force)=>{const c=getB(px,py,pz);if(c===0||RTYPE[c]===1||(force&&isLeaves(c))){setBlockRaw(px,py,pz,id);remeshAround(px,pz,true)}},x,y-1,z,th,birch?B.BIRCH:B.LOG,birch?B.BIRCH_LEAVES:B.LEAVES,()=>Math.random());
  setBlockRaw(x,y-1,z,B.DIRT);remeshAround(x,z,true);
  endBatch();return true;
}
let tickAcc=0;
function worldTicks(dt){
  for(let i=decayQ.length-1;i>=0;i--){const q=decayQ[i];q.t-=dt;if(q.t<=0){decayQ.splice(i,1);if(isLeaves(getB(q.x,q.y,q.z))&&chunkLoaded(q.x,q.z)){
    let near=false;for(let dy=-4;dy<=4&&!near;dy++)for(let dz=-4;dz<=4&&!near;dz++)for(let dx=-4;dx<=4;dx++)if(isLog(getB(q.x+dx,q.y+dy,q.z+dz))){near=true;break}
    if(!near){const b=getB(q.x,q.y,q.z);setBlock(q.x,q.y,q.z,0);for(const [id,n] of blockDrops(b,null))dropItem(q.x+.5,q.y+.3,q.z+.5,id,n);spawnParticles(q.x,q.y,q.z,b,6)}}}}
  tickAcc+=dt;if(tickAcc<1)return;tickAcc-=1;
  for(const key in W.ticks){
    const [x,y,z]=key.split(',').map(Number);if(!chunkLoaded(x,z))continue;const b=getB(x,y,z);
    if(b===B.SAPLING||b===B.BIRCH_SAPLING){if(Math.random()<1/110)growTree(x,y,z,b===B.BIRCH_SAPLING);}
    else if(isCrop(b)){if(!cropRipe(b)){const wet=getB(x,y-1,z)===B.FARMLAND_WET;if(Math.random()<(wet?1/40:1/90)*(b>=77?2:1))setBlock(x,y,z,b+1)}}
    else if(b===B.FARMLAND||b===B.FARMLAND_WET){const wet=hasWaterNear(x,y,z);
      if(wet&&b===B.FARMLAND)setBlock(x,y,z,B.FARMLAND_WET);else if(!wet&&b===B.FARMLAND_WET)setBlock(x,y,z,B.FARMLAND);
      else if(!wet&&!isCrop(getB(x,y+1,z))&&Math.random()<1/40)setBlock(x,y,z,B.DIRT);
      if(OPQ[getB(x,y+1,z)])setBlock(x,y,z,B.DIRT);}
    else delete W.ticks[key];
  }
}
