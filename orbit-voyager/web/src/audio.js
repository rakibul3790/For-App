// Synthesized sound: engines, wind, re-entry, separations, countdown beeps, ambient music.
export class Audio {
  constructor() { this.ctx = null; this.enabled = true; this.musicOn = true; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = this.enabled ? 0.9 : 0; this.master.connect(c.destination);
    this.sfx = c.createGain(); this.sfx.gain.value = 1; this.sfx.connect(this.master);
    this.musicGain = c.createGain(); this.musicGain.gain.value = this.musicOn ? 0.22 : 0; this.musicGain.connect(this.master);
    // noise buffers
    const len = c.sampleRate * 3;
    const buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    this.brown = buf;
    const wb = c.createBuffer(1, len, c.sampleRate), wd = wb.getChannelData(0);
    for (let i = 0; i < len; i++) wd[i] = Math.random() * 2 - 1;
    this.white = wb;
    // engine chain
    this.engSrc = this.loop(this.brown);
    this.engLP = c.createBiquadFilter(); this.engLP.type = 'lowpass'; this.engLP.frequency.value = 400;
    this.engGain = c.createGain(); this.engGain.gain.value = 0;
    this.engSrc.connect(this.engLP); this.engLP.connect(this.engGain); this.engGain.connect(this.sfx);
    this.crackSrc = this.loop(this.white);
    this.crackBP = c.createBiquadFilter(); this.crackBP.type = 'bandpass'; this.crackBP.frequency.value = 1800; this.crackBP.Q.value = 0.6;
    this.crackGain = c.createGain(); this.crackGain.gain.value = 0;
    this.crackSrc.connect(this.crackBP); this.crackBP.connect(this.crackGain); this.crackGain.connect(this.sfx);
    this.rumble = c.createOscillator(); this.rumble.type = 'sawtooth'; this.rumble.frequency.value = 38;
    this.rumLP = c.createBiquadFilter(); this.rumLP.type = 'lowpass'; this.rumLP.frequency.value = 90;
    this.rumGain = c.createGain(); this.rumGain.gain.value = 0;
    this.rumble.connect(this.rumLP); this.rumLP.connect(this.rumGain); this.rumGain.connect(this.sfx); this.rumble.start();
    // wind
    this.windSrc = this.loop(this.white);
    this.windBP = c.createBiquadFilter(); this.windBP.type = 'bandpass'; this.windBP.frequency.value = 700; this.windBP.Q.value = 0.8;
    this.windGain = c.createGain(); this.windGain.gain.value = 0;
    this.windSrc.connect(this.windBP); this.windBP.connect(this.windGain); this.windGain.connect(this.sfx);
    this.startMusic();
  }
  loop(buf) { const s = this.ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(0, Math.random() * 2); return s; }
  setEnabled(on) { this.enabled = on; if (this.master) this.master.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.1); }
  setMusic(on) { this.musicOn = on; if (this.musicGain) this.musicGain.gain.setTargetAtTime(on ? 0.22 : 0, this.ctx.currentTime, 0.5); }

  // continuous state each frame
  update(s) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const big = s.bigEngine ? 1 : 0.45;
    const vac = 1 - s.pressure;
    const eng = s.thrust * (0.25 + 0.75 * s.pressure) * big + s.thrust * vac * 0.18;
    this.engGain.gain.setTargetAtTime(eng * 0.9 * s.near, t, 0.08);
    this.engLP.frequency.setTargetAtTime(200 + 1400 * s.pressure * s.thrust + 150 * s.thrust, t, 0.1);
    this.crackGain.gain.setTargetAtTime(s.thrust * s.pressure * big * 0.25 * s.near, t, 0.08);
    this.rumGain.gain.setTargetAtTime(s.thrust * big * (0.35 + 0.4 * s.pressure) * s.near, t, 0.1);
    this.rumble.frequency.setTargetAtTime(32 + 10 * s.thrust + Math.random() * 3, t, 0.05);
    const wind = Math.min(1, s.dynP / 25000) * 0.8 + Math.min(1, s.heat / 3e7) * 0.6;
    this.windGain.gain.setTargetAtTime(wind * 0.6, t, 0.15);
    this.windBP.frequency.setTargetAtTime(400 + Math.min(2500, s.speed * 1.2), t, 0.2);
  }

  env(node, g, a, d) {
    const t = this.ctx.currentTime;
    node.gain.setValueAtTime(0.0001, t); node.gain.exponentialRampToValueAtTime(g, t + a); node.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  burst(buf, freq, type, g, a, d, sweepTo) {
    if (!this.ctx) return;
    const c = this.ctx;
    const s = c.createBufferSource(); s.buffer = buf;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, c.currentTime + a + d);
    const gn = c.createGain(); this.env(gn, g, a, d);
    s.connect(f); f.connect(gn); gn.connect(this.sfx); s.start(); s.stop(c.currentTime + a + d + 0.1);
  }
  tone(freq, g, d, type = 'sine', slide) {
    if (!this.ctx) return;
    const c = this.ctx;
    const o = c.createOscillator(); o.type = type; o.frequency.value = freq;
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, c.currentTime + d);
    const gn = c.createGain(); this.env(gn, g, 0.005, d);
    o.connect(gn); gn.connect(this.sfx); o.start(); o.stop(c.currentTime + d + 0.05);
  }
  beep(hi) { this.tone(hi ? 1320 : 880, 0.18, 0.18, 'sine'); }
  click() { this.tone(1800, 0.05, 0.04, 'triangle'); }
  clunk() { this.burst(this.brown, 500, 'lowpass', 0.9, 0.005, 0.5); this.tone(70, 0.6, 0.35, 'sine', 35); this.burst(this.white, 3000, 'bandpass', 0.15, 0.002, 0.25); }
  pyro() { this.burst(this.white, 2500, 'bandpass', 0.5, 0.002, 0.18); this.tone(120, 0.3, 0.2, 'square', 60); }
  chute() { this.burst(this.white, 400, 'bandpass', 0.6, 0.05, 1.2, 1500); }
  thud() { this.tone(55, 0.8, 0.4, 'sine', 30); this.burst(this.brown, 300, 'lowpass', 0.7, 0.003, 0.5); }
  boom() { this.burst(this.brown, 900, 'lowpass', 1.2, 0.01, 2.5, 80); this.tone(45, 1.0, 1.8, 'sine', 20); this.burst(this.white, 2000, 'lowpass', 0.6, 0.005, 1.2, 200); }
  step() { this.burst(this.white, 900, 'bandpass', 0.12, 0.003, 0.09); }
  success() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.12, 0.35, 'triangle'), i * 120)); }

  // slow generative pads
  startMusic() {
    const c = this.ctx;
    const delay = c.createDelay(2); delay.delayTime.value = 0.9;
    const fb = c.createGain(); fb.gain.value = 0.45;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
    delay.connect(fb); fb.connect(lp); lp.connect(delay);
    const out = c.createGain(); out.gain.value = 1; out.connect(this.musicGain); delay.connect(this.musicGain);
    this.musicOut = out; this.musicDelay = delay;
    const chords = [[220, 261.6, 329.6, 493.9], [174.6, 261.6, 349.2, 440], [196, 246.9, 293.7, 392], [164.8, 246.9, 329.6, 415.3], [146.8, 220, 293.7, 370]];
    let k = 0;
    const play = () => {
      if (!this.ctx) return;
      const ch = chords[k++ % chords.length];
      const t = c.currentTime;
      for (const f of ch) {
        for (const det of [-3, 3]) {
          const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f / 2; o.detune.value = det;
          const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 3.5); g.gain.exponentialRampToValueAtTime(0.0001, t + 11);
          o.connect(g); g.connect(out); g.connect(delay); o.start(t); o.stop(t + 11.5);
        }
      }
      // sparkle
      const sp = ch[Math.floor(Math.random() * 4)] * 2;
      setTimeout(() => { if (!this.ctx) return; const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = sp; const g = c.createGain(); this.env(g, 0.04, 0.02, 2.5); o.connect(g); g.connect(delay); g.connect(out); o.start(); o.stop(c.currentTime + 2.6); }, 3000 + Math.random() * 3000);
      setTimeout(play, 8000);
    };
    play();
  }
}
