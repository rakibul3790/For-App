'use strict';
/* BlockLand — synthesized sound effects (original sounds, made with WebAudio) */
let AC=null,MASTER=null,NOISE=null;
function audioUnlock(){if(!S.sound)return;try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination);
  const n=AC.sampleRate*2;NOISE=AC.createBuffer(1,n,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}
  if(AC.state==='suspended')AC.resume()}catch(e){}}
function vol3d(x,y,z){if(x===undefined)return 1;const d=Math.hypot(x-P.x,y-P.y-1,z-P.z);return d>24?0:Math.max(0,1-d/24)}
// noise burst through a filter
function nz(t0,dur,type,f0,f1,q,v,attack,pw){
  const src=AC.createBufferSource();src.buffer=NOISE;src.playbackRate.value=1;const f=AC.createBiquadFilter();f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(f0,t0);if(f1&&f1!==f0)f.frequency.exponentialRampToValueAtTime(f1,t0+dur);
  const g=AC.createGain();g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+(attack||.004));g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  src.connect(f);f.connect(g);g.connect(MASTER);src.start(t0,Math.random()*1.5,dur+.05)}
// oscillator tone
function tone(t0,dur,type,f0,f1,v,attack,filt){
  const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t0);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t0+dur);
  const g=AC.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+(attack||.01));g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  let last=o;if(filt){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=filt;o.connect(f);last=f}last.connect(g);g.connect(MASTER);o.start(t0);o.stop(t0+dur+.05);return o}
const MAT={ // material sound recipes: [filter, freq, q, length, volume, grains]
  grass:['lowpass',1100,.7,.16,.5,3],gravel:['bandpass',900,.9,.18,.55,4],stone:['bandpass',1500,1.6,.12,.5,2],wood:['bandpass',520,3,.14,.6,2],
  sand:['highpass',1400,.6,.2,.35,3],glass:['highpass',2600,2,.12,.4,1],cloth:['lowpass',600,.7,.14,.45,2],snow:['lowpass',1500,.6,.18,.4,3]};
function matSound(mat,kind,x,y,z){ // kind: dig | place | step | hit
  const v3=vol3d(x,y,z);if(!v3)return;const m=MAT[mat]||MAT.stone,t=AC.currentTime;
  const scale=kind==='step'?.3:kind==='hit'?.35:kind==='place'?.9:1,len=m[3]*(kind==='step'?.6:kind==='hit'?.5:1);
  const pitch=kind==='place'?.8:kind==='hit'?1.1:1;
  for(let i=0;i<(kind==='step'||kind==='hit'?Math.max(1,m[5]-1):m[5]);i++){const ti=t+i*len*.28+Math.random()*.01;
    nz(ti,len*(.7+Math.random()*.5),m[0],m[1]*pitch*(.85+Math.random()*.3),m[1]*pitch*.7,m[2],m[4]*scale*v3)}
  if(mat==='wood')tone(t,.08*(kind==='step'?.6:1),'triangle',170*pitch,120,.25*scale*v3);
  if(mat==='stone')tone(t,.05,'square',90*pitch,60,.06*scale*v3,.002,600);
  if(mat==='glass'&&kind==='dig'){for(let i=0;i<5;i++)tone(t+i*.025,.12,'sine',2200+Math.random()*3000,1800,.08*v3,.002)}
}
function blockMat(b){const d=BL[b];return d?d.snd:'stone'}
function sfx(name,x,y,z){
  if(!S.sound||!AC)return;try{
  const t=AC.currentTime,v3=vol3d(x,y,z);if(!v3)return;
  switch(name){
    case'pop':tone(t,.07,'sine',500+Math.random()*300,1300+Math.random()*400,.25*v3,.003);break;
    case'hurt':tone(t,.18,'sawtooth',320,150,.35,.005,900);nz(t,.1,'lowpass',800,400,1,.2);break;
    case'eat':nz(t,.09,'bandpass',900+Math.random()*500,600,1.5,.4,.003);nz(t+.04,.06,'bandpass',1400,900,1.5,.25,.003);break;
    case'burp':tone(t,.35,'sawtooth',130,75,.3,.02,500);break;
    case'explode':nz(t,1.6,'lowpass',1200,60,.7,1.2*v3,.003);tone(t,.9,'sine',70,30,.8*v3,.005);nz(t,.3,'highpass',1500,900,.5,.4*v3,.002);break;
    case'fuse':nz(t,1.5,'highpass',3000,5000,.6,.35*v3,1.2);break;
    case'splash':nz(t,.5,'bandpass',900,300,.8,.5*v3,.01);nz(t+.05,.35,'highpass',2500,1500,.5,.2*v3);break;
    case'land':nz(t,.12,'lowpass',500,200,.8,.5,.003);tone(t,.12,'sine',90,50,.4);break;
    case'break_tool':nz(t,.15,'highpass',2500,1500,1,.5);tone(t,.12,'square',900,300,.15,.002,2000);break;
    case'click':tone(t,.04,'square',1200,900,.08,.002,3000);break;
    case'open':tone(t,.35,'sawtooth',110,160,.2,.03,700);nz(t,.3,'bandpass',600,900,3,.12,.05);break;
    case'close':tone(t,.18,'sawtooth',150,100,.2,.01,700);nz(t,.06,'bandpass',500,400,2,.3);break;
    case'swing':nz(t,.12,'bandpass',1800,600,1,.12,.01);break;
    case'shoot':nz(t,.22,'bandpass',2600,700,2,.35*v3,.005);break;
    case'arrow_hit':nz(t,.08,'bandpass',700,400,2,.4*v3);tone(t,.06,'triangle',220,140,.2*v3);break;
    case'flint':nz(t,.08,'highpass',3500,2500,1,.4);nz(t+.08,.25,'bandpass',1200,500,1,.3,.02);break;
    case'levelup':tone(t,.15,'sine',660,660,.2);tone(t+.12,.25,'sine',880,880,.2);break;
    case'drown':tone(t,.12,'sine',300,600,.2);break;
    case'sleep':tone(t,1.2,'sine',220,180,.12,.4);break;
  }}catch(e){}
}
// mob voices
function mobSound(kind,what,x,y,z){
  if(!S.sound||!AC)return;try{
  const t=AC.currentTime,v=vol3d(x,y,z);if(!v)return;const hurt=what==='hurt',death=what==='death',p=hurt?1.3:death?.8:1+Math.random()*.15-.07;
  switch(kind){
    case'pig':{const o=tone(t,.28*(death?1.5:1),'sawtooth',220*p,170*p,.3*v,.02,1100);o.frequency.setValueAtTime(220*p,t);o.frequency.linearRampToValueAtTime(330*p,t+.08);o.frequency.linearRampToValueAtTime(180*p,t+.26);nz(t,.2,'bandpass',900*p,700,4,.15*v);break}
    case'cow':{const o=tone(t,.9*(hurt?.4:1),'sawtooth',115*p,95*p,.35*v,.08,650);const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5;lg.gain.value=6;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+1);break}
    case'sheep':{const o=tone(t,.55*(hurt?.5:1),'sawtooth',300*p,260*p,.28*v,.03,1500);const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=24;lg.gain.value=25;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+.6);break}
    case'chicken':for(let i=0;i<(hurt?1:2);i++)tone(t+i*.12,.08,'square',900*p,650*p,.12*v,.004,2500);break;
    case'zombie':{const o=tone(t,1*(hurt?.4:1),'sawtooth',85*p,70*p,.35*v,.1,420);nz(t,.8*(hurt?.4:1),'lowpass',500,300,1,.15*v,.1);const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=3;lg.gain.value=10;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+1.1);break}
    case'skeleton':for(let i=0;i<(hurt?3:5);i++)nz(t+i*.05+Math.random()*.02,.03,'highpass',2500,2000,2,.3*v,.002);break;
    case'creeper':if(hurt||death)nz(t,.25,'bandpass',1500,800,1,.3*v);break;
    case'spider':nz(t,.35*(hurt?.6:1),'bandpass',2200*p,1500,2,.25*v,.02);nz(t+.05,.2,'highpass',4000,3000,1,.1*v);break;
  }}catch(e){}
}
