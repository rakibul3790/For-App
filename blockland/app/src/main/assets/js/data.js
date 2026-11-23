'use strict';
/* BlockLand — textures (procedural pixel art), blocks, items, tools, food, recipes */
const TS=16,AW=256,TPR=16,TSZ=1/16,TILES={};let tileCount=0;
const aimg=new ImageData(AW,AW);
function tile(name,fn){
  const i=tileCount++;TILES[name]=i;const ox=(i%TPR)*TS,oy=Math.floor(i/TPR)*TS,R=mulberry32(hashStr(name));
  for(let y=0;y<TS;y++)for(let x=0;x<TS;x++){const c=fn(x,y,R),o=((oy+y)*AW+ox+x)*4;
    aimg.data[o]=clamp(c[0]|0,0,255);aimg.data[o+1]=clamp(c[1]|0,0,255);aimg.data[o+2]=clamp(c[2]|0,0,255);aimg.data[o+3]=c.length>3?c[3]:255}
}
/* sprite from a 16x16 character map + palette */
function sprite(name,map,pal){tile(name,(x,y,R)=>{const ch=(map[y]||'')[x]||'.';if(ch==='.'||ch===' ')return[0,0,0,0];const c=pal[ch]||[255,0,255];const v=(R()-.5)*10;return[c[0]+v,c[1]+v,c[2]+v,255]})}
const Nz=(R,a)=>(R()-.5)*a;
function cellsFn(R,n){const pts=[];for(let i=0;i<n;i++)pts.push([R()*16,R()*16,R()]);
  return(x,y)=>{let d1=1e9,d2=1e9,v=0;for(const p of pts)for(let ox=-16;ox<=16;ox+=16)for(let oy=-16;oy<=16;oy+=16){const dx=x+.5-p[0]-ox,dy=y+.5-p[1]-oy,d=Math.sqrt(dx*dx+dy*dy);if(d<d1){d2=d1;d1=d;v=p[2]}else if(d<d2)d2=d}return{e:d2-d1,v,d:d1}}}
const dirtPx=(x,y,R)=>{const v=Nz(R,26)+(R()<.12?-28:0)+(R()<.05?22:0);return[134+v,96+v*.8,67+v*.6]};
const stonePx=(x,y,R)=>{const v=Nz(R,20)+(hh(x>>1,y,7)<.12?-22:0)+(hh(x,y>>1,8)<.06?18:0);return[126+v,126+v,128+v]};
const plankPx=(c)=>(x,y,R)=>{const b=y>>2;if((y&3)===3)return[c[0]*.68,c[1]*.64,c[2]*.62];if(x===((b*5+3)&15))return[c[0]*.78,c[1]*.75,c[2]*.72];const v=(hh(b,0,11)-.5)*18+Nz(R,10);return[c[0]+v,c[1]+v,c[2]+v*.7]};
const oakP=plankPx([164,131,80]),birchP=plankPx([214,196,140]);
function buildAtlas(){
  tile('grass_top',(x,y,R)=>{const v=Nz(R,36)+(R()<.1?-22:0)+(R()<.06?18:0);return[92+v*.55,158+v,52+v*.4]});
  tile('grass_side',(x,y,R)=>{const d=3+((hh(x,0,3)*3)|0);if(y<d||(y===d&&hh(x,1,4)<.4)){const v=Nz(R,30);return[92+v*.5,152+v,50+v*.4]}return dirtPx(x,y,R)});
  tile('dirt',dirtPx);tile('stone',stonePx);
  {const C=cellsFn(mulberry32(11),10);tile('cobble',(x,y,R)=>{const c=C(x,y);if(c.e<1.05)return[64+Nz(R,10),64,66];const v=(c.v-.5)*46+Nz(R,14)+(c.d<2?14:0);return[118+v,118+v,121+v]})}
  tile('log_side',(x,y,R)=>{let v=(hh(x,0,5)-.5)*26+Nz(R,12);if(((x+((hh(0,y>>2,9)*2)|0))&3)===0)v-=24;return[104+v,80+v*.8,48+v*.6]});
  tile('log_top',(x,y,R)=>{const dx=x-7.5,dy=y-7.5,r=Math.sqrt(dx*dx+dy*dy);if(r>6.9){const v=Nz(R,16);return[96+v,74+v,44+v]}const v=Nz(R,10);return(Math.floor(r*1.15)&1)?[176+v,142+v,88+v]:[154+v,122+v,72+v]});
  tile('planks',oakP);tile('planks_birch',birchP);
  tile('leaves',(x,y,R)=>{if(R()<.17)return[0,0,0,0];const v=Nz(R,40)+(R()<.12?28:0);return[58+v*.5,122+v,38+v*.4,255]});
  tile('leaves_birch',(x,y,R)=>{if(R()<.17)return[0,0,0,0];const v=Nz(R,36)+(R()<.12?24:0);return[96+v*.5,150+v,62+v*.4,255]});
  tile('sand',(x,y,R)=>{const v=Nz(R,16)+(R()<.08?-14:0);return[220+v,208+v,163+v]});
  tile('water',(x,y,R)=>{const v=Math.sin((x+y*.6)*.8)*10+Math.sin((x*.5-y)*.9)*6+Nz(R,8);return[44+v,96+v,205+v,175]});
  tile('glass',(x,y,R)=>{if(x===0||y===0||x===15||y===15)return[218,236,242,255];if((x-y===4||x-y===5)&&x>2&&x<14)return[255,255,255,200];if(x+y===20&&x>8)return[255,255,255,180];return[200,230,240,0]});
  tile('brick',(x,y,R)=>{const r=y>>2,o=(r&1)*4;if((y&3)===3||((x+o)&7)===7)return[182,176,166];const v=(hh((x+o)>>3,r,13)-.5)*22+Nz(R,18);return[152+v,72+v*.5,56+v*.4]});
  tile('snow',(x,y,R)=>{const v=Nz(R,10);return[240+v,245+v,252+v*.5]});
  tile('snow_side',(x,y,R)=>{const d=3+((hh(x,0,23)*3)|0);if(y<d){const v=Nz(R,10);return[238+v,244+v,252]}return dirtPx(x,y,R)});
  tile('bedrock',(x,y,R)=>{const v=R();const c=v<.3?40:v<.7?85:130;return[c,c,c]});
  const ore=(name,col,seed)=>{const Rp=mulberry32(seed),pts=[];for(let i=0;i<5;i++)pts.push([2+Rp()*12,2+Rp()*12]);
    tile(name,(x,y,R)=>{for(const p of pts){const dx=x-p[0],dy=y-p[1];if(dx*dx+dy*dy<2.6&&R()<.85){const v=Nz(R,30);return[col[0]+v,col[1]+v,col[2]+v]}}return stonePx(x,y,R)})};
  ore('coal',[40,40,42],1);ore('iron',[214,172,144],2);ore('gold',[250,216,60],3);ore('diamond',[92,232,222],4);
  {const C=cellsFn(mulberry32(21),16);tile('gravel',(x,y,R)=>{const c=C(x,y);if(c.e<.7)return[96,92,90];const v=(c.v-.5)*60+Nz(R,12);return[132+v,124+v,120+v]})}
  tile('ss_side',(x,y,R)=>{const v=Nz(R,10);if(y<3)return[226+v,214+v,164+v];if(y===3||y===12)return[196,180,128];return[216+v,201+v,146+v]});
  tile('ss_top',(x,y,R)=>{const v=Nz(R,8);return[222+v,209+v,158+v]});
  tile('stonebrick',(x,y,R)=>{const r=y>>3;if((y&7)===7||x===((r&1)?7:15))return[82,82,84];const v=Nz(R,14)+(hh(x,y,31)<.04?-26:0)+((y&7)===0||x===((r&1)?8:0)?14:0);return[124+v,124+v,126+v]});
  const wool=(n,c)=>tile(n,(x,y,R)=>{const v=Nz(R,12)+(((x+y)&1)?4:-4)+(((x*3+y)%5===0)?-8:0);return[c[0]+v,c[1]+v,c[2]+v]});
  wool('wool_w',[236,236,236]);wool('wool_r',[176,46,40]);wool('wool_b',[52,64,170]);wool('wool_g',[84,132,36]);wool('wool_y',[236,196,48]);wool('wool_k',[30,30,34]);
  tile('cactus_side',(x,y,R)=>{if(hh(x,y,21)<.06&&(x&3))return[232,232,180];let v=Nz(R,10);if((x&3)===0)v-=28;if(x===0||x===15)v-=20;return[86+v,140+v,52+v*.6]});
  tile('cactus_top',(x,y,R)=>{const e=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));const v=Nz(R,10)-(e>6.5?26:0)+(e<2?14:0);return[98+v,154+v,60+v]});
  {const pal=[[160,40,40],[40,70,150],[50,120,50],[170,130,40],[110,50,120],[60,110,120]];
   tile('bookshelf',(x,y,R)=>{if(y<2||y>13||y===7||y===8){const v=Nz(R,10);return(y===1||y===14||y===8)?[110,82,48]:[164+v,131+v,80+v]}
     if(x===0||x===15)return[110,82,48];const sh=y<7?0:1,bi=(x-1)/2|0;if(hh(bi,sh,41)<.12)return[40,28,18];const c=pal[(hh(bi,sh,43)*6)|0];const v=Nz(R,10)+((y===2||y===9)?20:0)+((x&1)?-12:0);return[c[0]+v,c[1]+v,c[2]+v]})}
  {const C=cellsFn(mulberry32(31),11);tile('glow',(x,y,R)=>{const c=C(x,y);if(c.e<.8)return[156,112,44];const v=(c.v-.5)*60+Nz(R,16);return[255,214+v*.6,118+v]})}
  tile('birch_side',(x,y,R)=>{if(hh(x>>2,y,51)<.13&&hh(x,y,52)<.85)return[44,44,40];const v=Nz(R,10);return[224+v,224+v,212+v]});
  tile('birch_top',(x,y,R)=>{const dx=x-7.5,dy=y-7.5,r=Math.sqrt(dx*dx+dy*dy);if(r>6.9)return[220,220,206];const v=Nz(R,10);return(Math.floor(r*1.15)&1)?[206+v,186+v,128+v]:[190+v,170+v,112+v]});
  tile('ice',(x,y,R)=>{const v=Nz(R,10);if((x+y===10||x+y===11||x-y===6)&&R()<.8)return[232,244,255];return[150+v,196+v,250]});
  tile('obsidian',(x,y,R)=>{const v=Nz(R,14);if(R()<.07)return[90,50,130];return[20+v,14+v,30+v*1.3]});
  const metal=(n,c,hi,lo)=>tile(n,(x,y,R)=>{const v=Nz(R,8);if(x===0||y===0)return hi;if(x===15||y===15)return lo;if((x===1||y===1)&&x<15&&y<15)return[(c[0]+hi[0])/2,(c[1]+hi[1])/2,(c[2]+hi[2])/2];if((x+y===9||x+y===10)&&x>2&&x<13)return[(c[0]+255)/2+v,(c[1]+255)/2+v,(c[2]+255)/2+v];return[c[0]+v,c[1]+v,c[2]+v]});
  metal('gold_block',[246,208,60],[255,248,170],[186,130,20]);metal('diamond_block',[96,226,216],[200,255,250],[40,150,150]);metal('iron_block',[218,218,218],[255,255,255],[150,150,150]);
  tile('pumpkin_side',(x,y,R)=>{let v=Nz(R,12);if((x&3)===0)v-=26;if(y<1)v-=20;return[220+v,130+v*.8,30+v*.3]});
  tile('pumpkin_top',(x,y,R)=>{const r=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));if(r<1.6)return[96,72,30];let v=Nz(R,12);if(((x&3)===0)||((y&3)===0))v-=18;return[214+v,126+v*.8,28]});
  tile('melon_side',(x,y,R)=>{const v=Nz(R,16);return((x+((hh(0,y>>2,61)*3)|0))%5<2)?[70+v,140+v,40+v*.5]:[110+v,170+v,50+v*.5]});
  tile('melon_top',(x,y,R)=>{const v=Nz(R,12);const r=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));return r<1.5?[90,120,40]:[104+v,164+v,52+v*.5]});
  tile('tnt_side',(x,y,R)=>{const v=Nz(R,10);if(y>=5&&y<=10){if(y===5||y===10)return[200,200,200];const L=[[1,1,1,0,1,0,0,1,0,1,1,1],[0,1,0,0,1,1,0,1,0,0,1,0],[0,1,0,0,1,0,1,1,0,0,1,0],[0,1,0,0,1,0,0,1,0,0,1,0]];const cx=x-2;if(cx>=0&&cx<12&&L[y-6][cx])return[30,30,30];return[236,236,236]}return((x>>1)&1)?[200+v,40,30]:[170+v,30,24]});
  tile('tnt_top',(x,y,R)=>{const v=Nz(R,10);const r=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));if(r<1.6)return[50,50,50];return[196+v,44,34]});
  tile('tnt_bottom',(x,y,R)=>{const v=Nz(R,10);return[180+v,40,30]});
  // crafting table
  tile('crafting_top',(x,y,R)=>{if(x===0||y===0||x===15||y===15)return[92,66,38];if(x%5===0||y%5===0)return[112,82,46];return oakP(x,y,R)});
  tile('crafting_side',(x,y,R)=>{if(y<3)return y===2?[80,58,32]:[140,104,60];if(x===0||x===15)return[96,70,40];
    if((x===4||x===5)&&y>4&&y<14)return[90,90,96];if(y>=4&&y<=6&&x>=2&&x<=7)return[150,150,156];if((x===10||x===11)&&y>5&&y<14)return[110,80,46];if(y===5&&x>=9&&x<=13)return[160,160,166];return oakP(x,y,R)});
  tile('furnace_side',(x,y,R)=>{const v=Nz(R,12);if(x===0||x===15||y===0||y===15)return[96+v,96+v,98+v];return[132+v,132+v,134+v]});
  tile('furnace_top',(x,y,R)=>{const v=Nz(R,10);if(x===0||x===15||y===0||y===15)return[100+v,100+v,102+v];return[150+v,150+v,152+v]});
  const furnFront=(lit)=>(x,y,R)=>{const v=Nz(R,12);if(x===0||x===15||y===0||y===15)return[96+v,96+v,98+v];
    if(x>=4&&x<=11&&y>=8&&y<=13){if(y===8||x===4||x===11)return[60,60,62];if(lit){const f=R();return f<.4?[255,220,90]:f<.75?[250,140,30]:[190,60,20]}return[22,22,24]}
    if(y>=3&&y<=4&&x>=4&&x<=11)return[70,70,72];return[132+v,132+v,134+v]};
  tile('furnace_front',furnFront(false));tile('furnace_front_lit',furnFront(true));
  const chestPx=(latch,top)=>(x,y,R)=>{const v=Nz(R,10);if(x===0||x===15||y===0||y===15)return[90,56,22];
    if(!top&&y===5)return[80,50,20];if(latch&&x>=7&&x<=8&&y>=4&&y<=7)return y===7?[120,120,120]:[200,200,200];
    const b=(y>>2);return[176+v+(hh(b,x>>3,71)-.5)*14,120+v*.8,50+v*.5]};
  tile('chest_front',chestPx(true,false));tile('chest_side',chestPx(false,false));tile('chest_top',chestPx(false,true));
  tile('farmland',(x,y,R)=>{const v=Nz(R,20);if((y&3)===0)return[96+v,66+v*.8,44+v*.6];return[124+v,88+v*.8,60+v*.6]});
  tile('farmland_wet',(x,y,R)=>{const v=Nz(R,14);if((y&3)===0)return[52+v,34+v*.8,22+v*.6];return[74+v,50+v*.8,32+v*.6]});
  tile('tallgrass',(x,y,R)=>{const ht=4+((hh(x,0,81)*11)|0);if(15-y<ht&&(hh(x,1,82)<.75)){const v=Nz(R,30);return[80+v*.5,150+v,48+v*.4,255]}return[0,0,0,0]});
  const flower=(petal,cen)=>(x,y,R)=>{if((x===7||x===8)&&y>=7)return[60,130,40];if(y===10&&(x===6||x===9))return[70,150,50];
    const dx=x-7.5,dy=y-4.5;const d=dx*dx+dy*dy;if(d<2)return cen;if(d<7.5)return[petal[0]+Nz(R,20),petal[1]+Nz(R,20),petal[2]];return[0,0,0,0]};
  tile('dandelion',flower([250,220,40],[230,160,20]));tile('poppy',flower([210,30,30],[40,30,20]));
  const sap=(lc)=>(x,y,R)=>{if((x===7||x===8)&&y>=9)return[100,74,40];const dx=x-7.5,dy=y-6;if(dx*dx/(30)+dy*dy/14<1&&R()>.12){const v=Nz(R,40);return[lc[0]+v*.5,lc[1]+v,lc[2]+v*.4]}return[0,0,0,0]};
  tile('sapling',sap([60,124,40]));tile('sapling_birch',sap([100,156,62]));
  for(let s=0;s<4;s++)tile('wheat'+s,(x,y,R)=>{const ht=3+s*3+((hh(x,s,91)*3)|0);const col=s<3?[70+s*20,150-s*5,40]:[200,180,70];
    if(x%3!==1&&!(s===3&&x%3===0))return[0,0,0,0];if(15-y<ht){if(s===3&&15-y>ht-4)return[220,190,90];return[col[0]+Nz(R,20),col[1]+Nz(R,20),col[2]]}return[0,0,0,0]});
  tile('torch',(x,y,R)=>{if(x<7||x>8)return[0,0,0,0];if(y<6)return[0,0,0,0];if(y<8)return y===6?[255,240,140]:[255,170,40];return(x===7)?[150,110,60]:[110,80,44]});
  tile('bed_top',(x,y,R)=>{const v=Nz(R,10);if(y<5)return(x===0||x===15)?[200,200,200]:[240+v,240+v,240+v];if(y===5)return[150,30,30];return[190+v,40,40]});
  tile('bed_side',(x,y,R)=>{const v=Nz(R,10);if(y<7)return[0,0,0,0];if(y<10)return[190+v,40,40];if(y<12)return[150+v,110+v,60+v];if(x<3||x>12)return[120,86,48];return[0,0,0,0]});
  // destroy stages (crack overlays)
  {const Rr=mulberry32(5),px=[];const seen=new Set();let pts=[[7,7]];
   while(px.length<120&&pts.length){const i=Math.floor(Rr()*pts.length);const [x,y]=pts[i];if(Rr()<.3)pts.splice(i,1);
     const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];const d=dirs[Math.floor(Rr()*8)];const nx=x+d[0],ny=y+d[1];
     if(nx<0||ny<0||nx>15||ny>15)continue;const k=nx+','+ny;if(!seen.has(k)){seen.add(k);px.push(k)}pts.push([nx,ny])}
   for(let s=0;s<10;s++){const n=Math.floor(px.length*(s+1)/10);const set=new Set(px.slice(0,n));tile('destroy'+s,(x,y,R)=>set.has(x+','+y)?[20,20,20,210]:[0,0,0,0])}}
  // mob skins
  tile('pig_skin',(x,y,R)=>{const v=Nz(R,14);return[238+v,164+v,160+v]});
  tile('pig_face',(x,y,R)=>{const v=Nz(R,10);if(y>=4&&y<=5&&(x===3||x===12))return[20,20,20];if(y>=4&&y<=5&&(x===4||x===11))return[250,250,250];
    if(x>=5&&x<=10&&y>=8&&y<=12){if(y>=9&&y<=10&&(x===6||x===9))return[120,60,60];return[245,180,180]}return[238+v,164+v,160+v]});
  tile('cow_skin',(x,y,R)=>{const v=Nz(R,10);const w=hh(x>>2,y>>2,101)<.35;return w?[235+v,235+v,230+v]:[72+v,52+v,36+v]});
  tile('cow_face',(x,y,R)=>{const v=Nz(R,8);if(y>=5&&y<=6&&(x===3||x===12))return[20,20,20];if(y>=11)return(y===12&&(x===5||x===10))?[90,50,50]:[230,180,170];if(x>=6&&x<=9)return[236+v,236+v,232];return[72+v,52+v,36+v]});
  tile('sheep_wool',(x,y,R)=>{const v=Nz(R,14)+((hh(x>>1,y>>1,111)<.3)?-12:0);return[238+v,238+v,234+v]});
  tile('sheep_skin',(x,y,R)=>{const v=Nz(R,10);return[214+v,196+v,176+v]});
  tile('sheep_face',(x,y,R)=>{const v=Nz(R,10);if(y<3)return[238+v,238+v,234+v];if(y===6&&(x===4||x===11))return[20,20,20];if(y===6&&(x===5||x===10))return[250,250,250];if(y>=10&&x>=6&&x<=9)return[230,170,170];return[214+v,196+v,176+v]});
  tile('chicken_white',(x,y,R)=>{const v=Nz(R,10);return[245+v,245+v,245+v]});
  tile('chicken_face',(x,y,R)=>{const v=Nz(R,8);if(y===4&&(x===3||x===12))return[20,20,20];if(y>=6&&y<=8&&x>=4&&x<=11)return[240,170,40];if(y>=9&&y<=12&&x>=6&&x<=9)return[200,30,30];return[245+v,245+v,245+v]});
  tile('chicken_leg',(x,y,R)=>[230+Nz(R,10),170,40]);
  tile('zombie_skin',(x,y,R)=>{const v=Nz(R,14);return[80+v*.5,140+v,70+v*.5]});
  tile('zombie_face',(x,y,R)=>{const v=Nz(R,12);if(y>=6&&y<=7&&((x>=3&&x<=5)||(x>=10&&x<=12)))return x===4||x===11?[20,20,20]:[40,60,40];if(y===11&&x>=5&&x<=10)return[40,70,40];return[80+v*.5,140+v,70+v*.5]});
  tile('zombie_shirt',(x,y,R)=>{const v=Nz(R,12);return[20+v,160+v,170+v]});
  tile('zombie_pants',(x,y,R)=>{const v=Nz(R,12);return[60+v,60+v,150+v]});
  tile('skel_bone',(x,y,R)=>{const v=Nz(R,10);if((y&3)===3&&x>2&&x<13)return[60,60,60];return[200+v,200+v,200+v]});
  tile('skel_face',(x,y,R)=>{const v=Nz(R,10);if(y>=5&&y<=7&&((x>=3&&x<=5)||(x>=10&&x<=12)))return[20,20,20];if(y===9&&(x===7||x===8))return[50,50,50];if(y===12&&x>=4&&x<=11)return(x&1)?[40,40,40]:[220,220,220];return[200+v,200+v,200+v]});
  tile('creeper_skin',(x,y,R)=>{const r=R();if(r<.12)return[200,230,200];const v=Nz(R,40);return[80+v*.5,170+v,70+v*.5]});
  tile('creeper_face',(x,y,R)=>{const blk=((y>=4&&y<=7)&&((x>=2&&x<=5)||(x>=10&&x<=13)))||((y>=8&&y<=10)&&(x>=6&&x<=9))||((y>=10&&y<=13)&&((x>=4&&x<=5)||(x>=10&&x<=11)||(x>=6&&x<=9&&y<=11)));
    if(blk)return[20,26,20];const r=R();if(r<.12)return[200,230,200];const v=Nz(R,40);return[80+v*.5,170+v,70+v*.5]});
  tile('spider_body',(x,y,R)=>{const v=Nz(R,16);return[48+v,40+v,38+v]});
  tile('spider_face',(x,y,R)=>{const v=Nz(R,12);if((y===5||y===6)&&(x===4||x===5||x===10||x===11))return[230,30,30];if(y===8&&(x===6||x===9))return[200,30,30];return[40+v,34+v,32+v]});
  tile('white',()=>[255,255,255]);
  tile('lava',(x,y,R)=>{const v=Math.sin(x*.9+Math.sin(y*.7)*2)*30+Math.sin(y*.6-x*.3)*20+Nz(R,20);const crust=hh(x>>1,y>>1,201)<.18;return crust?[120+v*.3,30,10]:[235+v*.2,120+v,20+v*.3,255]});
  for(let s=0;s<4;s++)tile('carrot'+s,(x,y,R)=>{const ht=3+s*3+((hh(x,s,301)*2)|0);if(x%3!==1)return[0,0,0,0];if(15-y<ht)return[60+Nz(R,20),140+Nz(R,30),40];if(s===3&&15-y<ht+2&&15-y>=ht-1&&x%6===1)return[240,130,30];return[0,0,0,0]});
  // player skin (original character)
  const SK=[214,166,128],HR=[84,52,30];
  tile('pl_face',(x,y,R)=>{const v=Nz(R,8);if(y<3||(y<4&&(x<2||x>13)))return[HR[0]+v,HR[1]+v,HR[2]+v];if(y===8&&(x===4||x===11))return[40,60,90];if(y===8&&(x===3||x===12))return[245,245,245];if(y===7&&x>=3&&x<=5)return[HR[0],HR[1],HR[2]];if(y===7&&x>=10&&x<=12)return[HR[0],HR[1],HR[2]];if(y===12&&x>=6&&x<=9)return[150,90,80];return[SK[0]+v,SK[1]+v,SK[2]+v]});
  tile('pl_head',(x,y,R)=>{const v=Nz(R,8);if(y<6)return[HR[0]+v,HR[1]+v,HR[2]+v];return[SK[0]+v,SK[1]+v,SK[2]+v]});
  tile('pl_hair',(x,y,R)=>{const v=Nz(R,10);return[HR[0]+v,HR[1]+v,HR[2]+v]});
  tile('pl_skin',(x,y,R)=>{const v=Nz(R,8);return[SK[0]+v,SK[1]+v,SK[2]+v]});
  tile('pl_shirt',(x,y,R)=>{const v=Nz(R,10);if(y<2&&x>5&&x<10)return[SK[0],SK[1],SK[2]];return[200+v,90+v*.6,40+v*.4]});
  tile('pl_arm',(x,y,R)=>{const v=Nz(R,8);if(y<5)return[200+v,90+v*.6,40+v*.4];return[SK[0]+v,SK[1]+v,SK[2]+v]});
  tile('pl_pants',(x,y,R)=>{const v=Nz(R,10);if(y>12)return[50+v,40+v,34+v];return[60+v,74+v,62+v]});
  // ---------- item sprites ----------
  const T=(h,H,k)=>({h,H,k,s:[150,110,60],b:[96,68,34]});
  const TIER=[T([150,115,60],[190,150,90],[100,75,40]),T([130,130,130],[175,175,175],[80,80,80]),T([215,215,215],[255,255,255],[140,140,140]),T([250,212,60],[255,248,160],[180,130,20]),T([80,225,215],[200,255,250],[30,140,140])];
  const TOOLMAP={
   pick:['................','.....kkkkkk.....','...kkHHHHHHkk...','..kHhhhhhhhhHk..','..khk...sb.khhk.','..kk...sb...kHk.','..k...sb.....kk.','.....sb.......k.','....sb..........','...sb...........','..sb............','.sb.............','sb..............','b...............','................','................'],
   axe:['................','.......kkk......','......kHHhk.....','.....kHhhhhk....','.....khhhhsb....','......khhsb.....','.......ksb......','......sb........','.....sb.........','....sb..........','...sb...........','..sb............','.sb.............','sb..............','b...............','................'],
   shovel:['................','...........kkk..','..........kHHhk.','.........kHhhhk.','.........khhhk..','.........khhk...','........sbkk....','.......sb.......','......sb........','.....sb.........','....sb..........','...sb...........','..sb............','.sb.............','.b..............','................'],
   sword:['................','.............kk.','............kHk.','...........kHhk.','..........kHhk..','.........kHhk...','........kHhk....','.......kHhk.....','..k...kHhk......','..kk.kHhk.......','...kkHhk........','....bbk.........','...sbkk.........','..sb..kk........','.sb.............','................'],
   hoe:['................','.......kkkkk....','......kHHHhhk...','......kkkksbk...','.........sb.....','........sb......','.......sb.......','......sb........','.....sb.........','....sb..........','...sb...........','..sb............','.sb.............','sb..............','b...............','................']};
  const TN=['wood','stone','iron','gold','diamond'],TK=['pick','axe','shovel','sword','hoe'];
  for(let t=0;t<5;t++)for(const k of TK)sprite('i_'+TN[t]+'_'+k,TOOLMAP[k],TIER[t]);
  const M={
   stick:['................','................','.............ab.','............abb.','...........abb..','..........abb...','.........abb....','........abb.....','.......abb......','......abb.......','.....abb........','....abb.........','...abb..........','..abb...........','..bb............','................'],
   ingot:['................','................','................','................','................','.....IIIIIIII...','....IiiiiiiiId..','...IiiiiiiiiIdd.','..IIIIIIIIIIddd.','..idddddddddddd.','..iiiiiiiiiidd..','..ddddddddddd...','................','................','................','................'],
   lump:['................','................','................','......iiii......','....iiIIiii.....','...iIIiiiiid....','...iIiiiddiid...','..iiiiiidiiidd..','..iiiidiiiiid...','..diiiiiiiidd...','...ddiiiiidd....','....dddiddd.....','......ddd.......','................','................','................'],
   gem:['................','................','.....dddddd.....','....dIIiiiId....','...dIiiIiiiid...','..dIiiIiiiiiid..','..ddddddddddddd.','...diiiiiiiid...','....diiiiiid....','.....diiiid.....','......diid......','.......dd.......','................','................','................','................'],
   apple:['................','.......g........','.......gG.......','.....rrbrr......','....rRRrrrrr....','...rRRrrrrrrr...','...rRrrrrrrrr...','...rrrrrrrrrd...','...rrrrrrrrrd...','...rrrrrrrrdd...','....rrrrrrdd....','.....rrdrdd.....','................','................','................','................'],
   wheat:['................','.........y.y....','.......y.yy.y...','......yy.Yy.yy..','.....yYyyYyyy...','......yyYYyy....','.......yYYy.....','.......gYg......','......g.g.g.....','.....g..g..g....','....g...g...g...','...g....g....g..','..g.....g.......','................','................','................'],
   seeds:['................','................','................','.....g...G......','...G...g....g...','.......G..g.....','....g.......G...','..g....g.G......','.....G.....g....','...g...G..g.....','......g.....G...','....G...g.......','................','................','................','................'],
   bread:['................','................','................','................','....bbbbbbbb....','...bBBbBBbBBb...','..bBccBccBccBb..','..bcccccccccdb..','..bccccccccdddb.','..dddddddddddd..','................','................','................','................','................','................'],
   meat:['................','................','.....ppppp......','....pPPPPpp.....','...pPpppppppw...','..pPppppppppww..','..pppppppppppw..','..ppppppppppw...','...pppppppppw...','....dpppppdw....','.....ddddww.....','................','................','................','................','................'],
   drum:['................','................','................','.....mmmm.......','....mMMmmm......','...mMmmmmmm.....','...mmmmmmmmd....','...mmmmmmmmd....','....mmmmmdd.....','.....dddddw.....','.........ww.....','..........ww....','..........wWw...','...........ww...','................','................'],
   string:['................','..............w.','............ww..','...........w....','..........w.....','.........w......','........ww......','.......w........','......w.........','.....w..........','....ww..........','...w............','..w.............','.w..............','................','................'],
   powder:['................','................','................','................','.........g......','.......gGgg.....','......gGggdg....','.....ggggdgdg...','....gGgdgggdgg..','...ggdgggdggdg..','..gggggdgggggdg.','..dgdgggdgdgdgd.','................','................','................','................'],
   feather:['................','.............w..','...........wWw..','..........wWWw..','.........wWWw...','........wWWw....','.......wWWw.....','......wWWw......','.....wWWw.......','....wWWw........','....wWw.........','...gwW..........','..g.............','.g..............','................','................'],
   leather:['................','................','...l.llllll.l...','...lLLLLLLLLl...','....lLlllllll...','....llllllll....','...llllllllll...','...llllllllll...','....llllllll....','...llllllllll...','...ldlllllldl...','...l.lddddl.l...','................','................','................','................'],
   bone:['................','............ww..','...........wWWw.','...........wWw..','..........wW....','.........wW.....','........wW......','.......wW.......','......wW........','.....wW.........','....wW..........','..wWw...........','.wWWw...........','..ww............','................','................'],
   arrow:['................','............ss..','...........sSs..','..........sSs...','.........bbs....','........bb......','.......bb.......','......bb........','.....bb.........','....bb..........','...bb...........','.fbb............','.ff.............','fff.............','................','................'],
   melon:['................','................','................','..g.............','..gr............','..grr...........','..grrr..........','..grbrr.........','..grrrrr........','..grrbrrr.......','..grrrrrrr......','..grrrrbrrr.....','..gggggggggg....','................','................','................'],
   flint_steel:['................','................','....kkk.........','...kIIIk........','...kI..kI.......','....k...kI......','.........kI.....','..........kI....','...........kk...','......ff........','.....fFff.......','....fFfff.......','....ffffd.......','.....fdd........','................','................'],
   shears:['................','................','...........kk...','..........kIk...','.........kIk....','........kIk.....','...kk..kIk......','..kIIkkIk.......','..kkIIIk........','....kII.........','...rrk.rr.......','..r..r.r.r......','..r..r.r..r.....','...rr...rr......','................','................'],
   book:['................','................','...bbbbbbbbbb...','..bBBBBBBBBBbw..','..bBBBBBBBBBbw..','..bBBByyBBBBbw..','..bBBByyBBBBbw..','..bBBBBBBBBBbw..','..bBBBBBBBBBbw..','..bBBBBBBBBBbw..','..bBBBBBBBBBbw..','..bbbbbbbbbbbw..','...wwwwwwwwwww..','................','................','................'],
   dust:['................','................','................','................','......y.........','....y.YyY..y....','...yYyyyyYy.....','....yyYyyyyyY...','..YyyyyyYyyyy...','...yyyYyyyyy....','....yYyyyyY.y...','.....y..y.......','................','................','................','................'],
   ball:['................','................','................','................','......wwww......','.....wWWwww.....','....wWwwwwwb....','....wwwwwwwb....','....wwwwwwbb....','.....wwwwbb.....','......bbbb......','................','................','................','................','................'],
   meal:['................','................','................','................','.........w......','.......wWww.....','......wWwwbw....','.....wwwwbwbw...','....wWwbwwwbww..','...wwbwwwbwwbw..','..wwwwwbwwwwwbw.','..bwbwwwbwbwbwb.','................','................','................','................'],
  };
  const P=(o)=>o;
  sprite('i_stick',M.stick,{a:[150,110,60],b:[100,70,35]});
  sprite('i_coal',M.lump,{i:[44,44,46],I:[90,90,96],d:[20,20,22]});
  sprite('i_charcoal',M.lump,{i:[60,50,40],I:[100,86,70],d:[30,24,18]});
  sprite('i_raw_iron',M.lump,{i:[200,160,130],I:[230,200,170],d:[140,100,80]});
  sprite('i_raw_gold',M.lump,{i:[240,200,60],I:[255,240,150],d:[180,130,30]});
  sprite('i_iron_ingot',M.ingot,{i:[200,200,200],I:[255,255,255],d:[130,130,130]});
  sprite('i_gold_ingot',M.ingot,{i:[245,205,60],I:[255,250,170],d:[180,130,20]});
  sprite('i_diamond',M.gem,{i:[90,230,220],I:[220,255,252],d:[30,140,140]});
  sprite('i_flint',M.gem,{i:[70,70,72],I:[130,130,135],d:[30,30,32]});
  sprite('i_apple',M.apple,{g:[90,60,30],G:[60,150,40],b:[110,30,20],r:[210,30,30],R:[255,120,110],d:[140,20,20]});
  sprite('i_wheat',M.wheat,{y:[210,180,70],Y:[240,220,120],g:[150,140,60]});
  sprite('i_seeds',M.seeds,{g:[90,150,50],G:[60,110,30]});
  sprite('i_bread',M.bread,{b:[150,90,30],B:[200,140,60],c:[220,170,90],d:[110,60,20]});
  const meatPal=(p,P2,d)=>({p,P:P2,d,w:[245,235,220]});
  sprite('i_pork',M.meat,meatPal([240,140,140],[255,190,190],[200,90,90]));
  sprite('i_cooked_pork',M.meat,meatPal([190,120,70],[220,160,100],[130,70,40]));
  sprite('i_beef',M.meat,meatPal([200,50,50],[240,100,100],[140,30,30]));
  sprite('i_steak',M.meat,meatPal([130,80,40],[170,110,60],[80,46,20]));
  sprite('i_mutton',M.meat,meatPal([220,80,80],[250,130,130],[160,50,50]));
  sprite('i_cooked_mutton',M.meat,meatPal([170,100,60],[200,140,90],[110,60,30]));
  sprite('i_rotten',M.meat,meatPal([120,140,70],[160,170,100],[80,90,40]));
  sprite('i_chicken',M.drum,{m:[250,200,180],M:[255,230,215],d:[220,160,140],w:[245,240,230],W:[255,255,255]});
  sprite('i_cooked_chicken',M.drum,{m:[200,130,60],M:[230,170,90],d:[150,90,40],w:[245,240,230],W:[255,255,255]});
  sprite('i_string',M.string,{w:[240,240,240]});
  sprite('i_gunpowder',M.powder,{g:[90,90,90],G:[140,140,140],d:[50,50,50]});
  sprite('i_feather',M.feather,{w:[235,235,235],W:[255,255,255],g:[150,150,150]});
  sprite('i_leather',M.leather,{l:[150,80,40],L:[190,110,60],d:[100,50,25]});
  sprite('i_bone',M.bone,{w:[225,225,210],W:[250,250,245]});
  sprite('i_arrow',M.arrow,{s:[90,90,90],S:[180,180,180],b:[150,110,60],f:[240,240,240]});
  sprite('i_melon',M.melon,{g:[80,150,40],r:[230,60,60],b:[30,20,20]});
  sprite('i_flint_steel',M.flint_steel,{k:[100,100,100],I:[210,210,210],f:[70,70,72],F:[130,130,135],d:[30,30,32]});
  sprite('i_shears',M.shears,{k:[110,110,110],I:[220,220,220],r:[170,40,40]});
  sprite('i_book',M.book,{b:[110,60,30],B:[150,80,40],y:[230,200,80],w:[240,236,220]});
  sprite('i_glowdust',M.dust,{y:[240,200,80],Y:[255,240,150]});
  sprite('i_snowball',M.ball,{w:[245,250,255],W:[255,255,255],b:[200,215,235]});
  sprite('i_bonemeal',M.meal,{w:[240,240,230],W:[255,255,255],b:[200,200,190]});
  const BKT=['................','................','................','...kkkkkkkkkk...','..kIIIIIIIIIIk..','..kiLLLLLLLLik..','..kiLLLLLLLLik..','...kiiiiiiiik...','...kiiiiiiiik...','....kiiiiiik....','....kiiiiiik....','.....kkkkkk.....','................','................','................','................'];
  const bp=(L)=>({k:[60,60,64],I:[220,220,225],i:[170,170,176],L});
  sprite('i_bucket',BKT,bp([70,70,74]));sprite('i_water_bucket',BKT,bp([50,100,220]));sprite('i_lava_bucket',BKT,bp([250,120,20]));
  sprite('i_carrot',['................','...........g.g..','..........gGg...','.........ggg.g..','........oog.....','.......oOoo.....','......oOooo.....','.....oOood......','....oOood.......','...ooood........','..oood..........','..ood...........','..od............','................','................','................'],{g:[60,150,40],G:[100,190,60],o:[240,130,30],O:[255,180,90],d:[190,90,20]});

}
buildAtlas();

/* =================== BLOCKS =================== */
const BL=[];const B={AIR:0};
const FACEDIR=[0,1,4,5]; // facing index -> FACES index (+X,-X,+Z,-Z)
function defB(id,key,name,tex,o){B[key]=id;const t=Array.isArray(tex)?tex:[tex,tex,tex];
  BL[id]=Object.assign({id,key,name,top:t[0],side:t[1],bottom:t[2],solid:1,trans:0,liquid:0,light:0,hard:1,tool:null,lvl:0,snd:'stone',render:'cube',h:1,creative:1,drop:null,support:null,stack:64,fuel:0},o||{})}
const W_=(n)=>({snd:'wood',tool:'axe',hard:n});
defB(1,'GRASS','Grass Block',['grass_top','grass_side','dirt'],{hard:.6,tool:'shovel',snd:'grass',drop:()=>[[2,1]]});
defB(2,'DIRT','Dirt','dirt',{hard:.5,tool:'shovel',snd:'gravel'});
defB(3,'STONE','Stone','stone',{hard:1.5,tool:'pick',lvl:1,drop:()=>[[4,1]]});
defB(4,'COBBLE','Cobblestone','cobble',{hard:2,tool:'pick',lvl:1});
defB(5,'LOG','Oak Log',['log_top','log_side','log_top'],Object.assign(W_(2),{fuel:15}));
defB(6,'PLANKS','Oak Planks','planks',Object.assign(W_(2),{fuel:15}));
defB(7,'LEAVES','Oak Leaves','leaves',{hard:.2,tool:'hoe',snd:'grass',trans:1,drop:'leaves'});
defB(8,'SAND','Sand','sand',{hard:.5,tool:'shovel',snd:'sand',fall:1});
defB(9,'WATER','Water','water',{solid:0,trans:1,liquid:1,hard:-1,snd:'grass'});
defB(10,'GLASS','Glass','glass',{hard:.3,snd:'glass',trans:1,drop:()=>[]});
defB(11,'BRICK','Bricks','brick',{hard:2,tool:'pick',lvl:1});
defB(12,'SNOWGRASS','Snowy Grass Block',['snow','snow_side','dirt'],{hard:.6,tool:'shovel',snd:'snow',drop:()=>[[2,1]]});
defB(13,'BEDROCK','Bedrock','bedrock',{hard:-1});
defB(14,'COAL','Coal Ore','coal',{hard:3,tool:'pick',lvl:1,drop:()=>[[257,1]]});
defB(15,'IRON','Iron Ore','iron',{hard:3,tool:'pick',lvl:2,drop:()=>[[259,1]]});
defB(16,'GOLD','Gold Ore','gold',{hard:3,tool:'pick',lvl:3,drop:()=>[[260,1]]});
defB(17,'DIAMOND','Diamond Ore','diamond',{hard:3,tool:'pick',lvl:3,drop:()=>[[263,1]]});
defB(18,'GRAVEL','Gravel','gravel',{hard:.6,tool:'shovel',snd:'gravel',fall:1,drop:()=>Math.random()<.1?[[264,1]]:[[18,1]]});
defB(19,'SANDSTONE','Sandstone',['ss_top','ss_side','ss_top'],{hard:.8,tool:'pick',lvl:1});
defB(20,'STONEBRICK','Stone Bricks','stonebrick',{hard:1.5,tool:'pick',lvl:1});
const WOOLN=['White','Red','Blue','Green','Yellow','Black'],WOOLT=['wool_w','wool_r','wool_b','wool_g','wool_y','wool_k'];
for(let i=0;i<6;i++)defB(21+i,'WOOL'+i,WOOLN[i]+' Wool',WOOLT[i],{hard:.8,snd:'cloth',fuel:5,shearable:1});
B.WOOL_W=21;
defB(27,'CACTUS','Cactus',['cactus_top','cactus_side','cactus_top'],{hard:.4,snd:'cloth',support:'cactus'});
defB(28,'BOOKSHELF','Bookshelf',['planks','bookshelf','planks'],Object.assign(W_(1.5),{fuel:15,drop:()=>[[287,3]]}));
defB(29,'GLOW','Glowstone','glow',{hard:.3,snd:'glass',light:15,drop:()=>[[288,randi(2,4)]]});
defB(30,'SNOW','Snow Block','snow',{hard:.2,tool:'shovel',snd:'snow',needTool:1,drop:()=>[[289,4]]});
defB(31,'BIRCH','Birch Log',['birch_top','birch_side','birch_top'],Object.assign(W_(2),{fuel:15}));
defB(32,'ICE','Ice','ice',{hard:.5,tool:'pick',snd:'glass',drop:()=>[],melts:1});
defB(33,'OBSIDIAN','Obsidian','obsidian',{hard:50,tool:'pick',lvl:4,resist:1});
defB(34,'GOLDB','Block of Gold','gold_block',{hard:3,tool:'pick',lvl:3});
defB(35,'DIAMONDB','Block of Diamond','diamond_block',{hard:5,tool:'pick',lvl:3});
defB(36,'IRONB','Block of Iron','iron_block',{hard:5,tool:'pick',lvl:2});
defB(37,'PUMPKIN','Pumpkin',['pumpkin_top','pumpkin_side','pumpkin_top'],W_(1));
defB(38,'MELON','Melon',['melon_top','melon_side','melon_top'],Object.assign(W_(1),{drop:()=>[[284,randi(3,7)]]}));
defB(39,'TNT','TNT',['tnt_top','tnt_side','tnt_bottom'],{hard:0,snd:'grass'});
defB(40,'BIRCH_PLANKS','Birch Planks','planks_birch',Object.assign(W_(2),{fuel:15}));
defB(41,'BIRCH_LEAVES','Birch Leaves','leaves_birch',{hard:.2,tool:'hoe',snd:'grass',trans:1,drop:'leaves'});
defB(42,'CRAFTING','Crafting Table',['crafting_top','crafting_side','planks'],Object.assign(W_(2.5),{fuel:15,use:'craft'}));
defB(43,'FARMLAND','Farmland',['farmland','dirt','dirt'],{hard:.6,tool:'shovel',snd:'gravel',render:'half',h:15/16,drop:()=>[[2,1]],creative:0});
defB(44,'FARMLAND_WET','Farmland',['farmland_wet','dirt','dirt'],{hard:.6,tool:'shovel',snd:'gravel',render:'half',h:15/16,drop:()=>[[2,1]],creative:0});
const PLANT={solid:0,trans:1,render:'cross',hard:0,snd:'grass'};
defB(45,'TALLGRASS','Grass','tallgrass',Object.assign({},PLANT,{support:'soil',drop:()=>Math.random()<.125?[[267,1]]:[],shearDrop:1}));
defB(46,'DANDELION','Dandelion','dandelion',Object.assign({},PLANT,{support:'soil'}));
defB(47,'POPPY','Poppy','poppy',Object.assign({},PLANT,{support:'soil'}));
defB(48,'SAPLING','Oak Sapling','sapling',Object.assign({},PLANT,{support:'soil',fuel:5,tick:'sapling'}));
defB(49,'BIRCH_SAPLING','Birch Sapling','sapling_birch',Object.assign({},PLANT,{support:'soil',fuel:5,tick:'sapling'}));
for(let s=0;s<8;s++)defB(50+s,'WHEAT'+s,'Wheat Crops','wheat'+(s<2?0:s<4?1:s<7?2:3),Object.assign({},PLANT,{support:'farm',creative:0,tick:'crop',
  drop:s<7?()=>[[267,1]]:()=>{let n=1;for(let i=0;i<3;i++)if(Math.random()<.57)n++;return[[266,1],[267,n]]}}));
B.WHEAT_RIPE=57;
defB(58,'TORCH','Torch','torch',{solid:0,trans:1,render:'torch',hard:0,snd:'wood',light:14,support:'below'});
for(let d=0;d<4;d++)defB(59+d,'WTORCH'+d,'Torch','torch',{solid:0,trans:1,render:'torch',hard:0,snd:'wood',light:14,support:'wall',wall:d,creative:0,drop:()=>[[58,1]]});
for(let d=0;d<4;d++){defB(63+d,'FURNACE'+d,'Furnace',['furnace_top','furnace_side','furnace_top'],{hard:3.5,tool:'pick',lvl:1,front:'furnace_front',face:d,use:'furnace',creative:d===0?1:0,drop:()=>[[63,1]]});
  defB(67+d,'FURNACEL'+d,'Furnace',['furnace_top','furnace_side','furnace_top'],{hard:3.5,tool:'pick',lvl:1,front:'furnace_front_lit',face:d,use:'furnace',light:13,creative:0,drop:()=>[[63,1]]});
  defB(71+d,'CHEST'+d,'Chest',['chest_top','chest_side','chest_top'],Object.assign(W_(2.5),{front:'chest_front',face:d,use:'chest',fuel:15,creative:d===0?1:0,drop:()=>[[71,1]]}));}
B.FURNACE=63;B.CHEST=71;
defB(75,'BED','Bed',['bed_top','bed_side','planks'],{hard:.2,snd:'wood',render:'half',h:9/16,trans:1,use:'bed',stack:1});
defB(76,'LAVA','Lava','lava',{solid:0,trans:1,liquid:1,hard:-1,light:15,snd:'grass'});
for(let s=0;s<4;s++)defB(77+s,'CARROT'+s,'Carrots','carrot'+s,Object.assign({},PLANT,{support:'farm',creative:0,tick:'crop',drop:s<3?()=>[[294,1]]:()=>[[294,randi(2,5)]]}));

const NB=256,SOLID=new Uint8Array(NB),OPQ=new Uint8Array(NB),LIQ=new Uint8Array(NB),LIGHT=new Uint8Array(NB),SKYB=new Uint8Array(NB),BT=new Uint16Array(NB*4),COLH=new Float32Array(NB).fill(1),RTYPE=new Uint8Array(NB);
// RTYPE: 0 cube,1 cross,2 torch,3 half,4 liquid
for(const b of BL){if(!b)continue;const i=b.id;
  if(b.render!=='cube')b.trans=1;
  SOLID[i]=b.solid;OPQ[i]=b.solid&&!b.trans?1:0;LIQ[i]=b.liquid;LIGHT[i]=b.light;
  SKYB[i]=(OPQ[i]||b.key.indexOf('LEAVES')>=0||b.liquid)?1:0;
  BT[i*4]=TILES[b.top];BT[i*4+1]=TILES[b.side];BT[i*4+2]=TILES[b.bottom];BT[i*4+3]=b.front?TILES[b.front]:TILES[b.side];
  COLH[i]=b.render==='half'?b.h:1;RTYPE[i]=b.liquid?4:b.render==='cross'?1:b.render==='torch'?2:b.render==='half'?3:0;
  if(b.render==='half')b.solid=1,SOLID[i]=1;
}
const isLeaves=id=>id===B.LEAVES||id===B.BIRCH_LEAVES;
const isLog=id=>id===B.LOG||id===B.BIRCH;
const isWheat=id=>id>=50&&id<=57;
const isCrop=id=>(id>=50&&id<=57)||(id>=77&&id<=80),cropRipe=id=>id===57||id===80,cropMax=id=>id<=57?57:80;
const isWater=id=>id===9,isLava=id=>id===76;
const isSoil=id=>id===B.GRASS||id===B.DIRT||id===B.SNOWGRASS||id===B.FARMLAND||id===B.FARMLAND_WET;
const isFurnace=id=>id>=63&&id<=70,isChest=id=>id>=71&&id<=74,isWallTorch=id=>id>=59&&id<=62;

/* =================== ITEMS =================== */
const IT={};    // id -> def  (blocks are items too)
function defI(id,key,name,tex,o){IT[id]=Object.assign({id,key,name,tex:TILES[tex],stack:64},o||{});B[key]=id}
for(const b of BL){if(!b)continue;IT[b.id]={id:b.id,key:b.key,name:b.name,block:b.id,stack:b.stack||64,fuel:b.fuel,creative:b.creative&&!b.liquid?1:(b.liquid?1:0),
  flat:(b.render==='cross'||b.render==='torch')?TILES[b.top]:null}}
IT[9].creative=1;IT[13].creative=1;IT[76].creative=1;
defI(256,'STICK','Stick','i_stick',{fuel:5});
defI(257,'COAL_I','Coal','i_coal',{fuel:80});
defI(258,'CHARCOAL','Charcoal','i_charcoal',{fuel:80});
defI(259,'RAW_IRON','Raw Iron','i_raw_iron');
defI(260,'RAW_GOLD','Raw Gold','i_raw_gold');
defI(261,'IRON_INGOT','Iron Ingot','i_iron_ingot');
defI(262,'GOLD_INGOT','Gold Ingot','i_gold_ingot');
defI(263,'DIAMOND_I','Diamond','i_diamond');
defI(264,'FLINT','Flint','i_flint');
defI(265,'APPLE','Apple','i_apple',{food:[4,2.4]});
defI(266,'WHEAT_I','Wheat','i_wheat');
defI(267,'SEEDS','Wheat Seeds','i_seeds',{plant:50});
defI(268,'BREAD','Bread','i_bread',{food:[5,6]});
defI(269,'PORK','Raw Porkchop','i_pork',{food:[3,1.8]});
defI(270,'COOKED_PORK','Cooked Porkchop','i_cooked_pork',{food:[8,12.8]});
defI(271,'BEEF','Raw Beef','i_beef',{food:[3,1.8]});
defI(272,'STEAK','Steak','i_steak',{food:[8,12.8]});
defI(273,'CHICKEN','Raw Chicken','i_chicken',{food:[2,1.2]});
defI(274,'COOKED_CHICKEN','Cooked Chicken','i_cooked_chicken',{food:[6,7.2]});
defI(275,'MUTTON','Raw Mutton','i_mutton',{food:[2,1.2]});
defI(276,'COOKED_MUTTON','Cooked Mutton','i_cooked_mutton',{food:[6,9.6]});
defI(277,'ROTTEN','Rotten Flesh','i_rotten',{food:[4,.8]});
defI(278,'STRING','String','i_string');
defI(279,'GUNPOWDER','Gunpowder','i_gunpowder');
defI(280,'FEATHER','Feather','i_feather');
defI(281,'LEATHER','Leather','i_leather');
defI(282,'BONE','Bone','i_bone');
defI(283,'ARROW','Arrow','i_arrow');
defI(284,'MELON_SLICE','Melon Slice','i_melon',{food:[2,1.2]});
defI(285,'FLINT_STEEL','Flint and Steel','i_flint_steel',{stack:1,dur:64});
defI(286,'SHEARS','Shears','i_shears',{stack:1,dur:238});
defI(287,'BOOK','Book','i_book');
defI(288,'GLOWDUST','Glowstone Dust','i_glowdust');
defI(289,'SNOWBALL','Snowball','i_snowball',{stack:16});
defI(290,'BONEMEAL','Bone Meal','i_bonemeal');
defI(291,'BUCKET','Bucket','i_bucket',{stack:16});
defI(292,'WATER_BUCKET','Water Bucket','i_water_bucket',{stack:1});
defI(293,'LAVA_BUCKET','Lava Bucket','i_lava_bucket',{stack:1,fuel:1000});
defI(294,'CARROT_I','Carrot','i_carrot',{food:[3,3.6],plant:77});
const TIERN=['Wooden','Stone','Iron','Golden','Diamond'],TIERK=['wood','stone','iron','gold','diamond'];
const TYPEN=['Pickaxe','Axe','Shovel','Sword','Hoe'],TYPEK=['pick','axe','shovel','sword','hoe'];
const T_SPEED=[2,4,6,12,8],T_LVL=[1,2,3,1,4],T_DUR=[59,131,250,32,1561];
const T_DMG={pick:[3,4,5,3,6],axe:[4,5,6,4,7],shovel:[2,3,4,2,5],sword:[5,6,7,5,8],hoe:[2,3,4,2,5]};
const toolId=(t,k)=>300+t*5+k;
for(let t=0;t<5;t++)for(let k=0;k<5;k++){const ty=TYPEK[k];
  defI(toolId(t,k),(TIERK[t]+'_'+ty).toUpperCase(),TIERN[t]+' '+TYPEN[k],'i_'+TIERK[t]+'_'+ty,{stack:1,dur:T_DUR[t],tool:{type:ty,tier:t,speed:T_SPEED[t],lvl:T_LVL[t],dmg:T_DMG[ty][t]},fuel:t===0?10:0})}
const itemName=id=>IT[id]?IT[id].name:'?';
const maxStack=id=>IT[id]?IT[id].stack:64;

/* =================== RECIPES =================== */
const K={P:[6,40],L:[5,31],S:[256],C:[4],I:[261],G:[262],D:[263],W:[266],WO:[21,22,23,24,25,26],CO:[257,258],ST:[278],SA:[8],STN:[3],GP:[279],FL:[264],FE:[280],BK:[287],GD:[288],SB:[289],MS:[284],BN:[282]};
const RECIPES=[];
function R(out,n,shape,key){RECIPES.push({out,n,shape,key})}
function SL(out,n,ings){RECIPES.push({out,n,shapeless:ings})}
SL(6,4,[K.L.slice(0,1)]);SL(40,4,[[31]]);
R(256,4,['P','P'],{P:K.P});
R(42,1,['PP','PP'],{P:K.P});
R(58,4,['C','S'],{C:K.CO,S:K.S});
R(63,1,['CCC','C C','CCC'],{C:K.C});
R(71,1,['PPP','P P','PPP'],{P:K.P});
{const mats=[K.P,K.C,K.I,K.G,K.D];const shapes=[['MMM',' S ',' S '],['MM','MS',' S'],['M','S','S'],['M','M','S'],['MM',' S',' S']];
 for(let k=0;k<5;k++)for(let t=0;t<5;t++)R(toolId(t,k),1,shapes[k],{M:mats[t],S:K.S})}
R(268,1,['WWW'],{W:K.W});
R(75,1,['WWW','PPP'],{W:K.WO,P:K.P});
R(21,1,['SS','SS'],{S:K.ST});
R(19,1,['SS','SS'],{S:K.SA});
R(20,4,['SS','SS'],{S:K.STN});
R(36,1,['III','III','III'],{I:K.I});SL(261,9,[[36]]);
R(34,1,['III','III','III'],{I:K.G});SL(262,9,[[34]]);
R(35,1,['III','III','III'],{I:K.D});SL(263,9,[[35]]);
R(39,1,['GSG','SGS','GSG'],{G:K.GP,S:K.SA});
SL(285,1,[K.I,K.FL]);
R(286,1,[' I','I '],{I:K.I});
R(29,1,['DD','DD'],{D:K.GD});
R(30,1,['SS','SS'],{S:K.SB});
R(28,1,['PPP','BBB','PPP'],{P:K.P,B:K.BK});
R(283,4,['F','S','E'],{F:K.FL,S:K.S,E:K.FE});
R(38,1,['MMM','MMM','MMM'],{M:K.MS});
SL(290,3,[K.BN]);
R(291,1,['I I',' I '],{I:K.I});
const SMELT={8:10,4:3,259:261,260:262,15:261,16:262,14:257,17:263,5:258,31:258,269:270,271:272,273:274,275:276};
const SMELT_TIME=10;
function fuelOf(id){const d=IT[id];return d&&d.fuel?d.fuel:0}

/* recipe matching: grid = array of item ids (0 = empty), size w x w */
function matchRecipe(grid,w){
  let minx=w,miny=w,maxx=-1,maxy=-1,count=0;
  for(let y=0;y<w;y++)for(let x=0;x<w;x++)if(grid[y*w+x]){count++;if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y}
  if(!count)return null;
  const gw=maxx-minx+1,gh=maxy-miny+1;
  for(const r of RECIPES){
    if(r.shapeless){if(r.shapeless.length!==count)continue;const used=new Array(r.shapeless.length).fill(false);let ok=true;
      for(let i=0;i<w*w&&ok;i++){const id=grid[i];if(!id)continue;let f=false;for(let j=0;j<r.shapeless.length;j++)if(!used[j]&&r.shapeless[j].indexOf(id)>=0){used[j]=true;f=true;break}if(!f)ok=false}
      if(ok)return r;continue}
    const sh=r.shape,rh=sh.length,rw=sh[0].length;if(rw!==gw||rh!==gh)continue;
    for(const mir of [false,true]){let ok=true;
      for(let y=0;y<rh&&ok;y++)for(let x=0;x<rw&&ok;x++){const ch=sh[y][mir?rw-1-x:x];const id=grid[(y+miny)*w+(x+minx)];
        if(ch===' '){if(id)ok=false}else{if(!id||r.key[ch].indexOf(id)<0)ok=false}}
      if(ok)return r}
  }
  return null;
}
function recipeSize(r){if(r.shapeless)return r.shapeless.length<=4?2:3;return Math.max(r.shape.length,r.shape[0].length)}
