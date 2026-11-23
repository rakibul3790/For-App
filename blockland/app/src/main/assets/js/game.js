'use strict';
/* BlockLand — controls, mining/placing/using, game modes, worlds, menus, saving, main loop */
const DEF_SET={rd:5,sens:1,autoJump:true,clouds:true,res:1,aim:'touch',sound:true,bob:true,fps:false,hand:true,view:0,weather:true};
const S=Object.assign({},DEF_SET,loadJSON('bl_settings',{}));
function saveSettings(){saveJSON('bl_settings',S)}
let state='title',frameNo=0,hover=null,brk=null,eating=0,sneakOn=false,lastJumpTap=0;
function vibrate(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
let toastT=0;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),1800)}
function rd(){return W&&W.demo?Math.min(S.rd,4):S.rd}
function setFly(v){P.fly=(v&&!survival())||spectator();P.vy=0;$('bFly').classList.toggle('on',P.fly);updateButtons()}
function updateButtons(){const sp=spectator(),cr=W&&W.mode==='creative';if(sp)P.fly=true;$('bFly').classList.toggle('hide',!cr);$('bDown').classList.toggle('hide',!P.fly);$('bSneak').classList.toggle('hide',P.fly);$('bSneak').classList.toggle('on',sneakOn);
  $('hotbar').classList.toggle('hide',sp);$('cross').classList.toggle('hide',sp||S.aim!=='cross');$('bView').classList.toggle('on',S.view>0)}
function swingArm(){if(P.swing<=0||P.swing>.55)P.swing=.001}

/* ---------- touch controls ---------- */
let joyId=null,lookId=null,look=null,joy0={x:0,y:0};
const joyEl=$('joy'),knob=$('knob'),ringEl=$('ring');const joyHome={x:0,y:0};
function placeJoyHome(){joyHome.x=Math.max(innerWidth*.14,Math.min(innerWidth,innerHeight)*.24);joyHome.y=innerHeight-Math.max(innerHeight*.27,90);
  if(joyId===null){joyEl.style.left=joyHome.x+'px';joyEl.style.top=joyHome.y+'px'}}
const tl=$('touch');
tl.addEventListener('touchstart',e=>{e.preventDefault();if(state!=='play'||P.dead)return;audioUnlock();
  for(const t of e.changedTouches){
    if(joyId===null&&t.clientX<innerWidth*.42&&t.clientY>innerHeight*.18){joyId=t.identifier;joyEl.style.left=t.clientX+'px';joyEl.style.top=t.clientY+'px';joyEl.classList.add('act');joy0={x:t.clientX,y:t.clientY};knob.style.transform='translate(0,0)'}
    else if(lookId===null){lookId=t.identifier;look={x:t.clientX,y:t.clientY,t0:performance.now(),moved:0,acting:false,last:0}}
  }},{passive:false});
tl.addEventListener('touchmove',e=>{e.preventDefault();if(state!=='play')return;
  for(const t of e.changedTouches){
    if(t.identifier===joyId){const r=innerHeight*.13;let dx=t.clientX-joy0.x,dy=t.clientY-joy0.y;const l=Math.hypot(dx,dy);if(l>r){dx*=r/l;dy*=r/l}
      knob.style.transform='translate('+dx+'px,'+dy+'px)';input.jx=dx/r;input.jy=dy/r}
    else if(t.identifier===lookId&&look){const dx=t.clientX-look.x,dy=t.clientY-look.y;look.moved+=Math.abs(dx)+Math.abs(dy);look.x=t.clientX;look.y=t.clientY;
      if(look.moved>12||look.acting){const k=.0052*S.sens*(360/Math.max(320,Math.min(innerWidth,innerHeight)));P.yaw-=dx*k;P.pitch=clamp(P.pitch-dy*k,-1.55,1.55)}}
  }},{passive:false});
function touchEnd(e){e.preventDefault();
  for(const t of e.changedTouches){
    if(t.identifier===joyId){joyId=null;input.jx=input.jy=0;knob.style.transform='translate(0,0)';joyEl.classList.remove('act');joyEl.style.left=joyHome.x+'px';joyEl.style.top=joyHome.y+'px'}
    else if(t.identifier===lookId){if(look&&state==='play'&&!look.acting&&look.moved<=12&&performance.now()-look.t0<300)tapAction(look.x,look.y);
      lookId=null;look=null;brk=null;stopEating();ringEl.classList.add('hide')}
  }}
tl.addEventListener('touchend',touchEnd,{passive:false});tl.addEventListener('touchcancel',touchEnd,{passive:false});
// mouse + keyboard (desktop / testing)
let mouse=null;
tl.addEventListener('mousedown',e=>{if(state!=='play')return;audioUnlock();mouse={x:e.clientX,y:e.clientY,b:e.button,moved:0,t0:performance.now()};
  if(e.button===0){lookId='m';look={x:e.clientX,y:e.clientY,t0:performance.now(),moved:0,acting:false,last:0,mouse:1}}});
addEventListener('mousemove',e=>{if(!mouse)return;const dx=e.clientX-mouse.x,dy=e.clientY-mouse.y;mouse.moved+=Math.abs(dx)+Math.abs(dy);mouse.x=e.clientX;mouse.y=e.clientY;
  if(look&&look.mouse){look.x=e.clientX;look.y=e.clientY;look.moved=mouse.moved}
  if(mouse.moved>4&&!(look&&look.acting)){P.yaw-=dx*.005*S.sens;P.pitch=clamp(P.pitch-dy*.005*S.sens,-1.55,1.55)}});
addEventListener('mouseup',e=>{if(mouse&&state==='play'){if(mouse.b===2&&mouse.moved<=4)tapAction(e.clientX,e.clientY);
  else if(mouse.b===0&&look&&!look.acting&&mouse.moved<=4&&performance.now()-mouse.t0<300)tapAction(e.clientX,e.clientY)}
  mouse=null;if(lookId==='m'){lookId=null;look=null;brk=null;stopEating();ringEl.classList.add('hide')}});
tl.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{input.keys[e.code]=true;if(state!=='play'){if(e.code==='Escape'||e.code==='KeyE')onBack();return}
  if(e.code==='KeyF')setFly(!P.fly);if(e.code==='KeyE')openInv();if(e.code==='Escape')openPause();if(e.code==='KeyQ')dropHeld(1);
  if(/^Digit[1-9]$/.test(e.code))selectSlot(+e.code.slice(5)-1)});
addEventListener('keyup',e=>{input.keys[e.code]=false});
addEventListener('wheel',e=>{if(state==='play')selectSlot((sel+(e.deltaY>0?1:8))%9)});
function holdBtn(el,on,off){el.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();el.classList.add('down');on&&on()},{passive:false});
  const end=e=>{e.preventDefault();el.classList.remove('down');off&&off()};el.addEventListener('touchend',end,{passive:false});el.addEventListener('touchcancel',end,{passive:false});
  el.addEventListener('mousedown',e=>{e.stopPropagation();el.classList.add('down');on&&on()});el.addEventListener('mouseup',()=>{el.classList.remove('down');off&&off()})}
holdBtn($('bJump'),()=>{audioUnlock();const n=performance.now();if(W.mode==='creative'&&n-lastJumpTap<300){setFly(!P.fly);lastJumpTap=0}else lastJumpTap=n;input.jump=true},()=>input.jump=false);
holdBtn($('bView'),null,()=>{S.view=(S.view+1)%3;saveSettings();updateButtons();toast(['First-person view','Third-person view (back)','Third-person view (front)'][S.view])});
holdBtn($('bDown'),()=>input.down=true,()=>input.down=false);
holdBtn($('bFly'),()=>setFly(!P.fly));
holdBtn($('bSneak'),()=>{sneakOn=!sneakOn;updateButtons()});
holdBtn($('bPause'),null,()=>openPause());
holdBtn($('bAim'),null,()=>{S.aim=S.aim==='touch'?'cross':'touch';saveSettings();applyAim();toast(S.aim==='touch'?'Aim: tap where you touch':'Aim: center crosshair')});
function applyAim(){$('cross').classList.toggle('hide',S.aim!=='cross');$('bAim').classList.toggle('on',S.aim==='cross')}

/* ---------- hotbar ---------- */
const hb=$('hotbar');
function buildHotbar(){
  hb.innerHTML='';
  for(let i=0;i<9;i++){const s=slotEl(inv[i],()=>selectSlot(i),()=>{selectSlot(i);dropHeld(1)},i===sel?'sel':'');hb.appendChild(s)}
  const m=document.createElement('div');m.className='slot more';m.textContent='•••';
  m.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation()},{passive:false});m.addEventListener('touchend',e=>{e.preventDefault();openInv()},{passive:false});m.addEventListener('click',()=>openInv());hb.appendChild(m);
}
function selectSlot(i){if(sel!==i){brk=null;stopEating()}sel=i;buildHotbar();const s=inv[sel];if(s)toast(itemName(s.id))}
function onInvChanged(){if(state==='play')buildHotbar()}
function dropHeld(n){const s=inv[sel];if(!s)return;const c=Math.min(n,s.count);dropItem(P.x,P.y+1.3,P.z,s.id,c,s.dmg,[-Math.sin(P.yaw)*Math.cos(P.pitch)*4,2+Math.sin(P.pitch)*3,-Math.cos(P.yaw)*Math.cos(P.pitch)*4]);
  s.count-=c;if(s.count<=0)inv[sel]=null;onInvChanged()}
function openInv(){if(state!=='play'||spectator())return;openInventory(survival()?'survival':'creative')}

/* ---------- aiming ---------- */
function aimDir(sx,sy){
  if(S.aim==='cross'||sx===undefined||S.view>0){sx=innerWidth/2;sy=innerHeight/2}
  const nx=sx/innerWidth*2-1,ny=1-sy/innerHeight*2,th=Math.tan(cam.fov/2),cx=nx*th*cam.asp,cy=ny*th;
  let d=[cam.r[0]*cx+cam.u[0]*cy+cam.f[0],cam.r[1]*cx+cam.u[1]*cy+cam.f[1],cam.r[2]*cx+cam.u[2]*cy+cam.f[2]];const l=Math.hypot(...d);return d.map(v=>v/l)}
function reach(){return survival()?4.5:5}
function raycast(o,d,maxD,liquids){
  let x=Math.floor(o[0]),y=Math.floor(o[1]),z=Math.floor(o[2]);const sx=d[0]>0?1:-1,sy=d[1]>0?1:-1,sz=d[2]>0?1:-1;
  const tdx=d[0]?Math.abs(1/d[0]):Infinity,tdy=d[1]?Math.abs(1/d[1]):Infinity,tdz=d[2]?Math.abs(1/d[2]):Infinity;
  let tx=d[0]?(d[0]>0?(x+1-o[0]):(o[0]-x))*tdx:Infinity,ty=d[1]?(d[1]>0?(y+1-o[1]):(o[1]-y))*tdy:Infinity,tz=d[2]?(d[2]>0?(z+1-o[2]):(o[2]-z))*tdz:Infinity;
  let nx=0,ny=0,nz=0,t=0;
  for(let i=0;i<64;i++){
    const b=getB(x,y,z);
    if(b&&(!LIQ[b]||liquids)){const rt=RTYPE[b];let hit=true;
      if(rt===1||rt===2){const tt=rayBox(o,d,[x+.2,y,z+.2],[x+.8,y+(rt===2?.65:.8),z+.8]);hit=tt>=0}
      else if(rt===3){const tt=rayBox(o,d,[x,y,z],[x+1,y+COLH[b],z+1]);hit=tt>=0}
      if(hit)return{x,y,z,nx,ny,nz,b,d:t}}
    if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=tdx;nx=-sx;ny=0;nz=0}else if(ty<tz){y+=sy;t=ty;ty+=tdy;nx=0;ny=-sy;nz=0}else{z+=sz;t=tz;tz+=tdz;nx=0;ny=0;nz=-sz}
    if(t>maxD)return null;
  }return null}
function aimAt(sx,sy){const d=aimDir(sx,sy);const blk=raycast(cam.e,d,reach());const mb=rayMobs(cam.e,d,Math.min(3.5,blk?blk.d+.2:3.5));
  if(mb&&(!blk||mb.d<blk.d+.5))return{mob:mb.m};return blk}

/* ---------- actions ---------- */
function tapAction(sx,sy){
  if(P.dead||spectator())return;const h=aimAt(sx,sy);const it=inv[sel],d=it?IT[it.id]:null;swingArm();
  if(it&&(it.id===B.BUCKET||it.id===B.WATER_BUCKET||it.id===B.LAVA_BUCKET)){if(useBucket(sx,sy,it))return}
  if(h&&h.mob){useOnMob(h.mob,it);return}
  if(!h)return;
  const b=h.b,def=BL[b];
  if(def.use&&!P.sneak){useBlock(h);return}
  if(it){
    if(it.id===B.FLINT_STEEL){if(b===B.TNT){setBlock(h.x,h.y,h.z,0);spawnTNT(h.x,h.y,h.z);sfx('flint');damageHeld(1)}else sfx('flint');return}
    if(d.tool&&d.tool.type==='hoe'&&(b===B.GRASS||b===B.DIRT)&&h.ny===1&&!SOLID[getB(h.x,h.y+1,h.z)]){if(RTYPE[getB(h.x,h.y+1,h.z)]===1)setBlock(h.x,h.y+1,h.z,0);setBlock(h.x,h.y,h.z,B.FARMLAND);matSound('gravel','place');damageHeld(1);return}
    if(it.id===B.BONEMEAL){
      if(isCrop(b)&&!cropRipe(b)){setBlock(h.x,h.y,h.z,Math.min(cropMax(b),b+randi(2,5)));boneFx(h);consumeHeld(1);return}
      if(b===B.SAPLING||b===B.BIRCH_SAPLING){if(Math.random()<.45)growTree(h.x,h.y,h.z,b===B.BIRCH_SAPLING);boneFx(h);consumeHeld(1);return}
      if(b===B.GRASS){for(let i=0;i<12;i++){const x=h.x+randi(-3,3),z=h.z+randi(-3,3);let y=h.y+1;if(getB(x,y-1,z)===B.GRASS&&getB(x,y,z)===0)setBlock(x,y,z,Math.random()<.85?B.TALLGRASS:(Math.random()<.5?B.DANDELION:B.POPPY))}boneFx(h);consumeHeld(1);return}
    }
    if(d.plant){if((b===B.FARMLAND||b===B.FARMLAND_WET)&&h.ny===1&&getB(h.x,h.y+1,h.z)===0){setBlock(h.x,h.y+1,h.z,d.plant);matSound('grass','place');consumeHeld(1)}return}
    if(d.block)placeBlock(h,it);
  }
}
function boneFx(h){for(let i=0;i<10;i++)parts.push({x:h.x+Math.random(),y:h.y+Math.random(),z:h.z+Math.random(),vx:0,vy:rand(.5,1.5),vz:0,life:rand(.5,1),t:TILES.grass_top,ou:randi(0,11),ov:randi(0,11),g:-1,s:.06,sh:1.2})}
function useBucket(sx,sy,it){
  const d=aimDir(sx,sy);
  if(it.id===B.BUCKET){const h=raycast(cam.e,d,reach(),true);if(!h||!LIQ[h.b])return false;const full=h.b===B.LAVA?B.LAVA_BUCKET:B.WATER_BUCKET;setBlock(h.x,h.y,h.z,0);sfx('bucket_fill');
    if(survival()){if(it.count>1){it.count--;giveOrDrop(full,1)}else inv[sel]={id:full,count:1,dmg:0};onInvChanged()}return true}
  const h=raycast(cam.e,d,reach());if(!h)return false;let x=h.x+h.nx,y=h.y+h.ny,z=h.z+h.nz;if(RTYPE[h.b]===1){x=h.x;y=h.y;z=h.z}
  const cur=getB(x,y,z);if(cur&&!LIQ[cur]&&RTYPE[cur]!==1)return true;const liq=it.id===B.LAVA_BUCKET?B.LAVA:B.WATER;
  if(cur&&RTYPE[cur]===1)breakNatural(x,y,z);setBlock(x,y,z,liq);sfx('bucket_empty');if(survival()){inv[sel]={id:B.BUCKET,count:1,dmg:0};onInvChanged()}return true}
function useOnMob(m,it){
  if(feedAnimal(m,it))return;
  if(it&&it.id===B.SHEARS&&m.kind==='sheep'&&!m.sheared){m.sheared=true;for(let i=0;i<randi(1,3);i++)dropItem(m.x,m.y+1,m.z,21,1);damageHeld(1);mobSound('sheep','say',m.x,m.y,m.z);return}
  attackMob(m,it);
}
function attackMob(m,it){
  const tool=it&&IT[it.id].tool;let dmg=tool?tool.dmg:1;
  if(!P.ground&&P.vy<0&&!P.water&&!P.fly)dmg*=1.5; // critical hit
  sfx('swing');
  if(hitMob(m,dmg,P.x,P.z)){if(survival()){P.exh+=.1;if(tool)damageHeld(tool.type==='sword'?1:2)}for(let i=0;i<4;i++)parts.push({x:m.x,y:m.y+m.h*.7,z:m.z,vx:rand(-2,2),vy:rand(1,3),vz:rand(-2,2),life:.4,t:TILES.white,ou:0,ov:0,g:10,s:.05,sh:.6})}
}
function useBlock(h){
  const def=BL[h.b],key=h.x+','+h.y+','+h.z;
  if(def.use==='craft')openInventory('craft');
  else if(def.use==='furnace')openInventory('furnace',key);
  else if(def.use==='chest')openInventory('chest',key);
  else if(def.use==='bed')sleepInBed(h);
}
function sleepInBed(h){
  P.spawn={x:h.x,y:h.y,z:h.z};
  const t=W.time;if(t<.52||t>.98){toast('You can only sleep at night — respawn point set');return}
  if(mobs.some(m=>MOBS[m.kind].hostile&&!m.dead&&Math.hypot(m.x-h.x,m.y-h.y,m.z-h.z)<8)){toast('You may not rest now; there are monsters nearby');return}
  sfx('sleep');setState('sleep');$('sleepS').classList.remove('hide');
  setTimeout(()=>{W.time=0.01;mobs.forEach(m=>{});$('sleepS').classList.add('hide');setState('play');toast('Respawn point set');saveWorld()},2200);
}
function placeBlock(h,it){
  const d=IT[it.id];let id=d.block;const hb=h.b;
  let x=h.x+h.nx,y=h.y+h.ny,z=h.z+h.nz;
  if(hb===B.TALLGRASS){x=h.x;y=h.y;z=h.z}
  if(y<0||y>=CH)return;
  const cur=getB(x,y,z);if(cur&&!LIQ[cur]&&cur!==B.TALLGRASS)return;
  if(id===B.TORCH){if(h.ny===1)id=B.TORCH;else if(h.ny===-1)return;else{const k=TORCH_DIRS.findIndex(t=>t[0]===-h.nx&&t[1]===-h.nz);id=59+k}}
  if(BL[id].face!==undefined){const lv=lookVec();let k;if(Math.abs(lv[0])>Math.abs(lv[2]))k=lv[0]>0?1:0;else k=lv[2]>0?3:2;id=(id-BL[id].face)+k}
  if(!supported(id,x,y,z))return;
  if(SOLID[id]){const top=y+COLH[id];if(P.x+P.hw>x&&P.x-P.hw<x+1&&P.y+P.h>y&&P.y<top&&P.z+P.hw>z&&P.z-P.hw<z+1)return;
    for(const m of mobs)if(m.x+m.hw>x&&m.x-m.hw<x+1&&m.y+m.h>y&&m.y<top&&m.z+m.hw>z&&m.z-m.hw<z+1)return}
  if(LIQ[id]&&cur&&LIQ[cur])return;
  if(setBlock(x,y,z,id)){matSound(BL[id].snd,'place',x,y,z);vibrate(8);if(survival())consumeHeld(1)}
}
function breakBlockAt(h){
  const b=h.b,it=inv[sel];if(BL[b].hard<0&&survival())return;
  if(!survival()&&it&&IT[it.id].tool&&IT[it.id].tool.type==='sword')return;
  const drops=survival()?blockDrops(b,it):[];
  dropContainer(h.x,h.y,h.z);
  let nid=0;
  if(b===B.ICE&&survival()&&SOLID[getB(h.x,h.y-1,h.z)])nid=B.WATER;
  else if(h.y>0)for(const [a,bb,c] of [[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]])if(LIQ[getB(h.x+a,h.y+bb,h.z+c)]){nid=B.WATER;break}
  if(!setBlock(h.x,h.y,h.z,nid))return;
  spawnParticles(h.x,h.y,h.z,b);matSound(BL[b].snd,'dig',h.x,h.y,h.z);vibrate(15);
  for(const [id,n] of drops)dropItem(h.x+.5,h.y+.3,h.z+.5,id,n);
  if(survival()){P.exh+=.005;const t=it&&IT[it.id].tool;if(t&&BL[b].hard>0)damageHeld(t.type==='sword'?2:1)}
}
function stopEating(){eating=0;$('eatbar').classList.add('hide')}
function holdUpdate(dt){
  ringEl.classList.add('hide');
  if(!look||state!=='play'||P.dead||spectator()){hover=(S.aim==='cross'||S.view>0)&&state==='play'&&!spectator()?aimAt():null;if(hover&&hover.mob)hover=null;return}
  const el=performance.now()-look.t0;
  const ax=S.aim==='cross'?innerWidth/2:look.x,ay=S.aim==='cross'?innerHeight/2:look.y;
  const h=(look.moved<=12||look.acting)?aimAt(ax,ay):null;hover=h&&!h.mob?h:null;
  if(el<160&&!look.acting)return;
  if(!look.acting&&look.moved>12)return;
  const it=inv[sel],d=it?IT[it.id]:null;
  // eating
  if(d&&d.food&&survival()&&(P.food<20||it.id===B.APPLE&&false)){look.acting=true;eating+=dt;$('eatbar').classList.remove('hide');$('eatfill').style.width=Math.min(100,eating/1.6*100)+'%';
    if(Math.floor(eating/.22)!==Math.floor((eating-dt)/.22)){sfx('eat');spawnItemCrumbs(P.x-Math.sin(P.yaw)*.4,P.y+1.4,P.z-Math.cos(P.yaw)*.4,it.id)}
    if(eating>=1.6){P.food=Math.min(20,P.food+d.food[0]);P.sat=Math.min(P.food,P.sat+d.food[1]);consumeHeld(1);sfx('burp');stopEating();look.t0=performance.now()+400}
    return}
  if(!h){brk=null;return}
  look.acting=true;
  if(h.mob){if(performance.now()-look.last>500){look.last=performance.now();swingArm();useOnMob(h.mob,it)}brk=null;return}
  // creative: instant break with a short delay between blocks
  if(!survival()){
    if(it&&IT[it.id].tool&&IT[it.id].tool.type==='sword')return;
    if(performance.now()-look.last>250){if(look.last===0&&el<300){ringEl.classList.remove('hide');ringEl.style.left=ax+'px';ringEl.style.top=ay+'px';ringEl.style.setProperty('--p',Math.min(100,(el-160)/1.4)+'%');return}
      look.last=performance.now();swingArm();breakBlockAt(h)}
    return}
  // survival mining with progress
  if(!brk||brk.x!==h.x||brk.y!==h.y||brk.z!==h.z||brk.b!==h.b){brk={x:h.x,y:h.y,z:h.z,b:h.b,prog:0,snd:0,cool:brk&&brk.cool>0?brk.cool:0}}
  if(brk.cool>0){brk.cool-=dt;return}
  const t=breakTime(h.b,it,P.ground||P.fly,P.eyeWater);
  if(t===Infinity){brk.prog=0;return}
  brk.prog+=t===0?1:dt/t;brk.snd-=dt;
  if(brk.snd<=0){brk.snd=.25;swingArm();matSound(BL[h.b].snd,'hit',h.x,h.y,h.z);if(Math.random()<.6)spawnParticles(h.x,h.y,h.z,h.b,2);sfx('swing')}
  if(brk.prog>=1){breakBlockAt(h);brk={x:-1e9,y:0,z:0,b:-1,prog:0,snd:0,cool:.3}}
}

/* ---------- weather & ambience ---------- */
let thunderT=20,ambT=0,caveAmbT=60,lavaT=0;
function updateWeather(dt){
  const wt=W.weather;
  if(S.weather){wt.t-=dt;if(wt.t<=0){wt.rain=!wt.rain;wt.thunder=wt.rain&&Math.random()<.3;wt.t=wt.rain?rand(300,720):rand(600,1500)}}
  const target=S.weather&&wt.rain?1:0;W.rainLevel+=(target-W.rainLevel)*Math.min(1,dt*.15);if(W.rainLevel<.001)W.rainLevel=0;
  terrain(Math.floor(P.x),Math.floor(P.z));const dry=tB===BIO_DESERT,snow=tB===BIO_SNOW;
  const covered=!skyOpen(P.x,P.y+1.6,P.z);setRain(dry||snow||P.eyeWater?0:W.rainLevel,covered);
  if(wt.thunder&&W.rainLevel>.8){thunderT-=dt;if(thunderT<=0){thunderT=rand(15,45);const f=$('flash');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
    const a=rand(0,6.28),d=rand(20,80);setTimeout(()=>sfx('thunder',P.x+Math.cos(a)*d*.3,P.y+20,P.z+Math.sin(a)*d*.3),rand(300,2500))}}
}
function updateAmbience(dt){
  ambT-=dt;if(ambT>0)return;ambT=.5;
  const [sl]=getLight(Math.floor(P.x),Math.floor(P.y+1.6),Math.floor(P.z));
  const cave=P.y<SEA+12&&sl<6?1-sl/6:0;setCaveEcho(cave);
  caveAmbT-=.5;if(cave>.7&&caveAmbT<=0){caveAmbT=rand(40,110);sfx('cave')}
  lavaT-=.5;if(lavaT<=0){lavaT=rand(1.5,4);for(let i=0;i<8;i++){const x=Math.floor(P.x)+randi(-8,8),y=Math.floor(P.y)+randi(-5,3),z=Math.floor(P.z)+randi(-8,8);if(getB(x,y,z)===B.LAVA&&!getB(x,y+1,z)){sfx('lava',x+.5,y+1,z+.5);parts.push({x:x+Math.random(),y:y+1,z:z+Math.random(),vx:rand(-1,1),vy:rand(3,5),vz:rand(-1,1),life:1,t:TILES.lava,ou:4,ov:4,g:12,s:.06,sh:1.4});break}}}
}

/* ---------- world lifecycle ---------- */
function seedFrom(s){s=(s||'').trim();if(!s)return(Math.random()*2147483647)|0;if(/^-?\d+$/.test(s))return parseInt(s,10)|0;return hashStr(s)|0}
function unloadAll(){for(const c of [...chunks.values()])freeChunk(c);chunks.clear();parts.length=0;ents.length=0;mobs.length=0;decayQ.length=0}
function findSpawn(){
  if(W.type==='flat')return{x:.5,y:5,z:.5};
  for(let r=0;r<3000;r+=12)for(let a=0;a<8;a++){const x=Math.round(Math.cos(a*Math.PI/4)*r),z=Math.round(Math.sin(a*Math.PI/4)*r);terrain(x,z);
    if(tH>SEA+2&&tH<SEA+20){let ok=true;for(const [ox,oz] of [[14,0],[-14,0],[0,14],[0,-14],[10,10],[-10,-10]]){terrain(x+ox,z+oz);if(tH<=SEA+1){ok=false;break}}if(ok){terrain(x,z);return{x:x+.5,y:tH+1,z:z+.5}}}}
  return{x:.5,y:SEA+5,z:.5};
}
function startWorld(meta,demo){
  unloadAll();
  const data=demo?{}:loadJSON('bl_w_'+meta.id,{});
  W={meta,seed:meta.seed,type:meta.type||'normal',mode:meta.mode||'creative',diff:meta.diff!=null?meta.diff:2,edits:data.edits||{},time:data.time!=null?data.time:(demo?.13:.03),demo:!!demo,changed:false,
    containers:data.containers||{},ticks:data.ticks||{},spawned:data.spawned||{},spawn:data.spawn||null,weather:data.weather||{rain:false,thunder:false,t:rand(400,1200)},rainLevel:0};
  W.rainLevel=W.weather.rain?1:0;drops.length=0;
  NZ=makeNoise(W.seed);CZ=makeNoise(W.seed^0x5bd1e995);
  if(!W.spawn)W.spawn=findSpawn();
  Object.assign(P,{vx:0,vy:0,vz:0,fly:false,walk:0,health:20,food:20,sat:5,exh:0,air:15,dead:false,spawn:null,fallY:null,hurtT:0,sneak:false,fire:0,swing:0});
  inv=new Array(36).fill(null);sel=0;cursor=null;sneakOn=false;
  if(data.player){Object.assign(P,data.player);P.dead=false;if(P.health<=0)P.health=20}else{P.x=W.spawn.x;P.y=W.spawn.y;P.z=W.spawn.z;P.yaw=demo?0:Math.PI*.25;P.pitch=demo?-.25:-.15}
  if(survival())P.fly=false;
  if(data.inv)inv=data.inv.map(s=>s&&IT[s.id]?s:null).concat(new Array(36).fill(null)).slice(0,36);
  if(data.mobs)for(const m of data.mobs){if(MOBS[m.kind]){const mm=spawnMob(m.kind,m.x,m.y,m.z);mm.hp=m.hp||MOBS[m.kind].hp;mm.sheared=!!m.sheared}}
  P.needsSafe=true;
  if(demo){P.y+=14;P.pitch=-.28}
  wantKey=null;updateButtons();
}
function saveWorld(){
  if(!W||W.demo)return;
  const data={edits:W.edits,time:W.time,spawn:W.spawn,weather:W.weather,containers:W.containers,ticks:W.ticks,spawned:W.spawned,inv,
    player:{x:P.x,y:P.y,z:P.z,yaw:P.yaw,pitch:P.pitch,fly:P.fly,health:P.health,food:P.food,sat:P.sat,air:P.air,spawn:P.spawn},
    mobs:mobs.filter(m=>MOBS[m.kind].passive&&!m.dead).map(m=>({kind:m.kind,x:+m.x.toFixed(2),y:+m.y.toFixed(2),z:+m.z.toFixed(2),hp:m.hp,sheared:m.sheared?1:0}))};
  const ok=saveJSON('bl_w_'+W.meta.id,data);
  const list=loadJSON('bl_worlds',[]);const m=list.find(w=>w.id===W.meta.id);if(m){m.played=Date.now();m.mode=W.mode;m.diff=W.diff;saveJSON('bl_worlds',list)}
  W.changed=false;if(!ok)toast('Storage full — could not save!');
}
window.blSave=()=>{try{saveWorld()}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){blSave();if(state==='play')openPause()}});
setInterval(()=>{if(W&&!W.demo&&['play','pause','inv'].includes(state))saveWorld()},20000);
function playWorld(meta){startWorld(meta,false);setState('loading')}
function quitToTitle(){if(state==='inv')closeInventory();saveWorld();startDemo();setState('title')}
function startDemo(){startWorld({id:'demo',seed:hashStr('blockland-title')|0,type:'normal',mode:'creative'},true)}
function onPlayerDeath(msg){$('deadMsg').textContent=msg;setState('dead');saveWorld()}

/* ---------- chunk streaming ---------- */
let wantList=[],wantKey=null;
function ensureGen(cx,cz){let c=getChunk(cx,cz);if(!c){c={cx,cz,data:new Uint8Array(CS*CS*CH),gen:false,dirty:true,meshed:false,vb:null,wb:null,n:0,wn:0,sky:null,blk:null};chunks.set(ck(cx,cz),c)}if(!c.gen){genChunk(c);return 1}return 0}
function streamChunks(budget){
  const pcx=Math.floor(P.x/16),pcz=Math.floor(P.z/16),R=rd(),key=pcx+','+pcz+','+R;
  if(key!==wantKey){wantKey=key;wantList=[];
    for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++){const d=Math.hypot(dx,dz);if(d<=R+.5)wantList.push([pcx+dx,pcz+dz,d])}
    wantList.sort((a,b)=>a[2]-b[2]);
    for(const c of [...chunks.values()])if(Math.hypot(c.cx-pcx,c.cz-pcz)>R+2.5)freeChunk(c);
  }
  const t0=performance.now();
  for(const [cx,cz] of wantList){
    let c=getChunk(cx,cz);if(c&&c.meshed&&!c.dirty)continue;
    if(performance.now()-t0>budget)break;
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)ensureGen(cx+dx,cz+dz);
    c=getChunk(cx,cz);if(c&&c.gen&&neighborsReady(c))meshChunk(c);
  }
}
function chunkReady(x,z){const c=getChunk(Math.floor(x/16),Math.floor(z/16));return !!(c&&c.meshed)}

/* ---------- main loop ---------- */
let lastT=0,fpsAcc=0,fpsN=0,fpsShow=0;
function frame(t){
  requestAnimationFrame(frame);frameNo++;
  const dt=Math.min(.05,(t-lastT)/1000||0);lastT=t;
  if(!gl||!W)return;
  try{
    if(state==='loading'){
      streamChunks(45);const near=wantList.filter(w=>w[2]<=Math.min(2.5,rd()));const ready=near.filter(w=>{const c=getChunk(w[0],w[1]);return c&&c.meshed&&!c.dirty}).length;
      $('loadFill').style.width=Math.round(ready/Math.max(1,near.length)*100)+'%';
      if(ready>=near.length){setState('play');toast(W.mode==='survival'?'Survival — punch a tree to get wood!':'Creative — tap ••• to pick blocks')}
    }else{
      streamChunks(state==='play'?6:9);
      const live=!W.demo&&['play','inv','dead','sleep'].includes(state);
      if(live){
        W.time=(W.time+dt/DAYLEN)%1;
        if(chunkReady(P.x,P.z)){
          if(P.needsSafe){let n=0;while(collidesAt(P.x,P.y,P.z,P.hw,P.h)&&n++<CH)P.y+=1;P.needsSafe=false}
          if(state==='play')updatePlayer(dt);if(P.swing>0){P.swing+=dt/.3;if(P.swing>=1)P.swing=0}
          updateMobs(dt);updateEnts(dt);mobSpawning(dt);
        }
        updateParts(dt);worldTicks(dt);furnaceTick(dt);updateFurnaceBars();updateWeather(dt);updateAmbience(dt);
        if(state==='play')holdUpdate(dt);
      }else if(W.demo){P.yaw+=dt*.045;W.time=(W.time+dt/DAYLEN*.5)%1}
    }
    render(dt);
    if(state==='play'){updateHUD();fpsAcc+=dt;fpsN++;if(fpsAcc>.5){fpsShow=Math.round(fpsN/fpsAcc);fpsAcc=0;fpsN=0;
      $('info').textContent=S.fps?('FPS '+fpsShow+'\nXYZ '+Math.floor(P.x)+' / '+Math.floor(P.y)+' / '+Math.floor(P.z)+'\nMobs '+mobs.length):''}
      $('uw').classList.toggle('hide',!P.eyeWater||S.view>0);$('fireO').classList.toggle('hide',!(P.fire>0&&S.view===0&&survival()))}
  }catch(e){console.error(e);showFatal(e)}
}
let fatalShown=false;
function showFatal(e){if(fatalShown)return;fatalShown=true;const d=document.createElement('div');d.id='err';d.textContent='Something went wrong: '+(e&&e.message||e)+' — please restart the app.';document.body.appendChild(d)}

/* ---------- screens / menus ---------- */
const SCREENS={title:'title',worlds:'worlds',create:'create',settings:'settingsS',help:'help',loading:'loading',pause:'pause',inv:'invS',dead:'deadS'};
let settingsReturn='title';
function setState(s){
  if(state==='inv'&&s!=='inv')closeInventory();
  state=s;
  for(const k in SCREENS)$(SCREENS[k]).classList.toggle('hide',SCREENS[s]!==SCREENS[k]);
  $('hud').classList.toggle('hide',!(s==='play'||s==='sleep'));
  if(s!=='play'){input.jx=input.jy=0;input.jump=input.down=false;joyId=null;lookId=null;look=null;brk=null;stopEating();ringEl.classList.add('hide');knob.style.transform='translate(0,0)';joyEl.classList.remove('act')}
  if(s==='play'){placeJoyHome();buildHotbar();applyAim();updateButtons();hudKey=''}
  if(s==='pause'){saveWorld();renderPause()}
}
function openPause(){if(state==='play'||state==='inv')setState('pause')}
function onBack(){
  if(!$('modal').classList.contains('hide')){$('modal').classList.add('hide');return true}
  switch(state){
    case'play':openPause();return true;
    case'pause':case'inv':setState('play');return true;
    case'worlds':case'help':setState('title');return true;
    case'create':showWorlds();return true;
    case'settings':setState(settingsReturn);return true;
    case'loading':case'dead':case'sleep':return true;
    default:return false;
  }
}
window.onAndroidBack=onBack;
const DIFFN=['Peaceful','Easy','Normal','Hard'];
function renderPause(){
  $('pMode').textContent='Game Mode: '+MODEN[W.mode];
  $('pDiff').textContent='Difficulty: '+DIFFN[W.diff];
  $('pTime').classList.toggle('hide',W.mode==='survival');$('pRain').textContent=W.weather.rain?'Clear Weather':'Make it Rain';
}
const MODEN={survival:'Survival',creative:'Creative',spectator:'Spectator'};
$('pMode').onclick=()=>{W.mode=W.mode==='survival'?'creative':W.mode==='creative'?'spectator':'survival';if(W.mode!=='spectator'){P.needsSafe=true;setFly(false)}else setFly(true);P.fallY=null;renderPause();updateButtons();toast('Game mode: '+MODEN[W.mode])};
$('pDiff').onclick=()=>{W.diff=(W.diff+1)%4;renderPause()};
$('pDay').onclick=()=>{W.time=.03;setState('play')};$('pNight').onclick=()=>{W.time=.58;setState('play')};
$('mPlay').onclick=()=>{audioUnlock();showWorlds()};
$('mHelp').onclick=()=>setState('help');$('hBack').onclick=()=>setState('title');
$('mSettings').onclick=()=>{settingsReturn='title';showSettings()};
$('pSettings').onclick=()=>{settingsReturn='pause';showSettings()};
$('sBack').onclick=()=>setState(settingsReturn);
$('pResume').onclick=()=>setState('play');
$('pQuit').onclick=()=>quitToTitle();
$('invClose').onclick=()=>setState('play');
$('dRespawn').onclick=()=>{respawnPlayer();setState('play')};
$('dTitle').onclick=()=>{respawnPlayer();quitToTitle()};
$('wBack').onclick=()=>setState('title');
let newType='normal',newMode='survival',newDiff=2;
function refreshCreate(){$('tNormal').classList.toggle('on',newType==='normal');$('tFlat').classList.toggle('on',newType==='flat');
  $('gSurv').classList.toggle('on',newMode==='survival');$('gCrea').classList.toggle('on',newMode==='creative');$('gSpec').classList.toggle('on',newMode==='spectator');
  $('cDiff').textContent=DIFFN[newDiff];$('diffRow').classList.toggle('hide',newMode!=='survival');
  $('modeDesc').textContent=newMode==='survival'?'Gather resources, craft tools, stay fed and survive the night. You start with nothing.':newMode==='creative'?'Unlimited blocks and items, fly freely, no damage. You start with an empty hotbar — tap ••• to pick items.':'Fly through anything and explore — walls, caves and space. You cannot touch or break blocks, and mobs cannot see you.'}
$('wNew').onclick=()=>{const n=loadJSON('bl_worlds',[]).length;$('cName').value=n?'New World '+(n+1):'My World';$('cSeed').value='';newType='normal';newMode='survival';newDiff=2;refreshCreate();setState('create')};
$('cBack').onclick=()=>showWorlds();
$('tNormal').onclick=()=>{newType='normal';refreshCreate()};$('tFlat').onclick=()=>{newType='flat';refreshCreate()};
$('gSurv').onclick=()=>{newMode='survival';refreshCreate()};$('gCrea').onclick=()=>{newMode='creative';refreshCreate()};$('gSpec').onclick=()=>{newMode='spectator';refreshCreate()};
$('pRain').onclick=()=>{W.weather.rain=!W.weather.rain;W.weather.thunder=false;W.weather.t=rand(300,900);setState('play')};
$('cDiff').onclick=()=>{newDiff=(newDiff+1)%4;refreshCreate()};
$('cGo').onclick=()=>{
  const name=($('cName').value||'').trim()||'My World',seed=seedFrom($('cSeed').value);
  const meta={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,seed,type:newType,mode:newMode,diff:newDiff,created:Date.now(),played:Date.now()};
  const list=loadJSON('bl_worlds',[]);list.unshift(meta);saveJSON('bl_worlds',list);document.activeElement&&document.activeElement.blur();playWorld(meta)};
function fmtDate(t){const d=new Date(t);return d.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})+' '+d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})}
function showWorlds(){
  const list=loadJSON('bl_worlds',[]).sort((a,b)=>(b.played||0)-(a.played||0)),box=$('wlist');box.innerHTML='';
  if(!list.length)box.innerHTML='<div class="empty">No worlds yet.<br>Tap <b>Create New World</b> to start!</div>';
  for(const m of list){const it=document.createElement('div');it.className='wl-item';const surv=(m.mode||'creative')==='survival';
    it.innerHTML='<img class="wl-icon" src="'+iconURL(surv?B.GRASS:B.DIAMONDB)+'"><div class="wl-txt"><div class="wl-name"></div><div class="wl-meta"></div></div><div class="wl-del"><svg viewBox="0 0 24 24"><path d="M9 3h6l1 2h4v2H4V5h4zM6 9h12l-1 12H7z"/></svg></div>';
    it.querySelector('.wl-name').textContent=m.name;
    it.querySelector('.wl-meta').textContent=(surv?'Survival · '+DIFFN[m.diff!=null?m.diff:2]:MODEN[m.mode||'creative'])+' · '+(m.type==='flat'?'Flat':'Normal')+' · '+fmtDate(m.played||m.created);
    it.onclick=e=>{if(e.target.closest('.wl-del')){confirmDel(m);return}playWorld(m)};box.appendChild(it)}
  setState('worlds');
}
function confirmDel(m){$('mTxt').textContent='Delete "'+m.name+'"? This world will be lost forever!';$('modal').classList.remove('hide');
  $('mYes').onclick=()=>{saveJSON('bl_worlds',loadJSON('bl_worlds',[]).filter(w=>w.id!==m.id));try{localStorage.removeItem('bl_w_'+m.id)}catch(e){}$('modal').classList.add('hide');showWorlds()};
  $('mNo').onclick=()=>$('modal').classList.add('hide')}
const SETDEF=[
  {k:'rd',l:'Render Distance',d:'How far you can see (chunks). Lower = smoother.',t:'num',min:2,max:10,step:1,f:v=>v+' ch'},
  {k:'sens',l:'Look Sensitivity',t:'num',min:.3,max:3,step:.1,f:v=>Math.round(v*100)+'%'},
  {k:'res',l:'Resolution',d:'Lower it if the game feels slow.',t:'num',min:.5,max:1,step:.1,f:v=>Math.round(v*100)+'%'},
  {k:'autoJump',l:'Auto-Jump',d:'Jump up one-block steps automatically.',t:'bool'},
  {k:'aim',l:'Crosshair Aim',d:'Off: tap exactly on a block. On: aim with the center crosshair.',t:'bool',get:()=>S.aim==='cross',set:v=>S.aim=v?'cross':'touch'},
  {k:'hand',l:'Show Hand',d:'Your arm and held item in first-person view.',t:'bool'},{k:'weather',l:'Rain & Thunder',t:'bool'},{k:'clouds',l:'Clouds',t:'bool'},{k:'bob',l:'View Bobbing',t:'bool'},{k:'sound',l:'Sounds',t:'bool'},{k:'fps',l:'Show FPS & Position',t:'bool'},
];
function showSettings(){
  const box=$('setList');box.innerHTML='';
  for(const s of SETDEF){const row=document.createElement('div');row.className='set-row';
    row.innerHTML='<div class="lbl">'+s.l+(s.d?'<small>'+s.d+'</small>':'')+'</div><div class="ctl"></div>';const ctl=row.querySelector('.ctl');
    if(s.t==='num'){const m=document.createElement('button');m.className='sb';m.textContent='−';const v=document.createElement('div');v.className='val';const p=document.createElement('button');p.className='sb';p.textContent='+';
      const upd=()=>v.textContent=s.f(S[s.k]);const ch=d=>{S[s.k]=Math.round(clamp(S[s.k]+d*s.step,s.min,s.max)*10)/10;saveSettings();upd()};m.onclick=()=>ch(-1);p.onclick=()=>ch(1);upd();ctl.append(m,v,p)}
    else{const t=document.createElement('button');const get=s.get||(()=>S[s.k]),set=s.set||(v=>S[s.k]=v);t.className='tog'+(get()?' on':'');
      t.onclick=()=>{set(!get());saveSettings();t.classList.toggle('on',get());applyAim()};ctl.append(t)}
    box.appendChild(row)}
  setState('settings');
}

/* ---------- boot ---------- */
(function boot(){
  if(!gl){document.body.insertAdjacentHTML('beforeend','<div id="err">Sorry — this phone\'s browser engine does not support WebGL, which BlockLand needs. Please update "Android System WebView" from the Play Store and try again.</div>');return}
  initGL();
  const dirt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const t=TILES.dirt;x.drawImage(atlasCanvas,(t%TPR)*TS,Math.floor(t/TPR)*TS,TS,TS,0,0,64,64);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(0,0,64,64);return c.toDataURL()})();
  document.querySelectorAll('.screen.dirt').forEach(e=>e.style.backgroundImage='url('+dirt+')');
  const gs=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const t=TILES.grass_side;x.drawImage(atlasCanvas,(t%TPR)*TS,Math.floor(t/TPR)*TS,TS,TS,0,0,64,64);return c.toDataURL()})();
  $('logo').style.backgroundImage='url('+gs+')';
  resize();startDemo();setState('title');requestAnimationFrame(frame);
})();
