// Connection to the PC: finding it, the key handshake, and the encrypted channel.

const enc = new TextEncoder();
const dec = new TextDecoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const unhex = (s) => new Uint8Array((s.match(/../g) || []).map((h) => parseInt(h, 16)));

export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';
export const DEFAULT_RENDEZVOUS = 'https://ntfy.sh';

export const toHex = hex;
export const relayAuth = async (relayKey, room, role) => hex(await hmac(relayKey, `relay|${room}|${role}`));

export function normalizeCode(code) {
  return [...String(code || '').toUpperCase()].filter((c) => CODE_ALPHABET.includes(c)).join('');
}
export function formatCode(code) {
  return (normalizeCode(code).match(/.{1,4}/g) || []).join('-');
}

async function hmac(keyBytes, msg) {
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}
const aesKey = (bytes) => crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['encrypt', 'decrypt']);

// Everything is derived from the pairing code, exactly as the PC does it.
export async function deriveKeys(code) {
  const master = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('pcremote-v1|' + normalizeCode(code))));
  return {
    master,
    auth: await hmac(master, 'auth'),
    announce: await hmac(master, 'announce'),
    relay: await hmac(master, 'relay'),
    room: hex(await hmac(master, 'room')).slice(0, 32),
    topic: 'pcr-' + hex(await hmac(master, 'topic')).slice(0, 32),
  };
}

// Parses "pcremote://pair?c=…&n=…&h=ip:port,…" (the QR content) or a bare code.
export function parsePairing(input) {
  const text = String(input || '').trim();
  const out = { code: '', name: '', lan: [], rendezvous: DEFAULT_RENDEZVOUS, kind: 'pc' };
  if (/^pcremote:\/\//i.test(text)) {
    const q = new URLSearchParams(text.slice(text.indexOf('?') + 1));
    out.code = normalizeCode(q.get('c'));
    out.name = q.get('n') || '';
    out.lan = (q.get('h') || '').split(',').map((s) => s.trim()).filter((s) => /^[\w.-]+:\d+$/.test(s));
    if (q.get('r')) out.rendezvous = q.get('r');
    if (q.get('k') === 'android') out.kind = 'android';
  } else {
    out.code = normalizeCode(text);
  }
  return out.code.length === 16 ? out : null;
}

// Reads the PC's latest encrypted "I am on, reach me at …" note.
export async function fetchAnnounce(pc, timeoutMs = 7000) {
  const keys = await deriveKeys(pc.code);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const base = (pc.rendezvous || DEFAULT_RENDEZVOUS).replace(/\/+$/, '');
    const res = await fetch(`${base}/${keys.topic}/json?poll=1&since=12h`, { signal: ctl.signal, cache: 'no-store' });
    if (!res.ok) throw new Error('rendezvous ' + res.status);
    const lines = (await res.text()).split('\n').filter(Boolean);
    const key = await aesKey(keys.announce);
    for (let i = lines.length - 1; i >= 0; i--) {
      try {
        const ev = JSON.parse(lines[i]);
        if (ev.event !== 'message' || !ev.message) continue;
        const raw = Uint8Array.from(atob(ev.message.trim()), (c) => c.charCodeAt(0));
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, key, raw.slice(12));
        return JSON.parse(dec.decode(plain));
      } catch (_) { /* not ours or outdated code: try the previous one */ }
    }
    return null;
  } finally { clearTimeout(timer); }
}

function nonceBytes(dir, ctr) {
  const n = new Uint8Array(12);
  const v = new DataView(n.buffer);
  v.setUint32(0, dir);
  v.setUint32(4, Math.floor(ctr / 2 ** 32));
  v.setUint32(8, ctr >>> 0);
  return n;
}

// Messages that control the other device (dropped while in view-only mode).
const INPUT_TYPES = new Set(['m', 'key', 'g', 'gs', 'pen', 'kd', 'text', 'laser', 'tg', 'power', 'refresh', 'clip.set', 'clip.use', 'clip.paste', 'qa.run']);

export class Conn {
  constructor(ws, key, via, url, pcName) {
    this.ws = ws; this.key = key; this.via = via; this.url = url; this.pcName = pcName;
    this.sendCtr = 0; this.recvCtr = 0;
    this.sendChain = Promise.resolve(); this.recvChain = Promise.resolve();
    this.pending = new Map(); this.handlers = new Map(); this.nextId = 1;
    this.closed = false; this.onclose = null;
    ws.onmessage = (e) => { this.recvChain = this.recvChain.then(() => this._recv(e.data)).catch(() => this.close()); };
    ws.onclose = ws.onerror = () => this._closed();
    this.pingTimer = setInterval(() => this.request({ t: 'ping' }, null, 15000).catch(() => this.close()), 20000);
  }

  async _recv(data) {
    if (typeof data === 'string') return;
    const plain = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: nonceBytes(1, this.recvCtr++) }, this.key, data));
    const ml = new DataView(plain.buffer, plain.byteOffset).getUint32(0);
    const meta = JSON.parse(dec.decode(plain.subarray(4, 4 + ml)));
    const payload = plain.subarray(4 + ml);
    if (meta.re !== undefined) {
      const p = this.pending.get(meta.re);
      if (p) {
        this.pending.delete(meta.re);
        clearTimeout(p.timer);
        if (meta.ok) p.resolve(meta); else p.reject(new Error(meta.err || 'failed'));
      }
      return;
    }
    const h = this.handlers.get(meta.t);
    if (h) await h(meta, payload);
  }

  on(type, fn) { if (fn) this.handlers.set(type, fn); else this.handlers.delete(type); }

  send(meta, payload) {
    if (this.closed) return;
    if (this.blockInput && INPUT_TYPES.has(meta.t)) return;        // view only: nothing that controls the device
    const mj = enc.encode(JSON.stringify(meta));
    const body = new Uint8Array(4 + mj.length + (payload ? payload.byteLength : 0));
    new DataView(body.buffer).setUint32(0, mj.length);
    body.set(mj, 4);
    if (payload) body.set(new Uint8Array(payload.buffer || payload, payload.byteOffset || 0, payload.byteLength), 4 + mj.length);
    this.sendChain = this.sendChain.then(async () => {
      const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonceBytes(2, this.sendCtr++) }, this.key, body);
      if (this.ws.readyState === 1) this.ws.send(ct);
    }).catch(() => this.close());
  }

  request(meta, payload, timeoutMs = 20000) {
    if (this.closed) return Promise.reject(new Error('disconnected'));
    if (this.blockInput && INPUT_TYPES.has(meta.t)) return Promise.reject(new Error('view only'));
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error('timeout')); }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.send({ ...meta, id }, payload);
    });
  }

  get buffered() { return this.ws.bufferedAmount; }
  close() { try { this.ws.close(); } catch (_) {} this._closed(); }
  _closed() {
    if (this.closed) return;
    this.closed = true;
    clearInterval(this.pingTimer);
    for (const p of this.pending.values()) { clearTimeout(p.timer); p.reject(new Error('disconnected')); }
    this.pending.clear();
    if (this.onclose) this.onclose();
  }
}

// Opens one address and proves both sides know the pairing code.
function openOne(url, keys, timeoutMs, via, registry) {
  return new Promise((resolve, reject) => {
    let ws;
    try { ws = new WebSocket(url); } catch (e) { reject(e); return; }
    ws.binaryType = 'arraybuffer';
    registry.push(ws);
    let stage = 0, nonce = '', cnonce = '', name = '';
    const fail = (err) => { clearTimeout(timer); try { ws.close(); } catch (_) {} reject(err); };
    const timer = setTimeout(() => fail(new Error('timeout')), timeoutMs);
    ws.onerror = () => fail(new Error('unreachable'));
    ws.onclose = () => fail(new Error('closed'));
    ws.onmessage = async (e) => {
      try {
        const m = JSON.parse(e.data);
        if (stage === 0 && m.t === 'hello') {
          stage = 1; nonce = m.nonce; name = m.name || '';
          cnonce = hex(crypto.getRandomValues(new Uint8Array(16)));
          ws.send(JSON.stringify({ t: 'auth', cnonce, mac: hex(await hmac(keys.auth, `c|${nonce}|${cnonce}`)) }));
        } else if (stage === 1 && m.t === 'ok') {
          const want = hex(await hmac(keys.auth, `s|${nonce}|${cnonce}`));
          if (m.mac !== want) return fail(new Error('badpc'));
          clearTimeout(timer);
          ws.onerror = ws.onclose = ws.onmessage = null;
          const key = await aesKey(await hmac(keys.master, `session|${nonce}|${cnonce}`));
          resolve(new Conn(ws, key, via, url, name));
        } else if (m.t === 'fail') {
          const err = new Error('badcode'); err.badCode = true; fail(err);
        }
      } catch (err) { fail(err); }
    };
  });
}

const firstSuccess = (promises) => new Promise((resolve, reject) => {
  if (!promises.length) return reject(new Error('none'));
  let left = promises.length, lastErr;
  for (const p of promises) p.then(resolve, (e) => { if (!lastErr || e.badCode) lastErr = e; if (--left === 0) reject(lastErr); });
});

async function tryAll(addrs, keys, timeoutMs, via) {
  const sockets = [];
  const toUrl = (a) => (via === 'lan' ? `ws://${a}/ws` : a.replace(/^http/, 'ws').replace(/\/+$/, '') + '/ws');
  try {
    const conn = await firstSuccess(addrs.map((a) => openOne(toUrl(a), keys, timeoutMs, via, sockets)));
    for (const s of sockets) if (s !== conn.ws) { try { s.close(); } catch (_) {} }
    return conn;
  } catch (e) {
    for (const s of sockets) { try { s.close(); } catch (_) {} }
    throw e;
  }
}

// Finds the PC: first directly on the local network (fast), then through the
// internet tunnel. `pc` is updated in place with the freshest addresses.
export async function connect(pc, onUpdate, relayUrl) {
  const keys = await deriveKeys(pc.code);
  const announceP = fetchAnnounce(pc).catch(() => null);
  let badCode = false;
  const attempt = async (addrs, timeout, via) => {
    if (!addrs.length) return null;
    try { return await tryAll(addrs, keys, timeout, via); } catch (e) { if (e.badCode) badCode = true; return null; }
  };

  const tried = new Set(pc.lan || []);
  let conn = await attempt(pc.lan || [], 2500, 'lan');
  if (conn) { announceP.then((a) => a && applyAnnounce(pc, a, onUpdate)); return conn; }

  const ann = await announceP;
  if (ann) {
    applyAnnounce(pc, ann, onUpdate);
    const fresh = (ann.lan || []).filter((a) => !tried.has(a));
    conn = await attempt(fresh, 2500, 'lan');
    if (conn) return conn;
  }
  if (pc.tunnel) {
    conn = await attempt([pc.tunnel], 12000, 'remote');
    if (conn) return conn;
  }
  if (relayUrl) {                                   // meet on the owner's PC
    try {
      const url = await relayUrl();
      if (url) {
        const sockets = [];
        try { return await openOne(url, keys, 15000, 'relay', sockets); } catch (e) { if (e.badCode) badCode = true; }
      }
    } catch (_) {}
  }
  const err = new Error(badCode ? 'badcode' : 'offline');
  err.badCode = badCode;
  err.lastSeen = pc.lastSeen || 0;
  throw err;
}

function applyAnnounce(pc, ann, onUpdate) {
  pc.lan = ann.lan || [];
  pc.tunnel = ann.tunnel || '';
  pc.lastSeen = (ann.ts || 0) * 1000;
  if (ann.name) pc.name = ann.name;
  if (onUpdate) onUpdate(pc);
}
