'use strict';
/* BlockLand — synthesized sound effects (original sounds made with WebAudio):
   3D positional audio (distance + stereo pan), cave echo, formant-based mob voices, rain & thunder */
let AC=null,MASTER=null,NOISE=null,REVIN=null,REVWET=null,rainSrc=null,rainGain=null,rainLP=null;
function audioUnlock(){if(!S.sound)return;try{
  if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.gain.value=.9;
    const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;MASTER.connect(comp);comp.connect(AC.destination);
    const n=AC.sampleRate*2;NOISE=AC.createBuffer(1,n,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    // cave echo: two feedback delays
    REVIN=AC.createGain();REVWET=AC.createGain();REVWET.gain.value=0;REVIN.connect(REVWET);
    for(const [dt,fb] of [[.093,.5],[.211,.42],[.347,.3]]){const dl=AC.createDelay(1);dl.delayTime.value=dt;const g=AC.createGain();g.gain.value=fb;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;
      REVWET.connect(dl);dl.connect(lp);lp.connect(g);g.connect(dl);lp.connect(MASTER)}
    // rain loop
    rainSrc=AC.createBufferSource();rainSrc.buffer=NOISE;rainSrc.loop=true;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1800;bp.Q.value=.4;
    rainLP=AC.createBiquadFilter();rainLP.type='lowpass';rainLP.frequency.value=5000;rainGain=AC.createGain();rainGain.gain.value=0;
    rainSrc.connect(bp);bp.connect(rainLP);rainLP.connect(rainGain);rainGain.connect(MASTER);rainSrc.start();
  }
  if(AC.state==='suspended')AC.resume()}catch(e){}}
/* output node for a sound at world position (or null = UI / player sound) */
function outAt(x,y,z,maxD){
  const g=AC.createGain();
  if(x===undefined){g.connect(MASTER);g.connect(REVIN);return{g,v:1}}
  const dx=x-P.x,dy=y-(P.y+1.5),dz=z-P.z,d=Math.hypot(dx,dy,dz),md=maxD||28;if(d>md)return null;
  let v=Math.pow(1-d/md,1.6);
  // muffle sounds behind solid walls
  let occ=0;if(d>2){const st=Math.ceil(d);for(let i=1;i<st;i++){const t=i/st;if(OPQ[getB(Math.floor(P.x+dx*t),Math.floor(P.y+1.5+dy*t),Math.floor(P.z+dz*t))])occ++}}
  let node=g;
  if(occ){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.max(350,1800/occ);g.connect(lp);node=lp;v*=Math.max(.35,1-occ*.15)}
  if(AC.createStereoPanner){const p=AC.createStereoPanner();const rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),l=Math.hypot(dx,dz)||1;p.pan.value=clamp((dx*rx+dz*rz)/l,-1,1)*.85;node.connect(p);p.connect(MASTER);p.connect(REVIN)}
  else{node.connect(MASTER);node.connect(REVIN)}
  return{g,v};
}
function setCaveEcho(f){if(REVWET)REVWET.gain.setTargetAtTime(f*.55,AC.currentTime,.4)}
function setRain(intensity,covered){if(!rainGain)return;rainGain.gain.setTargetAtTime(S.sound?intensity*(covered?.12:.3):0,AC.currentTime,.5);rainLP.frequency.setTargetAtTime(covered?700:5000,AC.currentTime,.5)}
function env(g,t0,v,a,dur){g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t0+a);g.gain.exponentialRampToValueAtTime(.0001,t0+dur)}
function nz(dst,t0,dur,type,f0,f1,q,v,attack){
  const src=AC.createBufferSource();src.buffer=NOISE;const f=AC.createBiquadFilter();f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(f0,t0);if(f1&&f1!==f0)f.frequency.exponentialRampToValueAtTime(f1,t0+dur);
  const g=AC.createGain();env(g,t0,v,attack||.004,dur);src.connect(f);f.connect(g);g.connect(dst);src.start(t0,Math.random()*1.5,dur+.05)}
function tone(dst,t0,dur,type,f0,f1,v,attack,filt){
  const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t0);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t0+dur);
  const g=AC.createGain();env(g,t0,v,attack||.01,dur);let last=o;if(filt){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=filt;o.connect(f);last=f}last.connect(g);g.connect(dst);o.start(t0);o.stop(t0+dur+.05);return o}
/* formant voice: curve = [[timeFraction,freq],...]; formants = [[freq,Q,gain],...] */
function voice(dst,t,dur,curve,o){
  const osc=AC.createOscillator();osc.type=o.type||'sawtooth';osc.frequency.setValueAtTime(curve[0][1],t);
  for(let i=1;i<curve.length;i++)osc.frequency.linearRampToValueAtTime(curve[i][1],t+curve[i][0]*dur);
  const srcs=[osc];
  if(o.detune){const o2=AC.createOscillator();o2.type=osc.type;o2.detune.value=o.detune;o2.frequency.setValueAtTime(curve[0][1],t);for(let i=1;i<curve.length;i++)o2.frequency.linearRampToValueAtTime(curve[i][1],t+curve[i][0]*dur);srcs.push(o2)}
  if(o.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.vib[0];lg.gain.value=o.vib[1];l.connect(lg);srcs.forEach(s=>lg.connect(s.frequency));l.start(t);l.stop(t+dur+.1)}
  const mix=AC.createGain();mix.gain.value=1;srcs.forEach(s=>s.connect(mix));
  let pre=mix;
  if(o.trem){const tg=AC.createGain();tg.gain.value=.5;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.trem;lg.gain.value=.5;l.connect(lg);lg.connect(tg.gain);l.start(t);l.stop(t+dur+.1);mix.connect(tg);pre=tg}
  const e=AC.createGain();env(e,t,o.v||.3,o.a||.03,dur);
  for(const [f,q,gn] of (o.form||[[800,2,1]])){const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=q;const fg=AC.createGain();fg.gain.value=gn;pre.connect(bp);bp.connect(fg);fg.connect(e)}
  if(o.breath){const n=AC.createBufferSource();n.buffer=NOISE;const bf=AC.createBiquadFilter();bf.type='bandpass';bf.frequency.value=o.breath[0];bf.Q.value=1;const bg=AC.createGain();bg.gain.value=o.breath[1];n.connect(bf);bf.connect(bg);bg.connect(e);n.start(t,Math.random(),dur+.1)}
  e.connect(dst);srcs.forEach(s=>{s.start(t);s.stop(t+dur+.1)});
}
const MAT={ // material recipes: [filter, freq, q, length, volume, grains]
  grass:['lowpass',1100,.7,.16,.55,3],gravel:['bandpass',900,.9,.18,.6,4],stone:['bandpass',1500,1.6,.12,.55,2],wood:['bandpass',520,3,.14,.65,2],
  sand:['highpass',1400,.6,.2,.4,3],glass:['highpass',2600,2,.12,.45,1],cloth:['lowpass',600,.7,.14,.5,2],snow:['lowpass',1500,.6,.18,.45,3]};
function matSound(mat,kind,x,y,z,vol){
  if(!S.sound||!AC)return;const o=outAt(x,y,z,20);if(!o)return;const v3=o.v*(vol||1),dst=o.g;o.g.gain.value=1;
  const m=MAT[mat]||MAT.stone,t=AC.currentTime;
  const scale=kind==='step'?.3:kind==='hit'?.35:kind==='place'?.9:1,len=m[3]*(kind==='step'?.6:kind==='hit'?.5:1),pitch=kind==='place'?.8:kind==='hit'?1.1:1;
  const n=kind==='step'||kind==='hit'?Math.max(1,m[5]-1):m[5];
  for(let i=0;i<n;i++){const ti=t+i*len*.28+Math.random()*.01;nz(dst,ti,len*(.7+Math.random()*.5),m[0],m[1]*pitch*(.85+Math.random()*.3),m[1]*pitch*.7,m[2],m[4]*scale*v3)}
  if(mat==='wood')tone(dst,t,.08*(kind==='step'?.6:1),'triangle',170*pitch,120,.25*scale*v3);
  if(mat==='stone')tone(dst,t,.05,'square',90*pitch,60,.06*scale*v3,.002,600);
  if(mat==='glass'&&kind==='dig'){for(let i=0;i<5;i++)tone(dst,t+i*.025,.12,'sine',2200+Math.random()*3000,1800,.08*v3,.002)}
}
function blockMat(b){const d=BL[b];return d?d.snd:'stone'}
function sfx(name,x,y,z){
  if(!S.sound||!AC)return;try{
  const o=outAt(x,y,z,name==='explode'||name==='thunder'?90:32);if(!o)return;const v3=o.v,D=o.g,t=AC.currentTime;
  switch(name){
    case'pop':tone(D,t,.07,'sine',500+Math.random()*300,1300+Math.random()*400,.25*v3,.003);break;
    case'hurt':voice(D,t,.22,[[0,330],[1,170]],{type:'sawtooth',form:[[700,3,1],[1300,4,.5]],v:.5,a:.005,breath:[900,.4]});break;
    case'eat':nz(D,t,.09,'bandpass',900+Math.random()*500,600,1.5,.4,.003);nz(D,t+.04,.06,'bandpass',1400,900,1.5,.25,.003);break;
    case'burp':voice(D,t,.4,[[0,140],[1,80]],{form:[[400,3,1],[800,3,.4]],v:.4,a:.02});break;
    case'explode':nz(D,t,1.8,'lowpass',1200,50,.7,1.3*v3,.003);tone(D,t,1,'sine',75,28,.9*v3,.005);nz(D,t,.3,'highpass',1500,900,.5,.5*v3,.002);break;
    case'thunder':nz(D,t,3.5,'lowpass',400,60,.6,1.2*v3,.02);nz(D,t+.05,.4,'lowpass',2500,300,.5,.6*v3,.003);tone(D,t,2.5,'sine',55,30,.5*v3,.05);break;
    case'fuse':nz(D,t,1.5,'highpass',3000,5000,.6,.4*v3,1.2);break;
    case'splash':nz(D,t,.5,'bandpass',900,300,.8,.55*v3,.01);nz(D,t+.05,.35,'highpass',2500,1500,.5,.25*v3);break;
    case'land':nz(D,t,.12,'lowpass',500,200,.8,.5,.003);tone(D,t,.12,'sine',90,50,.4);break;
    case'break_tool':nz(D,t,.15,'highpass',2500,1500,1,.5);tone(D,t,.12,'square',900,300,.15,.002,2000);break;
    case'click':tone(D,t,.04,'square',1200,900,.08,.002,3000);break;
    case'open':voice(D,t,.4,[[0,110],[1,165]],{form:[[600,5,1],[1200,6,.4]],v:.25,a:.04});nz(D,t,.3,'bandpass',600,900,3,.12,.05);break;
    case'close':voice(D,t,.2,[[0,160],[1,100]],{form:[[500,5,1]],v:.25});nz(D,t+.15,.06,'bandpass',500,400,2,.35);break;
    case'swing':nz(D,t,.12,'bandpass',1800,600,1,.12,.01);break;
    case'shoot':nz(D,t,.22,'bandpass',2600,700,2,.4*v3,.005);tone(D,t,.12,'triangle',300,180,.2*v3);break;
    case'arrow_hit':nz(D,t,.08,'bandpass',700,400,2,.45*v3);tone(D,t,.06,'triangle',220,140,.25*v3);break;
    case'flint':nz(D,t,.08,'highpass',3500,2500,1,.4);nz(D,t+.08,.25,'bandpass',1200,500,1,.3,.02);break;
    case'sleep':tone(D,t,1.2,'sine',220,180,.12,.4);break;
    case'bucket_fill':nz(D,t,.45,'bandpass',500,1400,2,.4,.03);nz(D,t+.15,.3,'bandpass',900,1800,3,.25);break;
    case'bucket_empty':nz(D,t,.5,'bandpass',1400,400,2,.4,.03);break;
    case'lava':for(let i=0;i<3;i++)nz(D,t+i*.07+Math.random()*.05,.05,'lowpass',900,300,1,.45*v3,.002);break;
    case'sizzle':nz(D,t,.6,'highpass',3500,5000,.7,.35,.02);break;
    case'fizz':nz(D,t,.8,'highpass',2500,6000,.6,.5,.01);break;
    case'cave':{const k=randi(0,2);
      if(k===0){tone(D,t,4,'sine',70,48,.35,1.5);nz(D,t,3.5,'bandpass',300,120,3,.18,1.2)}
      else if(k===1){voice(D,t,3,[[0,180],[.5,140],[1,95]],{type:'triangle',form:[[400,4,1],[900,6,.5]],v:.2,a:1,vib:[3,6]})}
      else{for(let i=0;i<4;i++)nz(D,t+i*.6+Math.random()*.3,.15,'bandpass',600+Math.random()*900,400,4,.18,.005)}
      break}
    case'water_amb':nz(D,t,1.2,'bandpass',1200,800,1,.12*v3,.4);break;
  }}catch(e){}
}
/* mob voices — formant synthesis */
function mobSound(kind,what,x,y,z,baby){
  if(!S.sound||!AC)return;try{
  const o=outAt(x,y,z,what==='say'?26:30);if(!o)return;const D=o.g,v=o.v,t=AC.currentTime;
  const hurt=what==='hurt',death=what==='death',p=(baby?1.45:1)*(hurt?1.25:death?.85:1)*(1+Math.random()*.12-.06);
  switch(kind){
    case'pig':{const n=hurt?1:death?1:randi(1,2);
      for(let i=0;i<n;i++){const ti=t+i*.24;
        if(hurt||death)voice(D,ti,death?.55:.32,[[0,420*p],[.3,720*p],[1,480*p]],{type:'sawtooth',form:[[900,4,1],[1800,6,.6]],v:.5*v,a:.01,breath:[1500,.25]});
        else voice(D,ti,.18,[[0,170*p],[.35,250*p],[1,150*p]],{type:'square',detune:12,form:[[700,4,1],[1250,5,.7],[2500,6,.2]],v:.45*v,a:.015,breath:[900,.3]})}break}
    case'cow':voice(D,t,hurt?.45:death?1.2:1.15,hurt?[[0,190*p],[1,150*p]]:[[0,110*p],[.15,135*p],[.75,128*p],[1,95*p]],
      {type:'sawtooth',detune:7,form:[[350,3,1],[700,4,.6],[1100,6,.25]],vib:[5,3],v:.55*v,a:hurt?.02:.12,breath:[500,.15]});
      if(!hurt){const f=AC.createBiquadFilter();}break;
    case'sheep':voice(D,t,hurt?.35:.7,[[0,300*p],[.2,330*p],[1,270*p]],{type:'sawtooth',form:[[850,4,1],[1500,5,.6],[2600,7,.2]],vib:[6,8],trem:hurt?0:21,v:.5*v,a:.03,breath:[1300,.2]});break;
    case'chicken':{const n=hurt?1:randi(2,4);for(let i=0;i<n;i++){const ti=t+i*(.1+Math.random()*.05),last=i===n-1&&!hurt;
      voice(D,ti,last?.22:.07,last?[[0,850*p],[.4,1300*p],[1,900*p]]:[[0,700*p],[1,560*p]],{type:'square',form:[[1100,5,1],[2400,6,.5]],v:.35*v,a:.004})}break}
    case'zombie':{const d=hurt?.45:death?1.6:rand(.9,1.4);
      voice(D,t,d,death?[[0,120*p],[1,55*p]]:hurt?[[0,150*p],[.3,175*p],[1,110*p]]:[[0,85*p],[.3,108*p],[.7,96*p],[1,70*p]],
        {type:'sawtooth',detune:18,form:[[420,3,1],[900,5,.45],[1700,7,.15]],vib:[4.5,7],v:.6*v,a:hurt?.02:.25,breath:[600,.35]});break}
    case'skeleton':{const n=hurt?5:death?12:randi(5,9);for(let i=0;i<n;i++){const ti=t+i*(.035+Math.random()*.03);
      nz(D,ti,.025,'bandpass',1600+Math.random()*1500,1200,6,.55*v,.001);if(Math.random()<.4)tone(D,ti,.04,'triangle',500+Math.random()*400,300,.15*v,.001)}
      if(hurt||death)voice(D,t,.25,[[0,260*p],[1,180*p]],{type:'triangle',form:[[500,8,1]],v:.25*v,a:.005});break}
    case'creeper':if(hurt||death){nz(D,t,.3,'bandpass',1400,700,1,.4*v);nz(D,t+.05,.2,'lowpass',500,200,1,.3*v)}break;
    case'spider':{if(hurt||death)voice(D,t,death?.6:.3,[[0,1400*p],[.4,1700*p],[1,900*p]],{type:'sawtooth',form:[[2200,6,1],[3500,8,.5]],v:.35*v,a:.005,breath:[3000,.5]});
      else{const n=AC.createBufferSource();n.buffer=NOISE;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2800;bp.Q.value=2;const tg=AC.createGain();tg.gain.value=0;
        const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=32;lg.gain.value=.5;l.connect(lg);lg.connect(tg.gain);const e=AC.createGain();env(e,t,.5*v,.05,.55);
        n.connect(bp);bp.connect(tg);tg.connect(e);e.connect(D);n.start(t,Math.random(),.7);l.start(t);l.stop(t+.7);
        for(let i=0;i<4;i++)nz(D,t+.1+i*.08,.02,'highpass',3500,3000,3,.3*v,.001)}break}
  }}catch(e){}
}
function mobStep(m){
  if(!S.sound||!AC)return;const d=Math.hypot(m.x-P.x,m.z-P.z);if(d>14)return;
  const b=getB(Math.floor(m.x),Math.floor(m.y-.2),Math.floor(m.z));const big=m.kind==='cow'||m.kind==='zombie'?1:.6;
  if(b)matSound(blockMat(b),'step',m.x,m.y,m.z,big*(m.baby?.5:1));
  if(m.kind==='skeleton'){const o=outAt(m.x,m.y,m.z,14);if(o)for(let i=0;i<2;i++)nz(o.g,AC.currentTime+i*.03,.02,'bandpass',2200,1800,6,.25*o.v,.001)}
  if(m.kind==='spider'){const o=outAt(m.x,m.y,m.z,14);if(o)for(let i=0;i<3;i++)nz(o.g,AC.currentTime+i*.04,.015,'highpass',4000,3500,3,.2*o.v,.001)}
}
