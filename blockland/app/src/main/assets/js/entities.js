'use strict';
/* BlockLand — player physics & survival stats, item drops, falling blocks, TNT, arrows, mobs, explosions, particles */
const EYE=1.62;
const P={x:.5,y:60,z:.5,vx:0,vy:0,vz:0,yaw:0,pitch:-.2,hw:.3,h:1.8,ground:false,fly:false,water:false,eyeWater:false,walk:0,sneak:false,
  health:20,food:20,sat:5,exh:0,air:15,regenT:0,airT:0,hurtT:0,fallY:null,dead:false,spawn:null,stepAcc:0,cactusT:0,voidT:0,fire:0,fireT:0,lavaT:0,swing:0,lava:false};
const ents=[],mobs=[],parts=[];

/* ---------- collision ---------- */
function collidesAt(x,y,z,hw,h){
  const x0=Math.floor(x-hw),x1=Math.floor(x+hw-1e-7),y0=Math.floor(y),y1=Math.floor(y+h-1e-7),z0=Math.floor(z-hw),z1=Math.floor(z+hw-1e-7);
  for(let by=y0;by<=y1;by++)for(let bz=z0;bz<=z1;bz++)for(let bx=x0;bx<=x1;bx++){const b=getB(bx,by,bz);if(SOLID[b]&&y<by+COLH[b])return true}return false}
function sweep(e,ax,d){
  if(!d)return false;const hw=e.hw,h=e.h;let x=e.x,y=e.y,z=e.z;const ox=x,oy=y,oz=z;
  if(ax===0)x+=d;else if(ax===1)y+=d;else z+=d;
  const x0=Math.floor(x-hw),x1=Math.floor(x+hw-1e-7),y0=Math.floor(y),y1=Math.floor(y+h-1e-7),z0=Math.floor(z-hw),z1=Math.floor(z+hw-1e-7);
  let hit=false,maxTop=-1e9;
  for(let by=y0;by<=y1;by++)for(let bz=z0;bz<=z1;bz++)for(let bx=x0;bx<=x1;bx++){
    const b=getB(bx,by,bz);if(!SOLID[b])continue;const top=by+COLH[b];
    if(x+hw<=bx||x-hw>=bx+1||y+h<=by||y>=top||z+hw<=bz||z-hw>=bz+1)continue;
    hit=true;if(top>maxTop)maxTop=top;
    if(ax===0)x=d>0?Math.min(x,bx-hw-1e-4):Math.max(x,bx+1+hw+1e-4);
    else if(ax===1){if(d>0)y=Math.min(y,by-h-1e-4);else{y=Math.max(y,top);e.ground=true}}
    else z=d>0?Math.min(z,bz-hw-1e-4):Math.max(z,bz+1+hw+1e-4);
  }
  if(hit&&ax!==1&&e.wasGround&&maxTop-oy>0&&maxTop-oy<=.6){const nx=ax===0?ox+d:ox,nz=ax===2?oz+d:oz;if(!collidesAt(nx,maxTop+1e-3,nz,hw,h)){e.x=nx;e.y=maxTop+1e-3;e.z=nz;return false}}
  e.x=x;e.y=y;e.z=z;
  if(hit){if(ax===0)e.vx=0;else if(ax===1)e.vy=0;else e.vz=0}
  return hit;
}
function onGroundAt(x,y,z,hw){return collidesAt(x,y-.08,z,hw,.05)}
function physMove(e,dt,edge){
  const dx=e.vx*dt,dy=e.vy*dt,dz=e.vz*dt;
  const steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dz))/.35));
  e.wasGround=e.ground;e.ground=false;let hitH=false;
  for(let i=0;i<steps;i++){
    sweep(e,1,dy/steps);
    const px=e.x;if(sweep(e,0,dx/steps))hitH=true;if(edge&&e.wasGround&&!onGroundAt(e.x,e.y,e.z,e.hw)){e.x=px;e.vx=0}
    const pz=e.z;if(sweep(e,2,dz/steps))hitH=true;if(edge&&e.wasGround&&!onGroundAt(e.x,e.y,e.z,e.hw)){e.z=pz;e.vz=0}
  }
  if(!e.ground&&dy<=0&&onGroundAt(e.x,e.y,e.z,e.hw)&&e.vy<=0)e.ground=true;
  return hitH;
}
function lookVec(){const cp=Math.cos(P.pitch);return[-Math.sin(P.yaw)*cp,Math.sin(P.pitch),-Math.cos(P.yaw)*cp]}
const survival=()=>W&&W.mode==='survival';
const spectator=()=>W&&W.mode==='spectator';
const diff=()=>W?W.diff:2;

/* ---------- player ---------- */
const input={jx:0,jy:0,jump:false,down:false,keys:{}};
function damagePlayer(amount,cause,sx,sz,bypass){
  if(!survival()||P.dead||amount<=0)return false;
  if(P.hurtT>0&&!bypass)return false;
  P.health=Math.max(0,P.health-amount);P.hurtT=.5;P.exh+=.1;
  if(sx!==undefined){const dx=P.x-sx,dz=P.z-sz,l=Math.hypot(dx,dz)||1;P.vx+=dx/l*5;P.vz+=dz/l*5;P.vy=Math.max(P.vy,4)}
  sfx('hurt');hurtFlash();vibrate(40);
  if(P.health<=0)die(cause);
  return true;
}
function heal(n){P.health=Math.min(20,P.health+n)}
const DEATH_MSG={fall:'You fell from a high place',drown:'You drowned',starve:'You starved to death',cactus:'You were pricked to death',void:'You fell out of the world',
  explosion:'You blew up',lava:'You tried to swim in lava',fire:'You burned to death',zombie:'You were slain by a Zombie',skeleton:'You were shot by a Skeleton',spider:'You were slain by a Spider',creeper:'You were blown up by a Creeper'};
function die(cause){
  P.dead=true;P.vx=P.vz=0;
  for(let i=0;i<inv.length;i++){const s=inv[i];if(s){dropItem(P.x,P.y+1,P.z,s.id,s.count,s.dmg,[rand(-3,3),rand(2,5),rand(-3,3)]);inv[i]=null}}
  if(cursor){dropItem(P.x,P.y+1,P.z,cursor.id,cursor.count,cursor.dmg);cursor=null}
  onPlayerDeath(DEATH_MSG[cause]||'You died');
}
function respawnPlayer(){
  let sp=P.spawn;
  if(sp&&getB(sp.x,sp.y,sp.z)!==B.BED&&chunkLoaded(sp.x,sp.z)){sp=null;P.spawn=null;toast('Your home bed was missing or obstructed')}
  if(sp){P.x=sp.x+.5;P.y=sp.y+1;P.z=sp.z+.5}else{P.x=W.spawn.x;P.y=W.spawn.y;P.z=W.spawn.z}
  P.vx=P.vy=P.vz=0;P.health=20;P.food=20;P.sat=5;P.exh=0;P.air=15;P.dead=false;P.fallY=null;P.hurtT=1;P.needsSafe=true;
}
function updatePlayer(dt){
  if(P.dead)return;
  const creative=!survival(),K=input.keys,d=diff();
  if(P.hurtT>0)P.hurtT-=dt;
  let fwd=-input.jy,str=input.jx;
  if(K.KeyW||K.ArrowUp)fwd+=1;if(K.KeyS||K.ArrowDown)fwd-=1;if(K.KeyA||K.ArrowLeft)str-=1;if(K.KeyD||K.ArrowRight)str+=1;
  if(Math.abs(fwd)<.12)fwd=0;if(Math.abs(str)<.12)str=0;
  P.sneak=!P.fly&&(sneakOn||!!K.KeyC);
  const sprint=(fwd>.92||!!K.ControlLeft)&&(creative||P.food>6)&&!P.sneak&&!eating;
  const sy=Math.sin(P.yaw),cy=Math.cos(P.yaw);
  let mx=-sy*fwd+cy*str,mz=-cy*fwd-sy*str;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const jump=input.jump||!!K.Space,down=input.down||!!K.ShiftLeft;
  if(spectator()){P.fly=true;P.sneak=false;const sp=(fwd>.92||K.ControlLeft)?22:11;const a2=Math.min(1,dt*8);P.vx+=(mx*sp-P.vx)*a2;P.vz+=(mz*sp-P.vz)*a2;const t2=(jump?1:0)-(down?1:0);P.vy+=(t2*10-P.vy)*a2;
    P.x+=P.vx*dt;P.y+=P.vy*dt;P.z+=P.vz*dt;P.ground=false;P.water=false;P.lava=false;P.eyeWater=!!LIQ[getB(Math.floor(P.x),Math.floor(P.y+EYE),Math.floor(P.z))];P.fallY=null;P.fire=0;if(P.y<-30)P.y=-30;return}
  const fb=getB(Math.floor(P.x),Math.floor(P.y+.3),Math.floor(P.z));P.lava=fb===B.LAVA;
  P.water=!!LIQ[fb];
  const wasEyeWater=P.eyeWater;P.eyeWater=!!LIQ[getB(Math.floor(P.x),Math.floor(P.y+EYE),Math.floor(P.z))];
  let speed=P.fly?(sprint?21:11):P.lava?1.2:P.water?2.6:P.sneak?1.3:(sprint?5.6:4.3);if(eating)speed*=.35;
  const acc=P.fly?8:P.ground?14:P.water?5:3.2,a=Math.min(1,dt*acc);
  P.vx+=(mx*speed-P.vx)*a;P.vz+=(mz*speed-P.vz)*a;
  if(P.fly){const t=(jump?1:0)-(down?1:0);P.vy+=(t*9-P.vy)*Math.min(1,dt*10)}
  else if(P.water){const dr=P.lava?5:2.5;P.vy-=(P.lava?6:11)*dt;P.vy*=Math.max(0,1-dt*dr);if(jump)P.vy=Math.min(P.vy+(P.lava?18:32)*dt,P.lava?2:3.6)}
  else{P.vy-=28*dt;if(P.vy<-55)P.vy=-55;if(jump&&P.ground){P.vy=8.6;P.exh+=sprint?.2:.05}}
  const ox=P.x,oz=P.z,oy=P.y;
  const hitH=physMove(P,dt,P.sneak&&!P.fly);
  const moved=Math.hypot(P.x-ox,P.z-oz);
  if(survival()){if(sprint&&P.ground)P.exh+=.1*moved;if(P.water)P.exh+=.01*moved}
  if(P.water&&hitH&&jump)P.vy=6.5;
  if(S.autoJump&&hitH&&P.wasGround&&!P.fly&&!P.water&&!P.sneak&&ml>.2){
    const fx=Math.floor(P.x+mx/ml*.55),fz=Math.floor(P.z+mz/ml*.55),fy=Math.floor(P.y+.01);
    if(SOLID[getB(fx,fy,fz)]&&COLH[getB(fx,fy,fz)]>.6&&!SOLID[getB(fx,fy+1,fz)]&&!SOLID[getB(fx,fy+2,fz)]&&!SOLID[getB(Math.floor(P.x),fy+2,Math.floor(P.z))]){P.vy=8.6;if(survival())P.exh+=.05}
  }
  if(P.fly&&P.ground&&down){setFly(false)}
  // footsteps
  if(P.ground&&moved>0){P.walk+=moved;P.stepAcc+=moved;if(P.stepAcc>(sprint?1.9:1.6)&&!P.sneak){P.stepAcc=0;const b=getB(Math.floor(P.x),Math.floor(P.y-.2),Math.floor(P.z));if(b)matSound(blockMat(b),'step')}}
  if(!wasEyeWater&&P.water&&P.vy<-3)sfx('splash');
  // fall damage
  if(P.fly||P.water||creative){P.fallY=null}
  else if(!P.ground){if(P.fallY===null||P.y>P.fallY)P.fallY=Math.max(P.fallY===null?P.y:P.fallY,P.y)}
  else{if(P.fallY!==null){const dist=P.fallY-P.y;const dmg=Math.ceil(dist-3);if(dmg>0){damagePlayer(dmg,'fall',undefined,undefined,true);sfx('land')}}P.fallY=null}
  // void
  if(P.y<-8){if(creative){P.y=CH+5;P.vy=0}else{P.voidT-=dt;if(P.voidT<=0){P.voidT=.5;damagePlayer(4,'void',undefined,undefined,true)}}}
  if(creative)return;
  // cactus
  P.cactusT-=dt;if(P.cactusT<=0&&touchingBlock(B.CACTUS)){P.cactusT=.5;damagePlayer(1,'cactus')}
  // lava & fire
  if(P.lava){P.fire=15;P.lavaT-=dt;if(P.lavaT<=0){P.lavaT=.5;damagePlayer(4,'lava',undefined,undefined,true);sfx('sizzle')}}
  if(P.fire>0){if((P.water&&!P.lava)||(W.rainLevel>.5&&skyOpen(P.x,P.y+1.6,P.z))){P.fire=0;sfx('fizz')}else{P.fire-=dt;P.fireT-=dt;if(P.fireT<=0){P.fireT=1;damagePlayer(1,'fire',undefined,undefined,true)}}}
  // air / drowning
  if(P.eyeWater){P.air-=dt;if(P.air<=0){P.air=0;P.airT-=dt;if(P.airT<=0){P.airT=1;damagePlayer(2,'drown',undefined,undefined,true)}}}
  else{P.air=Math.min(15,P.air+dt*4);P.airT=0}
  // hunger
  if(d===0){P.food=20;P.regenT+=dt;if(P.regenT>=1&&P.health<20){P.regenT=0;heal(1)}return}
  while(P.exh>=4){P.exh-=4;if(P.sat>0)P.sat=Math.max(0,P.sat-1);else P.food=Math.max(0,P.food-1)}
  P.regenT+=dt;
  if(P.food>=20&&P.sat>0&&P.health<20){if(P.regenT>=.5){P.regenT=0;heal(1);P.exh+=6}}
  else if(P.food>=18&&P.health<20){if(P.regenT>=4){P.regenT=0;heal(1);P.exh+=6}}
  else if(P.food<=0){if(P.regenT>=4){P.regenT=0;if(P.health>10||(d>=2&&P.health>1)||d===3)damagePlayer(1,'starve',undefined,undefined,true)}}
  else P.regenT=0;
}
function skyOpen(x,y,z){return getLight(Math.floor(x),Math.floor(y),Math.floor(z))[0]>=15}
function touchingBlock(id){const e=.03,x0=Math.floor(P.x-P.hw-e),x1=Math.floor(P.x+P.hw+e),y0=Math.floor(P.y),y1=Math.floor(P.y+P.h),z0=Math.floor(P.z-P.hw-e),z1=Math.floor(P.z+P.hw+e);
  for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(getB(x,y,z)===id)return true;return false}

/* ---------- item drops ---------- */
function dropItem(x,y,z,id,count,dmg,vel){if(!id||count<=0)return;
  ents.push({k:'item',it:{id,count,dmg:dmg||0},x,y,z,vx:vel?vel[0]:rand(-1.4,1.4),vy:vel?vel[1]:rand(2,3.5),vz:vel?vel[2]:rand(-1.4,1.4),hw:.125,h:.25,age:0,delay:vel?1.6:.4,rot:rand(0,6.28)})}
function spawnFalling(x,y,z,id){ents.push({k:'fall',id,bx:x,bz:z,x:x+.5,y,z:z+.5,vy:0})}
function spawnTNT(x,y,z,fuse){ents.push({k:'tnt',x:x+.5,y,z:z+.5,vx:rand(-.6,.6),vy:3,vz:rand(-.6,.6),hw:.49,h:.98,fuse:fuse===undefined?4:fuse});sfx('fuse',x,y,z)}
function updateEnts(dt){
  for(let i=ents.length-1;i>=0;i--){const e=ents[i];
    if(e.k==='item'){
      e.age+=dt;e.delay-=dt;e.rot+=dt*1.6;if(e.age>300||e.y<-20){ents.splice(i,1);continue}
      if(!chunkLoaded(Math.floor(e.x),Math.floor(e.z)))continue;
      const ib=getB(Math.floor(e.x),Math.floor(e.y+.1),Math.floor(e.z)),inW=LIQ[ib];
      if(ib===B.LAVA){ents.splice(i,1);sfx('sizzle',e.x,e.y,e.z);spawnPuff(e.x,e.y,e.z,4,.1);continue}
      if(inW){e.vy+=(2-e.vy)*Math.min(1,dt*3)}else e.vy-=16*dt;
      if(e.ground){e.vx*=Math.max(0,1-dt*8);e.vz*=Math.max(0,1-dt*8)}
      physMove(e,dt,false);
      if(!P.dead&&e.delay<=0){const dx=P.x-e.x,dy=(P.y+.9)-e.y,dz=P.z-e.z,dd=Math.hypot(dx,dz);
        if(dd<1.4&&Math.abs(dy)<1.6){const left=addItem(e.it.id,e.it.count,e.it.dmg);if(left<e.it.count){sfx('pop');onInvChanged()}
          if(left<=0){ents.splice(i,1);continue}e.it.count=left}}
      // merge with nearby same items
      if(e.age>.5&&(i&7)===((frameNo)&7))for(const o of ents){if(o!==e&&o.k==='item'&&o.it.id===e.it.id&&!IT[e.it.id].dur&&o.it.count+e.it.count<=maxStack(e.it.id)&&Math.abs(o.x-e.x)<.6&&Math.abs(o.y-e.y)<.6&&Math.abs(o.z-e.z)<.6){o.it.count+=e.it.count;e.it.count=0;break}}
      if(e.it.count<=0)ents.splice(i,1);
    }else if(e.k==='fall'){
      e.vy=Math.max(-40,e.vy-28*dt);const ny=e.y+e.vy*dt;const by=Math.floor(ny);
      const below=getB(e.bx,by,e.bz);
      if(ny<=0||(SOLID[below]&&RTYPE[below]!==1)){const ty=by+1,cur=getB(e.bx,ty,e.bz);ents.splice(i,1);
        if(cur===0||LIQ[cur]||RTYPE[cur]===1){setBlock(e.bx,ty,e.bz,e.id);matSound(blockMat(e.id),'place',e.x,ty,e.z)}else dropItem(e.x,ty+.2,e.z,e.id,1);continue}
      e.y=ny;
      if(Math.abs(P.x-e.x)<.8&&Math.abs(P.z-e.z)<.8&&e.y<P.y+P.h&&e.y+1>P.y+P.h-.2&&e.vy<-6)damagePlayer(2,'fall');
    }else if(e.k==='tnt'){
      e.fuse-=dt;e.vy-=24*dt;if(e.ground){e.vx*=.8;e.vz*=.8}physMove(e,dt,false);
      if(e.fuse<=0){ents.splice(i,1);explode(e.x,e.y+.5,e.z,4,true)}
    }else if(e.k==='arrow'){
      e.life-=dt;if(e.life<=0){ents.splice(i,1);continue}if(e.stuck)continue;
      e.vy-=20*dt;const n=Math.ceil(Math.hypot(e.vx,e.vy,e.vz)*dt/.25);let gone=false;
      for(let s=0;s<n;s++){e.x+=e.vx*dt/n;e.y+=e.vy*dt/n;e.z+=e.vz*dt/n;
        const b=getB(Math.floor(e.x),Math.floor(e.y),Math.floor(e.z));if(SOLID[b]&&e.y<Math.floor(e.y)+COLH[b]){e.stuck=true;e.life=3;sfx('arrow_hit',e.x,e.y,e.z);break}
        if(!P.dead&&e.x>P.x-P.hw&&e.x<P.x+P.hw&&e.z>P.z-P.hw&&e.z<P.z+P.hw&&e.y>P.y&&e.y<P.y+P.h){const dm=[0,randi(1,3),randi(2,4),randi(3,5)][diff()];damagePlayer(dm,'skeleton',e.x-e.vx,e.z-e.vz);sfx('arrow_hit');gone=true;break}}
      if(gone)ents.splice(i,1);
    }
  }
}

/* ---------- particles ---------- */
function spawnParticles(x,y,z,b,n){const t=BT[b*4+1];for(let i=0;i<(n||16);i++)parts.push({x:x+.2+Math.random()*.6,y:y+.2+Math.random()*.6,z:z+.2+Math.random()*.6,
  vx:(Math.random()-.5)*4,vy:Math.random()*4+1,vz:(Math.random()-.5)*4,life:.5+Math.random()*.5,t,ou:randi(0,11),ov:randi(0,11),g:18})}
function spawnPuff(x,y,z,n,size,tile){for(let i=0;i<n;i++)parts.push({x:x+rand(-.4,.4),y:y+rand(0,.8),z:z+rand(-.4,.4),vx:rand(-1,1),vy:rand(.3,1.5),vz:rand(-1,1),life:rand(.5,1.1),t:tile||TILES.white,ou:randi(0,11),ov:randi(0,11),g:-1,s:size||.12,sh:.8})}
function spawnItemCrumbs(x,y,z,id){const d=IT[id];const t=d.block?BT[d.block*4+1]:d.tex;for(let i=0;i<8;i++)parts.push({x,y,z,vx:rand(-1.5,1.5),vy:rand(1,3),vz:rand(-1.5,1.5),life:rand(.3,.6),t,ou:randi(0,11),ov:randi(0,11),g:18})}
function updateParts(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;if(p.life<=0){parts.splice(i,1);continue}
  p.vy-=(p.g||18)*dt;const nx=p.x+p.vx*dt,ny=p.y+p.vy*dt,nz=p.z+p.vz*dt;
  if(p.g>0&&SOLID[getB(Math.floor(nx),Math.floor(ny),Math.floor(nz))]){p.vx*=.3;p.vz*=.3;p.vy=0}else{p.x=nx;p.y=ny;p.z=nz}}}

/* ---------- explosions ---------- */
function explode(x,y,z,power,dropAll){
  sfx('explode',x,y,z);const pd=Math.hypot(P.x-x,P.y-y,P.z-z);if(pd<power*4)shake=Math.max(shake,.5*(1-pd/(power*4)));
  spawnPuff(x,y-.5,z,30,.35);
  const r=Math.ceil(power)+1,drops=[];
  beginBatch();
  for(let dy=-r;dy<=r;dy++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){
    const d=Math.hypot(dx,dy,dz);if(d>power*(.7+Math.random()*.6))continue;
    const bx=Math.floor(x)+dx,by=Math.floor(y)+dy,bz=Math.floor(z)+dz;if(by<=0||by>=CH)continue;
    const b=getB(bx,by,bz);if(!b||LIQ[b]||BL[b].hard<0||BL[b].resist)continue;
    if(b===B.TNT){setBlockRaw(bx,by,bz,0);remeshAround(bx,bz,true);spawnTNT(bx,by,bz,rand(.5,1.5));continue}
    dropContainer(bx,by,bz);
    setBlockRaw(bx,by,bz,0);remeshAround(bx,bz,true);
    if(Math.random()<(dropAll?1:1/power))for(const dr of blockDrops(b,null))drops.push([bx+.5,by+.3,bz+.5,dr[0],dr[1]]);
  }
  endBatch();
  for(let dy=-r-1;dy<=r+1;dy++)for(let dz=-r-1;dz<=r+1;dz++)for(let dx=-r-1;dx<=r+1;dx++)checkBlock(Math.floor(x)+dx,Math.floor(y)+dy,Math.floor(z)+dz);
  // items caught in the blast are destroyed
  for(let i=ents.length-1;i>=0;i--){const e=ents[i];if(e.k==='item'&&Math.hypot(e.x-x,e.y-y,e.z-z)<power)ents.splice(i,1)}
  for(const dr of drops)dropItem(dr[0],dr[1],dr[2],dr[3],dr[4]);
  const hurt=(e,cx,cy,cz)=>{const d=Math.hypot(cx-x,cy-y,cz-z);if(d>=power*2)return 0;const im=1-d/(power*2);
    const l=d||1;e.vx+=(cx-x)/l*im*9;e.vy+=Math.max(2,(cy-y)/l*im*9);e.vz+=(cz-z)/l*im*9;return Math.floor((im*im+im)/2*7*power*2+1)};
  if(!P.dead){let dm=hurt(P,P.x,P.y+.9,P.z);const dd=diff();if(dm){if(dd===1)dm=Math.min(dm,dm/2+1);else if(dd===3)dm*=1.5;damagePlayer(Math.round(dm),creeperBlast?'creeper':'explosion',undefined,undefined,true)}}
  for(const m of mobs){const dm=hurt(m,m.x,m.y+m.h/2,m.z);if(dm)hitMob(m,dm,x,z,true)}
}
let creeperBlast=false;

/* ---------- mobs ---------- */
const MOBS={
  pig:{name:'Pig',hp:10,hw:.45,h:.9,speed:1.6,passive:1,food:[294],drops:()=>[[B.PORK,randi(1,3)]]},
  cow:{name:'Cow',hp:10,hw:.45,h:1.4,speed:1.4,passive:1,food:[266],drops:()=>[[B.LEATHER,randi(0,2)],[B.BEEF,randi(1,3)]]},
  sheep:{name:'Sheep',hp:8,hw:.45,h:1.3,speed:1.5,passive:1,food:[266],drops:m=>[[m.sheared?0:21,1],[B.MUTTON,randi(1,2)]]},
  chicken:{name:'Chicken',hp:4,hw:.2,h:.7,speed:1.4,passive:1,food:[267],drops:()=>[[B.FEATHER,randi(0,2)],[B.CHICKEN,1]]},
  zombie:{name:'Zombie',hp:20,hw:.3,h:1.95,speed:3.1,hostile:1,dmg:[0,2,3,4.5],burn:1,see:20,follow:32,drops:()=>[[B.ROTTEN,randi(0,2)],[294,Math.random()<.025?1:0],[B.IRON_INGOT,Math.random()<.008?1:0]]},
  skeleton:{name:'Skeleton',hp:20,hw:.3,h:1.99,speed:3,hostile:1,burn:1,ranged:1,see:16,follow:22,drops:()=>[[B.BONE,randi(0,2)],[B.ARROW,randi(0,2)]]},
  creeper:{name:'Creeper',hp:20,hw:.3,h:1.7,speed:3,hostile:1,see:16,follow:22,drops:()=>[[B.GUNPOWDER,randi(0,2)]]},
  spider:{name:'Spider',hp:16,hw:.7,h:.9,speed:4.2,hostile:1,dmg:[0,2,2,3],see:16,follow:22,drops:()=>[[B.STRING,randi(0,2)]]},
};
function spawnMob(kind,x,y,z,baby){const d=MOBS[kind];const sc=baby?.5:1;
  const m={kind,x,y,z,vx:0,vy:0,vz:0,yaw:rand(0,6.28),hw:d.hw*sc,h:d.h*sc,hp:d.hp,ground:false,hurtT:0,flash:0,t:0,dir:null,walk:0,move:0,panic:0,aggro:false,fuse:0,cd:rand(0,1),
    sheared:false,burnT:0,fire:0,say:rand(3,12),dead:0,baby:!!baby,age:0,love:0,breedCd:0,target:false,seeT:0,lostT:0,losT:0,los:false,stepAcc:0,lavaT:0};
  mobs.push(m);return m}
function hitMob(m,dmg,fx,fz,bypass){
  if(m.dead||(m.hurtT>0&&!bypass))return false;
  m.hp-=dmg;m.hurtT=.5;m.flash=.3;const dx=m.x-fx,dz=m.z-fz,l=Math.hypot(dx,dz)||1;m.vx+=dx/l*6;m.vz+=dz/l*6;m.vy=Math.max(m.vy,4.5);
  const d=MOBS[m.kind];if(d.passive){m.panic=4;m.love=0}else{m.aggro=true;m.target=survival()&&!P.dead;m.lostT=0}
  mobSound(m.kind,m.hp<=0?'death':'hurt',m.x,m.y,m.z,m.baby);
  if(m.hp<=0){m.dead=.001}
  return true;
}
function mobLight(m){return getLight(Math.floor(m.x),Math.floor(m.y+Math.min(1,m.h*.6)),Math.floor(m.z))}
/* line of sight from mob eyes to player eyes (solid opaque blocks block the view) */
function mobSees(m){const ex=m.x,ey=m.y+m.h*.85,ez=m.z,tx=P.x,ty=P.y+(P.sneak?1.3:1.6),tz=P.z,dx=tx-ex,dy=ty-ey,dz=tz-ez,d=Math.hypot(dx,dy,dz);
  const n=Math.ceil(d*2);for(let i=1;i<n;i++){const t=i/n;if(OPQ[getB(Math.floor(ex+dx*t),Math.floor(ey+dy*t),Math.floor(ez+dz*t))])return false}return true}
function heldFoodFor(d){const s=inv[sel];return s&&d.food&&d.food.indexOf(s.id)>=0}
function updateMobs(dt){
  const sk=skyState(),isDay=W.time<.5&&sk.day>.6,raining=W.rainLevel>.5;
  for(let i=mobs.length-1;i>=0;i--){const m=mobs[i],d=MOBS[m.kind];
    if(m.dead){m.dead+=dt;if(m.dead>.6){mobs.splice(i,1);spawnPuff(m.x,m.y,m.z,8,.15);if(!m.baby)for(const [id,n] of d.drops(m))if(id&&n>0)dropItem(m.x,m.y+.4,m.z,id,n);}continue}
    const dist=Math.hypot(P.x-m.x,P.z-m.z),dy=P.y-m.y;
    if(d.hostile&&(dist>72||(diff()===0)||(dist>40&&Math.random()<dt/30))){mobs.splice(i,1);continue}
    if(!chunkReady(m.x,m.z)||dist>80)continue;
    if(m.hurtT>0)m.hurtT-=dt;if(m.flash>0)m.flash-=dt;m.cd-=dt;if(m.breedCd>0)m.breedCd-=dt;
    if(m.baby){m.age+=dt;if(m.age>1200){m.baby=false;m.hw=d.hw;m.h=d.h}}
    m.say-=dt;if(m.say<=0){m.say=rand(d.hostile?4:6,d.hostile?10:16);if(dist<26&&m.kind!=='creeper')mobSound(m.kind,'say',m.x,m.y+m.h*.8,m.z,m.baby)}
    const fb=getB(Math.floor(m.x),Math.floor(m.y+.4),Math.floor(m.z)),inW=LIQ[fb];
    if(fb===B.LAVA){m.fire=1;m.lavaT-=dt;if(m.lavaT<=0){m.lavaT=.5;hitMob(m,4,m.x,m.z,true)}}
    let tx=0,tz=0,spd=0;
    const canTarget=survival()&&!P.dead&&diff()>0;
    if(d.hostile){
      // sight: only within range and with a clear line of sight; they lose you when you get away
      m.losT-=dt;if(m.losT<=0){m.losT=.4;m.los=dist<d.follow&&mobSees(m)}
      const seeR=d.see*(P.sneak?.8:1);
      const spiderPassive=m.kind==='spider'&&!m.aggro&&isDay&&mobLight(m)[0]>11;
      if(!canTarget||spiderPassive)m.target=false;
      else if(!m.target){if(m.los&&dist<seeR&&Math.abs(dy)<10){m.target=true;m.lostT=0}}
      else{if(dist>d.follow||Math.abs(dy)>16)m.target=false;else if(!m.los){m.lostT+=dt;if(m.lostT>4){m.target=false;m.aggro=false}}else m.lostT=0}
      if(d.burn&&isDay&&!inW&&!raining&&getLight(Math.floor(m.x),Math.floor(m.y+m.h-.1),Math.floor(m.z))[0]>=15){m.fire=1;m.burnT-=dt;if(m.burnT<=0){m.burnT=1;hitMob(m,1,m.x,m.z,true);m.vx=m.vz=0}}else if(fb!==B.LAVA)m.fire=0;
    }
    if(d.hostile&&m.target){
      const dx=P.x-m.x,dz=P.z-m.z,l=Math.hypot(dx,dz)||1;
      if(m.kind==='skeleton'){
        if(dist<6){tx=-dx/l;tz=-dz/l;spd=d.speed*.8}else if(dist>12){tx=dx/l;tz=dz/l;spd=d.speed}else{tx=-dz/l*.6;tz=dx/l*.6;spd=d.speed*.4}
        m.yaw=Math.atan2(-dx,-dz);
        if(m.cd<=0&&dist<16&&m.los){m.cd=diff()===3?1.2:2;shootArrow(m)}
      }else if(m.kind==='creeper'){
        if(dist<3&&Math.abs(dy)<3&&m.los){if(m.fuse===0)sfx('fuse',m.x,m.y,m.z);m.fuse+=dt;spd=0}else{if(m.fuse>0)m.fuse=Math.max(0,m.fuse-dt*(dist>7?2:.5));tx=dx/l;tz=dz/l;spd=d.speed}
        m.yaw=Math.atan2(-dx,-dz);
        if(m.fuse>=1.5){mobs.splice(i,1);creeperBlast=true;explode(m.x,m.y+.8,m.z,3,false);creeperBlast=false;continue}
      }else{
        tx=dx/l;tz=dz/l;spd=d.speed*(m.baby?1.5:1);m.yaw=Math.atan2(-dx,-dz);
        if(m.kind==='spider'&&dist<3.5&&m.ground&&m.cd<.4&&Math.random()<dt*2){m.vy=5;m.vx=tx*7;m.vz=tz*7}
        const reach=m.kind==='spider'?1.6:1.3;
        if(dist<reach+P.hw&&Math.abs(dy)<1.6&&m.cd<=0&&m.los){m.cd=1;damagePlayer(d.dmg[diff()],m.kind,m.x,m.z)}
      }
    }else{
      // passive behaviour: tempt (follow food), breeding, panic, wander
      let goal=null;
      if(d.passive&&!m.panic&&!P.dead&&!spectator()&&dist<10&&heldFoodFor(d)){if(dist>2.2)goal=[P.x,P.z]}
      if(d.passive&&m.love>0){m.love-=dt;
        const mate=mobs.find(o=>o!==m&&o.kind===m.kind&&o.love>0&&!o.baby&&!o.dead&&Math.hypot(o.x-m.x,o.z-m.z)<8);
        if(mate){goal=[mate.x,mate.z];if(Math.hypot(mate.x-m.x,mate.z-m.z)<1.4){m.love=mate.love=0;m.breedCd=mate.breedCd=300;
          const b=spawnMob(m.kind,(m.x+mate.x)/2,Math.max(m.y,mate.y)+.1,(m.z+mate.z)/2,true);hearts(b.x,b.y+.5,b.z);mobSound(m.kind,'say',b.x,b.y,b.z,true)}}
        if(Math.random()<dt*2)hearts(m.x,m.y+m.h,m.z,1)}
      if(goal){const gx=goal[0]-m.x,gz=goal[1]-m.z,gl=Math.hypot(gx,gz)||1;tx=gx/gl;tz=gz/gl;spd=d.speed*1.1;m.dir=null}
      else if(m.panic>0){m.panic-=dt;if(!m.dir||Math.random()<dt*1.5){const a=rand(0,6.28);m.dir=[Math.cos(a),Math.sin(a)]}tx=m.dir[0];tz=m.dir[1];spd=d.speed*1.9}
      else{m.t-=dt;if(m.t<=0){if(Math.random()<.55){m.dir=null;m.t=rand(2,6)}else{const a=rand(0,6.28);m.dir=[Math.cos(a),Math.sin(a)];m.t=rand(2,5)}}
        if(m.dir){tx=m.dir[0];tz=m.dir[1];spd=d.speed*(d.hostile?.6:1)}}
      if(m.fuse>0)m.fuse=Math.max(0,m.fuse-dt);
      if(spd&&(d.passive||!m.target)){const fx=Math.floor(m.x+tx*.8),fz=Math.floor(m.z+tz*.8),fy=Math.floor(m.y);let drop=0;while(drop<4&&!SOLID[getB(fx,fy-1-drop,fz)]&&!LIQ[getB(fx,fy-1-drop,fz)])drop++;
        if(drop>=3||getB(fx,fy-1,fz)===B.LAVA||getB(fx,fy,fz)===B.LAVA){m.dir=null;spd=0;m.t=rand(.5,2)}}
      if(spd)m.yaw+=(((Math.atan2(-tx,-tz)-m.yaw+Math.PI*3)%(Math.PI*2))-Math.PI)*Math.min(1,dt*6);
    }
    const a=Math.min(1,dt*(m.ground?10:2));m.vx+=(tx*spd-m.vx)*a;m.vz+=(tz*spd-m.vz)*a;
    if(inW){m.vy+=((fb===B.LAVA?.6:2.2)-m.vy)*Math.min(1,dt*4)}else{m.vy-=28*dt;if(m.kind==='chicken'&&m.vy<-2)m.vy=-2}
    const ox=m.x,oz=m.z;const hit=physMove(m,dt,false);
    if(hit&&spd){if(m.kind==='spider')m.vy=3.5;else if(m.ground)m.vy=8.4;else if(!d.hostile&&Math.random()<dt*2)m.dir=null}
    const mv=Math.hypot(m.x-ox,m.z-oz);m.walk+=mv*(m.baby?3.5:2.2);m.move+=(Math.min(1,mv/dt/2)-m.move)*Math.min(1,dt*8);
    if(m.ground){m.stepAcc+=mv;if(m.stepAcc>(m.kind==='spider'?.7:1.1)){m.stepAcc=0;mobStep(m)}}
    if(m.y<-20)mobs.splice(i,1);
  }
}
function hearts(x,y,z,n){for(let i=0;i<(n||6);i++)parts.push({x:x+rand(-.4,.4),y:y+rand(0,.4),z:z+rand(-.4,.4),vx:0,vy:rand(.4,1),vz:0,life:rand(.6,1),t:TILES.wool_r,ou:4,ov:4,g:-.5,s:.08,sh:1.3})}
function feedAnimal(m,it){const d=MOBS[m.kind];if(!d.passive||!it||!d.food||d.food.indexOf(it.id)<0)return false;
  if(m.baby){m.age+=120;hearts(m.x,m.y+m.h,m.z,3);consumeHeld(1);return true}
  if(m.love>0||m.breedCd>0)return false;m.love=30;hearts(m.x,m.y+m.h,m.z,5);consumeHeld(1);sfx('eat',m.x,m.y,m.z);return true}
function shootArrow(m){
  const sx=m.x,sy=m.y+1.5,sz=m.z,tx=P.x,ty=P.y+1.1,tz=P.z,dx=tx-sx,dz=tz-sz,dh=Math.hypot(dx,dz)||1,sp=22,t=dh/sp;
  const err=[0,.14,.08,.04][diff()];const a=Math.atan2(dz,dx)+rand(-err,err);
  ents.push({k:'arrow',x:sx,y:sy,z:sz,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp,vy:(ty-sy)/t+10*t+rand(-err,err)*10,life:6,stuck:false});sfx('shoot',sx,sy,sz);
}
/* hostile spawning (survival, not peaceful) */
let spawnAcc=0;
function mobSpawning(dt){
  spawnAcc+=dt;if(spawnAcc<1)return;spawnAcc=0;
  if(!survival()||diff()===0||P.dead)return;
  const host=mobs.filter(m=>MOBS[m.kind].hostile).length;if(host>=10)return;
  const sk=skyState();const nightF=sk.day*(1-W.rainLevel*.4);
  const underground=getLight(Math.floor(P.x),Math.floor(P.y+1.5),Math.floor(P.z))[0]<6;
  for(let a=0;a<5;a++){
    const ang=rand(0,6.28),dd=underground?rand(14,32):rand(24,46),x=Math.floor(P.x+Math.cos(ang)*dd),z=Math.floor(P.z+Math.sin(ang)*dd);
    if(!chunkReady(x,z))continue;
    let top=CH-2;while(top>1&&!SOLID[getB(x,top,z)])top--;
    let y=underground?Math.floor(P.y)+randi(-8,8):(Math.random()<.5?top+1:randi(5,top));y=clamp(y,2,CH-3);
    let n=0;while(n<30&&y>1&&!(SOLID[getB(x,y-1,z)]&&OPQ[getB(x,y-1,z)]&&!SOLID[getB(x,y,z)]&&!SOLID[getB(x,y+1,z)]&&!LIQ[getB(x,y,z)]&&!LIQ[getB(x,y+1,z)])){y--;n++}
    if(n>=30||y<=1)continue;
    if(isLeaves(getB(x,y-1,z)))continue;
    if(Math.hypot(x-P.x,y-P.y,z-P.z)<12)continue;
    const [sl,bl]=getLight(x,y,z);const eff=sl*(.27+.73*nightF);
    if(bl>0||eff>7)continue;
    const kinds=['zombie','skeleton','creeper','spider'];const k=kinds[randi(0,3)];
    if(k==='spider'&&(SOLID[getB(x+1,y,z)]||SOLID[getB(x-1,y,z)]))continue;
    spawnMob(k,x+.5,y,z+.5,k==='zombie'&&Math.random()<.05);return;
  }
}
/* passive animals appear when new land is generated */
function onChunkGenerated(c,spots){
  if(!W||W.demo)return;const key=ck(c.cx,c.cz);if(W.spawned[key])return;W.spawned[key]=1;
  if(!spots.length||Math.random()>.12)return;if(mobs.filter(m=>MOBS[m.kind].passive).length>=40)return;
  const s=spots[randi(0,spots.length-1)];const kinds=s[3]===BIO_SNOW?['sheep','sheep','cow']:['pig','cow','sheep','chicken'];const k=kinds[randi(0,kinds.length-1)];
  const n=randi(2,4);for(let i=0;i<n;i++)spawnMob(k,c.cx*16+s[0]+.5+rand(-1,1),s[1]+.2,c.cz*16+s[2]+.5+rand(-1,1),i>0&&Math.random()<.3);
}
/* ---------- mob models (units: 1/16 block, forward = -Z) ---------- */
const TL=n=>TILES[n];
const pt=(all,front)=>{const a=TL(all);return[a,a,a,a,a,front?TL(front):a]};
function legs4(x0,x1,h,z0,z1,w,tex){return[{b:[x0,0,z0,x0+w,h,z0+w],p:[x0+w/2,h,z0+w/2],an:'A',t:pt(tex)},{b:[x1-w,0,z0,x1,h,z0+w],p:[x1-w/2,h,z0+w/2],an:'B',t:pt(tex)},
  {b:[x0,0,z1-w,x0+w,h,z1],p:[x0+w/2,h,z1-w/2],an:'B',t:pt(tex)},{b:[x1-w,0,z1-w,x1,h,z1],p:[x1-w/2,h,z1-w/2],an:'A',t:pt(tex)}]}
const MODELS={
  pig:[{b:[-5,6,-8,5,14,8],t:pt('pig_skin')},{b:[-4,8,-14,4,16,-6],p:[0,12,-8],an:'H',t:pt('pig_skin','pig_face')},...legs4(-5,5,6,-7,7,4,'pig_skin')],
  cow:[{b:[-6,12,-9,6,22,9],t:pt('cow_skin')},{b:[-4,16,-15,4,24,-9],p:[0,20,-9],an:'H',t:pt('cow_skin','cow_face')},...legs4(-6,6,12,-8,8,4,'cow_skin')],
  sheep:[{b:[-5,11,-9,5,21,9],t:pt('sheep_wool'),wool:1},{b:[-4,12,-8,4,20,8],t:pt('sheep_skin'),bare:1},{b:[-3,14,-15,3,20,-8],p:[0,17,-8],an:'H',t:pt('sheep_skin','sheep_face')},...legs4(-5,5,12,-8,8,4,'sheep_skin')],
  chicken:[{b:[-3,4,-4,3,10,4],t:pt('chicken_white')},{b:[-2,8,-7,2,14,-4],p:[0,9,-4],an:'H',t:pt('chicken_white','chicken_face')},
    {b:[-2,0,-1,-1,4,0],p:[-1.5,4,-.5],an:'A',t:pt('chicken_leg')},{b:[1,0,-1,2,4,0],p:[1.5,4,-.5],an:'B',t:pt('chicken_leg')},
    {b:[-4,5,-3,-3,9,3],p:[-3,9,0],an:'WL',t:pt('chicken_white')},{b:[3,5,-3,4,9,3],p:[3,9,0],an:'WR',t:pt('chicken_white')}],
  zombie:[{b:[-4,24,-4,4,32,4],p:[0,24,0],an:'H',t:pt('zombie_skin','zombie_face')},{b:[-4,12,-2,4,24,2],t:pt('zombie_shirt')},
    {b:[-8,12,-2,-4,24,2],p:[-6,22,0],an:'ARM',t:pt('zombie_skin')},{b:[4,12,-2,8,24,2],p:[6,22,0],an:'ARM2',t:pt('zombie_skin')},
    {b:[-4,0,-2,0,12,2],p:[-2,12,0],an:'A',t:pt('zombie_pants')},{b:[0,0,-2,4,12,2],p:[2,12,0],an:'B',t:pt('zombie_pants')}],
  skeleton:[{b:[-4,24,-4,4,32,4],p:[0,24,0],an:'H',t:pt('skel_bone','skel_face')},{b:[-4,12,-2,4,24,2],t:pt('skel_bone')},
    {b:[-6,12,-1,-4,24,1],p:[-5,22,0],an:'ARM',t:pt('skel_bone')},{b:[4,12,-1,6,24,1],p:[5,22,0],an:'ARM2',t:pt('skel_bone')},
    {b:[-3,0,-1,-1,12,1],p:[-2,12,0],an:'A',t:pt('skel_bone')},{b:[1,0,-1,3,12,1],p:[2,12,0],an:'B',t:pt('skel_bone')}],
  creeper:[{b:[-4,18,-4,4,26,4],p:[0,18,0],an:'H',t:pt('creeper_skin','creeper_face')},{b:[-4,6,-2,4,18,2],t:pt('creeper_skin')},...legs4(-4,4,6,-6,6,4,'creeper_skin')],
  spider:(()=>{const a=[{b:[-5,4,1,5,12,13],t:pt('spider_body')},{b:[-3,5,-5,3,11,1],t:pt('spider_body')},{b:[-4,4,-12,4,12,-4],p:[0,8,-5],an:'H',t:pt('spider_body','spider_face')}];
    for(let i=0;i<4;i++){const z=-4+i*2.6;a.push({b:[-15,7,z-1,-3,9,z+1],p:[-3,8,z],an:'SL',i,t:pt('spider_body')});a.push({b:[3,7,z-1,15,9,z+1],p:[3,8,z],an:'SR',i,t:pt('spider_body')})}return a})(),
};
function buildMob(m){
  const lt=mobLight(m),sk=lt[0]/15,bl=lt[1]/15;
  const roll=m.dead?Math.min(1,m.dead/.4)*Math.PI/2:0;
  let base=mMul(mT(m.x,m.y,m.z),mRY(m.yaw));if(roll)base=mMul(base,mRZ(roll));
  const sc=(m.kind==='spider'?.9:1)*(m.baby?.5:1);base=mMul(base,mS(sc/16));
  if(m.kind==='creeper'&&m.fuse>0){const s=1+Math.sin(m.fuse*30)*.03+m.fuse*.05;base=mMul(base,mS(s))}
  const sw=Math.sin(m.walk)*.7*m.move;
  for(const pr of MODELS[m.kind]){
    if(pr.wool&&m.sheared)continue;if(pr.bare&&!m.sheared)continue;
    let mm=base;
    if(pr.an){let rx=0,rz=0;
      switch(pr.an){case'A':rx=sw;break;case'B':rx=-sw;break;case'H':rx=0;break;
        case'ARM':rx=-1.45+Math.sin(m.walk*.5)*.08;break;case'ARM2':rx=-1.45-Math.sin(m.walk*.5)*.08;break;
        case'WL':rz=m.ground?0:-.9+Math.sin(performance.now()/40)*.5;break;case'WR':rz=m.ground?0:.9-Math.sin(performance.now()/40)*.5;break;
        case'SL':rz=.5+Math.sin(m.walk+pr.i*1.6)*.25*m.move;break;case'SR':rz=-.5-Math.sin(m.walk+pr.i*1.6+1)*.25*m.move;break}
      if(m.kind==='skeleton'&&(pr.an==='ARM'||pr.an==='ARM2'))rx=-1.5;
      const pv=pr.p,hs=(m.baby&&pr.an==='H')?1.5:1;mm=mMul(mMul(mMul(mm,mT(pv[0],pv[1],pv[2])),mMul(mMul(mRX(rx),mRZ(rz)),mS(hs))),mT(-pv[0],-pv[1],-pv[2]))}
    const b=pr.b;eCube(mm,b[0],b[1],b[2],b[3],b[4],b[5],pr.t,sk,bl);
  }
}
function drawEntities(V,FP,tint){
  const U=PW_.u;
  eReset();
  for(const e of ents){
    const l=getLight(Math.floor(e.x),Math.floor(e.y+.2),Math.floor(e.z)),sk=l[0]/15,bl=l[1]/15;
    if(e.k==='item'){const d=IT[e.it.id];if(!d)continue;const bob=Math.sin(e.age*2.5)*.06+.1;
      const copies=e.it.count>16?3:e.it.count>1?2:1;
      for(let c=0;c<copies;c++){const off=c*.07;
      if(d.block&&!d.flat){const b=d.block,h=COLH[b]<1?COLH[b]:1;const m=mMul(mMul(mT(e.x+off,e.y+bob+off,e.z-off),mRY(e.rot)),mS(.25));
        eCube(m,-.5,0,-.5,.5,h,.5,[BT[b*4+1],BT[b*4+1],BT[b*4],BT[b*4+2],BT[b*4+1],BT[b*4+3]],sk,bl)}
      else{const t=d.flat!=null?d.flat:d.tex;const m=mMul(mT(e.x+off,e.y+bob+.18,e.z),mRY(e.rot));
        eCube(m,-.2,-.2,-.003,.2,.2,.003,[-1,-1,-1,-1,t,t],sk,bl)}}
    }else if(e.k==='fall'){const b=e.id;eCube(MI(),e.x-.5,e.y,e.z-.5,e.x+.5,e.y+1,e.z+.5,[BT[b*4+1],BT[b*4+1],BT[b*4],BT[b*4+2],BT[b*4+1],BT[b*4+1]],sk,bl)}
    else if(e.k==='arrow'){const yaw=Math.atan2(-e.vx,-e.vz),pitch=Math.atan2(e.vy,Math.hypot(e.vx,e.vz));const m=mMul(mMul(mT(e.x,e.y,e.z),mRY(yaw)),mRX(pitch));const t=TILES.i_arrow;
      eCube(m,-.03,-.03,-.25,.03,.03,.25,[t,t,t,t,t,t],sk,bl,[.3,.3,.7,.7])}
  }
  eFlush();
  for(const e of ents){if(e.k!=='tnt')continue;const l=getLight(Math.floor(e.x),Math.floor(e.y+.2),Math.floor(e.z));const fl=(Math.floor(e.fuse*4)&1)?.5:0;
    gl.uniform3f(U.uAdd,fl,fl,fl);const s=e.fuse<.5?1+(.5-e.fuse)*.3:1;const b=B.TNT;
    eCube(mMul(mT(e.x,e.y,e.z),mS(s)),-.5,0,-.5,.5,1,.5,[BT[b*4+1],BT[b*4+1],BT[b*4],BT[b*4+2],BT[b*4+1],BT[b*4+1]],l[0]/15,l[1]/15);eFlush()}
  for(const m of mobs){if(!boxIn(FP,m.x-1.5,m.y,m.z-1.5,m.x+1.5,m.y+2.2,m.z+1.5))continue;
    let add=[0,0,0],tn=tint;
    if(m.flash>0||m.dead){tn=[tint[0],tint[1]*.45,tint[2]*.45];add=[.25,0,0]}
    if(m.fire)add=[add[0]+.35,add[1]+.15,0];
    if(m.kind==='creeper'&&m.fuse>0&&(Math.floor(m.fuse*8)&1))add=[.6,.6,.6];
    gl.uniform3fv(U.uTint,tn);gl.uniform3fv(U.uAdd,add);buildMob(m);eFlush()}
  gl.uniform3fv(U.uTint,tint);gl.uniform3f(U.uAdd,0,0,0);
}
/* ray vs mobs: returns {m,d} closest hit */
function rayMobs(o,dir,maxD){let best=null;for(const m of mobs){if(m.dead)continue;const t=rayBox(o,dir,[m.x-m.hw,m.y,m.z-m.hw],[m.x+m.hw,m.y+m.h,m.z+m.hw]);if(t>=0&&t<=maxD&&(!best||t<best.d))best={m,d:t}}return best}
/* ---------- player model (third-person view) ---------- */
const PT=(sides,top,bottom,back,front)=>[TL(sides),TL(sides),TL(top),TL(bottom),TL(back),TL(front)];
const PLAYER_MODEL=[
  {b:[-4,24,-4,4,32,4],p:[0,24,0],an:'H',t:PT('pl_head','pl_hair','pl_skin','pl_hair','pl_face')},
  {b:[-4,12,-2,4,24,2],t:pt('pl_shirt')},
  {b:[4,12,-2,8,24,2],p:[6,22,0],an:'RA',t:pt('pl_arm')},
  {b:[-8,12,-2,-4,24,2],p:[-6,22,0],an:'LA',t:pt('pl_arm')},
  {b:[-4,0,-2,0,12,2],p:[-2,12,0],an:'A',t:pt('pl_pants')},
  {b:[0,0,-2,4,12,2],p:[2,12,0],an:'B',t:pt('pl_pants')}];
function itemTiles(id){const d=IT[id];if(d.block&&!d.flat){const b=d.block;return{cube:true,h:COLH[b]<1?COLH[b]:1,t:[BT[b*4+1],BT[b*4+1],BT[b*4],BT[b*4+2],BT[b*4+1],BT[b*4+3]]}}
  const t=d.flat!=null?d.flat:d.tex;return{cube:false,t:[-1,-1,-1,-1,t,t]}}
function buildPlayer(){
  const lt=getLight(Math.floor(P.x),Math.floor(P.y+1.4),Math.floor(P.z)),sk=lt[0]/15,bl=lt[1]/15;
  let base=mMul(mT(P.x,P.y-(P.sneak?.12:0),P.z),mRY(P.yaw));base=mMul(base,mS(.9/16));
  const mv=Math.min(1,Math.hypot(P.vx,P.vz)/4.3),sw=Math.sin(P.walk*2.2)*.75*mv,swing=Math.sin(Math.min(1,P.swing)*Math.PI);
  let rArm=null;
  for(const pr of PLAYER_MODEL){let mm=base;
    if(pr.an){let rx=0;switch(pr.an){case'H':rx=P.pitch*.8;break;case'RA':rx=-sw+(-swing*1.6);break;case'LA':rx=sw;break;case'A':rx=sw;break;case'B':rx=-sw;break}
      const pv=pr.p;mm=mMul(mMul(mMul(mm,mT(pv[0],pv[1],pv[2])),mRX(rx)),mT(-pv[0],-pv[1],-pv[2]));if(pr.an==='RA')rArm=mm}
    const b=pr.b;eCube(mm,b[0],b[1],b[2],b[3],b[4],b[5],pr.t,sk,bl)}
  const it=inv[sel];
  if(it&&rArm){const ti=itemTiles(it.id);
    if(ti.cube){const m=mMul(mMul(rArm,mT(6,11,-3)),mRY(.6));eCube(m,-3,-3,-3,3,-3+6*ti.h,3,ti.t,sk,bl)}
    else{const m=mMul(mMul(rArm,mT(6,10,-4)),mRY(Math.PI/2));eCube(m,-6,-2,-.2,6,10,.2,ti.t,sk,bl)}}
}
