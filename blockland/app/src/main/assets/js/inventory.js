'use strict';
/* BlockLand — inventory model, containers (chest/furnace), crafting, inventory screens, item icons */
let inv=new Array(36).fill(null),sel=0,cursor=null;
let craftGrid=[],craftW=2,invMode=null,openKey=null;
const ICONC={};
function iconURL(id){
  if(ICONC[id])return ICONC[id];const d=IT[id];if(!d)return'';
  const c=document.createElement('canvas'),S2=64;c.width=c.height=S2;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const drawT=(t)=>x.drawImage(atlasCanvas,(t%TPR)*TS,Math.floor(t/TPR)*TS,TS,TS,0,0,TS,TS);
  if(d.block&&!d.flat){const b=d.block,h=COLH[b]<1?COLH[b]:1,k=S2/32,sh=LIGHT[b]?0:1;
    const face=(t,a,bb,cc,dd,e,f,shade)=>{x.setTransform(a,bb,cc,dd,e,f);drawT(t);if(shade){x.fillStyle='rgba(0,0,0,'+shade+')';x.fillRect(0,0,TS,TS)}};
    const top=2+(1-h)*S2/2;
    face(BT[b*4],k,k/2,-k,k/2,S2/2,top,0);
    face(BT[b*4+3]!==BT[b*4+1]?BT[b*4+3]:BT[b*4+1],k,k/2,0,k*1.06*h,0,top+S2/4,.22*sh);
    face(BT[b*4+1],k,-k/2,0,k*1.06*h,S2/2,top+S2/2,.4*sh);
  }else{x.setTransform(S2/TS*.9,0,0,S2/TS*.9,S2*.05,S2*.05);drawT(d.flat!=null?d.flat:d.tex)}
  return ICONC[id]=c.toDataURL();
}
const atlasCanvas=document.createElement('canvas');atlasCanvas.width=atlasCanvas.height=AW;atlasCanvas.getContext('2d').putImageData(aimg,0,0);

/* ---------- inventory model ---------- */
const stackable=id=>!IT[id].dur&&maxStack(id)>1;
function addItem(id,count,dmg){
  let left=count;const mx=maxStack(id);
  if(stackable(id)){for(let i=0;i<36&&left>0;i++){const s=inv[i];if(s&&s.id===id&&s.count<mx){const m=Math.min(mx-s.count,left);s.count+=m;left-=m}}}
  for(let i=0;i<36&&left>0;i++){if(!inv[i]){const m=Math.min(mx,left);inv[i]={id,count:m,dmg:dmg||0};left-=m}}
  return left;
}
function giveOrDrop(id,count,dmg){const l=addItem(id,count,dmg);if(l>0)dropItem(P.x,P.y+1.2,P.z,id,l,dmg,[ -Math.sin(P.yaw)*3,2,-Math.cos(P.yaw)*3]);onInvChanged()}
function held(){return inv[sel]}
function consumeHeld(n){if(!survival())return;const s=inv[sel];if(!s)return;s.count-=n||1;if(s.count<=0)inv[sel]=null;onInvChanged()}
function damageHeld(n){if(!survival())return;const s=inv[sel];if(!s||!IT[s.id].dur)return;s.dmg+=n;if(s.dmg>=IT[s.id].dur){inv[sel]=null;sfx('break_tool');spawnItemCrumbs(P.x,P.y+1.3,P.z,s.id);toast(itemName(s.id)+' broke!')}onInvChanged()}
function countItems(){const m={};const add=s=>{if(s)m[s.id]=(m[s.id]||0)+s.count};inv.forEach(add);craftGrid.forEach(add);return m}

/* ---------- containers ---------- */
function getContainer(key,type){let c=W.containers[key];if(!c){c=type==='chest'?{type,slots:new Array(27).fill(null)}:{type,slots:[null,null,null],burn:0,burnMax:0,cook:0};W.containers[key]=c}return c}
function dropContainer(x,y,z){const key=x+','+y+','+z,c=W.containers[key];if(!c)return;for(const s of c.slots)if(s)dropItem(x+.5,y+.5,z+.5,s.id,s.count,s.dmg);delete W.containers[key];if(openKey===key)setState('play')}
function furnaceTick(dt){
  for(const key in W.containers){const c=W.containers[key];if(c.type!=='furnace')continue;
    const [x,y,z]=key.split(',').map(Number);const b=getB(x,y,z);if(chunkLoaded(x,z)&&!isFurnace(b)){delete W.containers[key];continue}
    const [inp,fuel,out]=c.slots;const res=inp?SMELT[inp.id]:undefined;
    const canOut=res!==undefined&&(!out||(out.id===res&&out.count<maxStack(res)));
    if(c.burn>0)c.burn-=dt;
    if(c.burn<=0&&canOut&&fuel&&fuelOf(fuel.id)){c.burn=c.burnMax=fuelOf(fuel.id);fuel.count--;if(fuel.count<=0)c.slots[1]=fuel.id===B.LAVA_BUCKET?{id:B.BUCKET,count:1,dmg:0}:null;if(openKey===key)renderInvScreen()}
    if(c.burn>0&&canOut){c.cook+=dt;if(c.cook>=SMELT_TIME){c.cook=0;inp.count--;if(inp.count<=0)c.slots[0]=null;if(out)out.count++;else c.slots[2]={id:res,count:1,dmg:0};if(openKey===key)renderInvScreen()}}
    else c.cook=Math.max(0,c.cook-dt*2);
    if(c.burn<0)c.burn=0;
    const lit=c.burn>0;
    if(chunkLoaded(x,z)&&isFurnace(b)){const f=(b-63)%4,want=(lit?67:63)+f;if(b!==want)setBlock(x,y,z,want,true)}
  }
}

/* ---------- slot interaction (tap / long-press) ---------- */
const same=(a,b)=>a&&b&&a.id===b.id&&stackable(a.id);
function clickSlot(ref,long){
  const s=ref.get();
  if(!cursor){if(!s)return;if(long&&s.count>1){const h=Math.ceil(s.count/2);cursor={id:s.id,count:h,dmg:s.dmg};s.count-=h;ref.set(s)}else{cursor=s;ref.set(null)}}
  else if(ref.takeOnly){if(s&&same(s,cursor)&&cursor.count+s.count<=maxStack(s.id)){cursor.count+=s.count;ref.set(null)}}
  else{if(ref.canPut&&!ref.canPut(cursor))return;
    if(!s){if(long){ref.set({id:cursor.id,count:1,dmg:cursor.dmg});cursor.count--}else{ref.set(cursor);cursor=null}}
    else if(same(s,cursor)){const mx=maxStack(s.id);if(long){if(s.count<mx){s.count++;cursor.count--}}else{const mv=Math.min(mx-s.count,cursor.count);s.count+=mv;cursor.count-=mv}ref.set(s)}
    else{ref.set(cursor);cursor=s}
    if(cursor&&cursor.count<=0)cursor=null}
  sfx('click');renderInvScreen();onInvChanged();
}
function slotEl(item,onTap,onLong,cls){
  const el=document.createElement('div');el.className='slot'+(cls?' '+cls:'');
  if(item){const im=new Image();im.src=iconURL(item.id);el.appendChild(im);
    if(item.count>1){const n=document.createElement('b');n.textContent=item.count;el.appendChild(n)}
    const d=IT[item.id];if(d&&d.dur&&item.dmg>0){const bar=document.createElement('i');const f=1-item.dmg/d.dur;bar.style.width=(f*80)+'%';bar.style.background='hsl('+Math.round(f*120)+',90%,50%)';el.appendChild(bar)}}
  let tm=null,longDone=false;
  el.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();longDone=false;if(onLong)tm=setTimeout(()=>{longDone=true;onLong()},420)},{passive:false});
  el.addEventListener('touchend',e=>{e.preventDefault();clearTimeout(tm);if(!longDone)onTap&&onTap()},{passive:false});
  el.addEventListener('touchmove',e=>{},{passive:true});
  el.addEventListener('click',e=>{if(e.detail===0||!('ontouchstart' in window))onTap&&onTap()});
  el.addEventListener('contextmenu',e=>{e.preventDefault();onLong&&onLong()});
  return el;
}
const invRef=i=>({get:()=>inv[i],set:v=>inv[i]=v});

/* ---------- screens ---------- */
function openInventory(mode,key){
  if(state!=='play')return;
  invMode=mode;openKey=key||null;cursor=null;
  if(mode==='craft'||mode==='survival'){craftW=mode==='craft'?3:2;craftGrid=new Array(craftW*craftW).fill(null)}else craftGrid=[];
  if(mode==='chest'||mode==='furnace')sfx('open');
  setState('inv');renderInvScreen();
}
function closeInventory(){
  for(let i=0;i<craftGrid.length;i++)if(craftGrid[i]){giveOrDrop(craftGrid[i].id,craftGrid[i].count,craftGrid[i].dmg);craftGrid[i]=null}
  if(cursor){giveOrDrop(cursor.id,cursor.count,cursor.dmg);cursor=null}
  if(invMode==='chest'||invMode==='furnace')sfx('close');
  invMode=null;openKey=null;
}
function craftResult(){const ids=craftGrid.map(s=>s?s.id:0);return matchRecipe(ids,craftW)}
function takeCraft(all){
  let n=0;
  do{const r=craftResult();if(!r)break;const out={id:r.out,count:r.n,dmg:0};
    if(all){const left=addItem(out.id,out.count,0);if(left>0){if(left<out.count){}break}}
    else{if(cursor&&(cursor.id!==out.id||!stackable(out.id)||cursor.count+out.count>maxStack(out.id)))break;if(cursor)cursor.count+=out.count;else cursor=out}
    for(let i=0;i<craftGrid.length;i++)if(craftGrid[i]){craftGrid[i].count--;if(craftGrid[i].count<=0)craftGrid[i]=null}
    n++;}while(all&&n<64);
  if(n){sfx('click');renderInvScreen();onInvChanged()}
}
/* can the player make recipe r from inventory + grid? */
function recipeCells(r){
  if(r.shapeless)return r.shapeless.map((k,i)=>({k,x:i%craftW,y:Math.floor(i/craftW)}));
  const out=[];r.shape.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!==' ')out.push({k:r.key[ch],x,y})}));return out;
}
function canMake(r,counts){const c=Object.assign({},counts);for(const cell of recipeCells(r)){let ok=false;for(const id of cell.k)if(c[id]>0){c[id]--;ok=true;break}if(!ok)return false}return true}
function fillRecipe(r){
  if(recipeSize(r)>craftW){toast('Needs a Crafting Table');return}
  for(let i=0;i<craftGrid.length;i++)if(craftGrid[i]){const l=addItem(craftGrid[i].id,craftGrid[i].count,craftGrid[i].dmg);craftGrid[i]=l>0?{id:craftGrid[i].id,count:l,dmg:0}:null}
  if(!canMake(r,countItems())){toast('Not enough materials');renderInvScreen();return}
  for(const cell of recipeCells(r)){
    let found=-1;for(const id of cell.k){for(let i=0;i<36;i++)if(inv[i]&&inv[i].id===id){found=i;break}if(found>=0)break}
    if(found<0)break;const s=inv[found];craftGrid[cell.y*craftW+cell.x]={id:s.id,count:1,dmg:0};s.count--;if(s.count<=0)inv[found]=null}
  sfx('click');renderInvScreen();onInvChanged();
}
function renderInvScreen(){
  if(state!=='inv')return;
  const box=$('invBody');box.innerHTML='';
  $('invTitle').textContent=invMode==='creative'?'Creative Inventory':invMode==='craft'?'Crafting Table':invMode==='furnace'?'Furnace':invMode==='chest'?'Chest':'Inventory';
  // holding
  const hold=$('invHold');hold.innerHTML='';
  if(cursor&&invMode!=='creative'){hold.appendChild(slotEl(cursor,null,null,'small'));const t=document.createElement('span');t.textContent=itemName(cursor.id);hold.appendChild(t);
    const dbtn=document.createElement('button');dbtn.className='mb small';dbtn.textContent='Drop';dbtn.onclick=()=>{dropItem(P.x,P.y+1.3,P.z,cursor.id,cursor.count,cursor.dmg,[-Math.sin(P.yaw)*3.5,2.5,-Math.cos(P.yaw)*3.5]);cursor=null;renderInvScreen()};hold.appendChild(dbtn)}
  const left=document.createElement('div');left.className='inv-left';
  const right=document.createElement('div');right.className='inv-right';
  if(invMode==='creative'){
    const g=document.createElement('div');g.className='cat';
    const all=Object.values(IT).filter(d=>d.id>=256||(d.creative&&BL[d.id])).sort((a,b)=>a.id-b.id);
    for(const d of all){const el=slotEl({id:d.id,count:1},()=>{inv[sel]={id:d.id,count:maxStack(d.id),dmg:0};sfx('click');renderInvScreen();onInvChanged()},null,'cat-slot');el.title=d.name;g.appendChild(el)}
    left.appendChild(g);left.classList.add('wide');
    const hb=document.createElement('div');hb.className='grid9';for(let i=0;i<9;i++)hb.appendChild(slotEl(inv[i],()=>{sel=i;renderInvScreen();onInvChanged()},null,i===sel?'sel':''));
    right.innerHTML='<div class="lbl2">Hotbar — tap a slot, then tap any item</div>';right.appendChild(hb);
    const clr=document.createElement('button');clr.className='mb small';clr.textContent='Clear Slot';clr.onclick=()=>{inv[sel]=null;renderInvScreen();onInvChanged()};right.appendChild(clr);
    box.append(left,right);return;
  }
  if(invMode==='survival'||invMode==='craft'){
    const cr=document.createElement('div');cr.className='craft';
    const grid=document.createElement('div');grid.className='cgrid';grid.style.gridTemplateColumns='repeat('+craftW+',var(--islot))';
    craftGrid.forEach((s,i)=>grid.appendChild(slotEl(s,()=>clickSlot({get:()=>craftGrid[i],set:v=>craftGrid[i]=v},false),()=>clickSlot({get:()=>craftGrid[i],set:v=>craftGrid[i]=v},true))));
    const arrow=document.createElement('div');arrow.className='arrow';arrow.textContent='➜';
    const r=craftResult();const res=slotEl(r?{id:r.out,count:r.n}:null,()=>takeCraft(false),()=>takeCraft(true),'result'+(r?' ready':''));
    cr.append(grid,arrow,res);left.appendChild(cr);
    const hint=document.createElement('div');hint.className='hint2';hint.textContent=r?'Tap the result to craft · hold to craft all':'Recipes (tap to fill the grid):';left.appendChild(hint);
    const rl=document.createElement('div');rl.className='rlist';const counts=countItems();
    const seen=new Set();const list=[];
    for(const rc of RECIPES){if(seen.has(rc.out))continue;seen.add(rc.out);const fits=recipeSize(rc)<=craftW;const ok=canMake(rc,counts);list.push({rc,ok:ok&&fits,fits})}
    list.sort((a,b)=>(b.ok-a.ok)||(b.fits-a.fits));
    for(const it of list){const b=document.createElement('button');b.className='rb'+(it.ok?' ok':'')+(it.fits?'':' big');
      b.innerHTML='<img src="'+iconURL(it.rc.out)+'"><span>'+itemName(it.rc.out)+(it.rc.n>1?' ×'+it.rc.n:'')+(it.fits?'':'<small>Crafting Table</small>')+'</span>';b.onclick=()=>fillRecipe(it.rc);rl.appendChild(b)}
    left.appendChild(rl);
  }else if(invMode==='furnace'){
    const c=getContainer(openKey,'furnace');const fu=document.createElement('div');fu.className='furn';
    const ref=i=>({get:()=>c.slots[i],set:v=>c.slots[i]=v,canPut:i===1?(it=>fuelOf(it.id)>0):null,takeOnly:i===2});
    const col=document.createElement('div');col.className='fcol';
    col.appendChild(slotEl(c.slots[0],()=>clickSlot(ref(0)),()=>clickSlot(ref(0),true)));
    const fl=document.createElement('div');fl.className='flame';fl.innerHTML='<div id="flameF"></div>';col.appendChild(fl);
    col.appendChild(slotEl(c.slots[1],()=>clickSlot(ref(1)),()=>clickSlot(ref(1),true),'fuel'));
    const ar=document.createElement('div');ar.className='farrow';ar.innerHTML='<div id="cookF"></div>';
    fu.append(col,ar,slotEl(c.slots[2],()=>clickSlot(ref(2)),null,'result'));
    left.appendChild(fu);
    const h=document.createElement('div');h.className='hint2';h.innerHTML='Top: item to smelt (sand, cobblestone, raw iron/gold, logs, raw meat)<br>Bottom: fuel (coal, charcoal, wood, sticks)';left.appendChild(h);
    updateFurnaceBars();
  }else if(invMode==='chest'){
    const c=getContainer(openKey,'chest');const g=document.createElement('div');g.className='grid9';
    c.slots.forEach((s,i)=>{const ref={get:()=>c.slots[i],set:v=>c.slots[i]=v};g.appendChild(slotEl(s,()=>clickSlot(ref),()=>clickSlot(ref,true)))});
    left.appendChild(g);
  }
  const main=document.createElement('div');main.className='grid9';
  for(let i=9;i<36;i++)main.appendChild(slotEl(inv[i],()=>clickSlot(invRef(i)),()=>clickSlot(invRef(i),true)));
  const hb=document.createElement('div');hb.className='grid9 hbr';
  for(let i=0;i<9;i++)hb.appendChild(slotEl(inv[i],()=>clickSlot(invRef(i)),()=>clickSlot(invRef(i),true),i===sel?'sel':''));
  right.append(main,hb);
  box.append(left,right);
}
function updateFurnaceBars(){if(invMode!=='furnace'||!openKey)return;const c=W.containers[openKey];if(!c)return;const f=$('flameF'),k=$('cookF');
  if(f)f.style.height=(c.burnMax?c.burn/c.burnMax*100:0)+'%';if(k)k.style.width=(c.cook/SMELT_TIME*100)+'%'}

/* ---------- HUD (hearts, hunger, air) ---------- */
function pixIcon(map,pal){const c=document.createElement('canvas');c.width=9;c.height=9;const x=c.getContext('2d');
  map.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,y,1,1)}}));return c.toDataURL()}
const HEART=['.kk...kk.','kRRk.kRRk','kRwRkRRRk','kRRRRRRRk','kRRRRRRRk','.kRRRRRk.','..kRRRk..','...kRk...','....k....'];
const HEART_H=['.kk...kk.','kRRk.kEEk','kRwRkEEEk','kRRRREEEk','kRRRREEEk','.kRRREEk.','..kRREk..','...kRk...','....k....'];
const DRUM=['....kkk..','...kbbbk.','..kbBbbbk','..kbbbbbk','..kbbbbk.','.kwkbbk..','kwwk.k...','kwk......','.k.......'];
const DRUM_H=['....kkk..','...kEEEk.','..kbEEEEk','..kbbEEEk','..kbbbEk.','.kwkbbk..','kwwk.k...','kwk......','.k.......'];
const BUB=['..kkkkk..','.kbbbbbk.','kbwbbbbbk','kbwbbbbbk','kbbbbbbbk','kbbbbbbbk','kbbbbbbbk','.kbbbbbk.','..kkkkk..'];
const HI={hf:pixIcon(HEART,{k:'#000',R:'#e01818',w:'#ffb0b0'}),hh:pixIcon(HEART_H,{k:'#000',R:'#e01818',w:'#ffb0b0',E:'#3a0a0a'}),he:pixIcon(HEART,{k:'#000',R:'#3a0a0a',w:'#3a0a0a'}),
  df:pixIcon(DRUM,{k:'#000',b:'#b5651d',B:'#e09040',w:'#eee'}),dh:pixIcon(DRUM_H,{k:'#000',b:'#b5651d',B:'#e09040',w:'#eee',E:'#2a1a0a'}),de:pixIcon(DRUM,{k:'#000',b:'#2a1a0a',B:'#2a1a0a',w:'#555'}),
  bf:pixIcon(BUB,{k:'#0a2a6a',b:'#3a8aff',w:'#fff'})};
let hudKey='';
function updateHUD(){
  const show=survival()&&state==='play';$('stats').classList.toggle('hide',!show);if(!show)return;
  const hp=Math.ceil(P.health),fd=Math.ceil(P.food),air=P.eyeWater||P.air<15?Math.ceil(P.air/1.5):-1;
  const k=hp+'|'+fd+'|'+air+'|'+(P.hurtT>0?1:0);if(k===hudKey)return;hudKey=k;
  let h='';for(let i=0;i<10;i++){const src=hp>=i*2+2?HI.hf:hp===i*2+1?HI.hh:HI.he;h+='<img src="'+src+'"'+(hp<=4?' class="jit"':'')+'>'}$('hearts').innerHTML=h;
  let f='';for(let i=9;i>=0;i--){const src=fd>=i*2+2?HI.df:fd===i*2+1?HI.dh:HI.de;f+='<img src="'+src+'">'}$('hunger').innerHTML=f;
  let b='';if(air>=0)for(let i=9;i>=0;i--)b+=i<air?'<img src="'+HI.bf+'">':'<span></span>';$('air').innerHTML=b;
}
function hurtFlash(){const e=$('hurt');e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
