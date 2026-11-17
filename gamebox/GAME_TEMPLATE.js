/*
  Game Box — game file template
  ------------------------------
  Import this file with the + button in Game Box. A game file is plain JavaScript that calls
  GameBox.register({...}). Extend Scene to get the countdown intro, the winner card and the fade-out
  for free, and read colors from T (T.bg, T.card, T.ink, T.muted, T.line) so it works in light and dark mode.

  Useful helpers already in the app: rand(a,b), randi(a,b), pick(list), clamp(v,a,b), rr(ctx,x,y,w,h,r),
  COLORS (list of {n:name, c:hex}), Sfx.tone(freq, seconds, type, volume), fmtTime(seconds).
  Scene gives you: this.bx/by/bw/bh (board), this.s (scale), this.time, this.dur(min,max),
  this.card(...), this.chips(list,y), this.drawTimer(left,x,y), this.footerText(text,y),
  this.pushFeed(text,color), this.tick(left), this.finish(title, subtitle, color).
*/
class BouncingDots extends Scene {
  constructor(env) {
    super(env, 'BOUNCING DOTS');
    this.D = this.dur(30, 60);                      // match length in seconds
    this.teams = COLORS.slice(0, 3).map(c => ({ ...c, hits: 0 }));
    this.dots = this.teams.map((t, i) => ({ t: i, x: this.bw * (i + 1) / 4, y: this.bh / 2,
      vx: rand(-1, 1) * this.bw * .4, vy: rand(-1, 1) * this.bh * .4 }));
    this.r = Math.min(this.bw, this.bh) * .05;
  }
  update(dt) {                                      // called every frame while playing
    for (const d of this.dots) {
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x < this.r || d.x > this.bw - this.r) { d.vx *= -1; this.teams[d.t].hits++; Sfx.tone(500, .05, 'sine', .06); }
      if (d.y < this.r || d.y > this.bh - this.r) { d.vy *= -1; this.teams[d.t].hits++; Sfx.tone(700, .05, 'sine', .06); }
      d.x = clamp(d.x, this.r, this.bw - this.r); d.y = clamp(d.y, this.r, this.bh - this.r);
    }
    this.tick(this.D - this.time);
    if (this.time >= this.D) {
      const w = this.teams.slice().sort((a, b) => b.hits - a.hits)[0];
      this.finish(w.n.toUpperCase() + ' WINS!', this.teams.map(t => t.n + ' ' + t.hits).join(' · '), w.c);
    }
  }
  pickInfo() {                                      // optional: big "pick" card shown before the countdown
    return { title: 'PICK YOUR COLOR!', items: this.teams.map(t => ({ c: t.c, label: t.n })) };
  }
  draw() {                                          // called every frame; draw the header and board
    const ctx = this.ctx, s = this.s;
    this.chips(this.teams.map(t => ({ c: t.c, v: t.hits })), this.by - this.head + 112 * s);
    this.card(this.bx, this.by, this.bw, this.bh, 22 * s);
    for (const d of this.dots) {
      ctx.fillStyle = this.teams[d.t].c;
      ctx.beginPath(); ctx.arc(this.bx + d.x, this.by + d.y, this.r, 0, 7); ctx.fill();
    }
    this.footerText(fmtTime(Math.ceil(Math.max(0, this.D - this.time))) + ' left · Most wall hits wins', this.by + this.bh + 60 * s);
  }
}

GameBox.register({
  id: 'bouncing-dots',
  name: 'Bouncing Dots',
  tagline: 'Three dots bounce around. The one that hits the walls most wins.',
  meta: '30–60 s · template game',
  create: env => new BouncingDots(env)          // thumb(canvas) is optional
});
