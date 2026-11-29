// Ledgerly API — one function, routed by /api/<action>.
import {
  ApiError, VERSION, EMAIL_RE, userKey, hashPassword, checkPassword, makeToken, readToken,
  readDoc, writeDoc, deleteUser, issueCode, useCode, sendCode, mailConfigured, mask, storageReady, storageKind,
} from "../lib/core.js";

/* ------------------------------------------------------------------ helpers */

const MAX_ENTRIES = 50000;
const LOCK_AFTER = 10;              // wrong passwords before a pause
const LOCK_FOR = 15 * 60 * 1000;

function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  try { return JSON.parse(req.body || "{}"); } catch { return {}; }
}

function cleanEmail(e) {
  const s = String(e || "").trim().toLowerCase();
  if (!EMAIL_RE.test(s) || s.length > 200) throw new ApiError(400, "BAD_EMAIL", "Enter a valid email address");
  return s;
}

function checkNewPassword(p) {
  const s = String(p || "");
  if (s.length < 8) throw new ApiError(400, "WEAK_PASSWORD", "Password must be at least 8 characters");
  if (s.length > 200) throw new ApiError(400, "WEAK_PASSWORD", "Password is too long");
  return s;
}

function publicProfile(p) {
  return {
    email: p.email,
    verified: !!p.verified,
    twofa: !!p.twofa,
    backupEmail: p.backupEmail || null,
    created: p.created,
    lastSync: p.lastSync || null,
    mail: mailConfigured(),
  };
}

function codeError(result) {
  const msg = {
    NO_CODE: "Ask for a new code",
    CODE_EXPIRED: "The code has expired, ask for a new one",
    TOO_MANY_TRIES: "Too many wrong tries, ask for a new code",
    WRONG_CODE: "The code is not correct",
  }[result];
  return new ApiError(400, result, msg);
}

async function loadByEmail(email) {
  const key = userKey(email);
  const p = await readDoc(key, "profile");
  return { key, p };
}

async function auth(req) {
  const h = req.headers.authorization || "";
  const t = readToken(h.startsWith("Bearer ") ? h.slice(7) : "");
  if (!t) throw new ApiError(401, "SIGNED_OUT", "Please sign in again");
  const p = await readDoc(t.k, "profile");
  if (!p || p.tv !== t.v) throw new ApiError(401, "SIGNED_OUT", "Please sign in again");
  return { key: t.k, p, device: t.d };
}

function session(key, p, deviceId) {
  return { status: "ok", token: makeToken(key, p.tv, deviceId), profile: publicProfile(p) };
}

function trust(p, deviceId) {
  if (!deviceId) return;
  p.trusted = (p.trusted || []).filter((d) => d !== deviceId);
  p.trusted.push(deviceId);
  if (p.trusted.length > 20) p.trusted = p.trusted.slice(-20);
}

function recipients(p) {
  const list = [p.email];
  if (p.backupEmail) list.push(p.backupEmail);
  return list;
}

/** Sends one code to the main email (and the backup email, if any). */
async function sendTo(p, key, purpose, lang, alsoBackup) {
  const code = issueCode(p, key, purpose);
  await writeDoc(key, "profile", p);
  const to = alsoBackup ? recipients(p) : [p.email];
  for (const addr of to) await sendCode(addr, purpose, code, lang);
  return to.map(mask);
}

/* ------------------------------------------------------------------ actions */

const actions = {
  async health() {
    return { ok: true, version: VERSION, mail: mailConfigured(), storage: storageReady(), store: storageKind() };
  },

  async register(req, b) {
    const email = cleanEmail(b.email);
    const password = checkNewPassword(b.password);
    const { key, p: existing } = await loadByEmail(email);
    if (existing && existing.verified) throw new ApiError(409, "ACCOUNT_EXISTS", "An account with this email already exists");
    const { salt, hash } = hashPassword(password);
    const p = {
      email, salt, hash,
      verified: !mailConfigured(),       // without an email service there is nothing to confirm with
      created: existing?.created || Date.now(),
      tv: (existing?.tv || 0) + 1,
      twofa: false, backupEmail: null, trusted: [], codes: {}, fails: 0, lockedUntil: 0,
    };
    if (!mailConfigured()) {
      trust(p, b.deviceId);
      await writeDoc(key, "profile", p);
      return session(key, p, b.deviceId);
    }
    const sentTo = await sendTo(p, key, "verify", b.lang, false);
    return { status: "verify", sentTo };
  },

  async verify(req, b) {
    const email = cleanEmail(b.email);
    const { key, p } = await loadByEmail(email);
    if (!p) throw new ApiError(404, "NO_ACCOUNT", "No account with this email");
    const r = useCode(p, key, "verify", b.code);
    if (r !== "OK") { await writeDoc(key, "profile", p); throw codeError(r); }
    p.verified = true;
    trust(p, b.deviceId);
    await writeDoc(key, "profile", p);
    return session(key, p, b.deviceId);
  },

  async resend(req, b) {
    const email = cleanEmail(b.email);
    const purpose = ["verify", "login", "reset"].includes(b.purpose) ? b.purpose : "verify";
    const { key, p } = await loadByEmail(email);
    if (!p) throw new ApiError(404, "NO_ACCOUNT", "No account with this email");
    if (purpose === "verify" && p.verified) return { status: "ok", sentTo: [] };
    if (purpose === "login" && !(p.codes && p.codes.login)) throw new ApiError(400, "NO_CODE", "Sign in again to get a code");
    const sentTo = await sendTo(p, key, purpose, b.lang, purpose !== "verify");
    return { status: "sent", sentTo };
  },

  async login(req, b) {
    const email = cleanEmail(b.email);
    const { key, p } = await loadByEmail(email);
    if (!p) throw new ApiError(404, "NO_ACCOUNT", "No account with this email. Create one first.");
    if (p.lockedUntil && Date.now() < p.lockedUntil) {
      throw new ApiError(429, "LOCKED", "Too many wrong passwords. Try again later.", { retryIn: Math.ceil((p.lockedUntil - Date.now()) / 1000) });
    }
    if (!checkPassword(String(b.password || ""), p.salt, p.hash)) {
      p.fails = (p.fails || 0) + 1;
      if (p.fails >= LOCK_AFTER) { p.fails = 0; p.lockedUntil = Date.now() + LOCK_FOR; }
      await writeDoc(key, "profile", p);
      throw new ApiError(401, "WRONG_PASSWORD", "Wrong password");
    }
    p.fails = 0;
    if (!p.verified) {
      if (!mailConfigured()) { p.verified = true; }
      else {
        const sentTo = await sendTo(p, key, "verify", b.lang, false);
        return { status: "verify", sentTo };
      }
    }
    if (p.twofa && !(p.trusted || []).includes(b.deviceId)) {
      if (!mailConfigured()) throw new ApiError(503, "MAIL_NOT_CONFIGURED", "Email service is not available for the 2-step code");
      const sentTo = await sendTo(p, key, "login", b.lang, true);
      return { status: "2fa", sentTo };
    }
    trust(p, b.deviceId);
    await writeDoc(key, "profile", p);
    return session(key, p, b.deviceId);
  },

  async login2fa(req, b) {
    const email = cleanEmail(b.email);
    const { key, p } = await loadByEmail(email);
    if (!p) throw new ApiError(404, "NO_ACCOUNT", "No account with this email");
    const r = useCode(p, key, "login", b.code);
    if (r !== "OK") { await writeDoc(key, "profile", p); throw codeError(r); }
    trust(p, b.deviceId);
    await writeDoc(key, "profile", p);
    return session(key, p, b.deviceId);
  },

  async forgot(req, b) {
    const email = cleanEmail(b.email);
    const { key, p } = await loadByEmail(email);
    if (!p) throw new ApiError(404, "NO_ACCOUNT", "No account with this email");
    const sentTo = await sendTo(p, key, "reset", b.lang, true);
    return { status: "sent", sentTo };
  },

  async reset(req, b) {
    const email = cleanEmail(b.email);
    const password = checkNewPassword(b.password);
    const { key, p } = await loadByEmail(email);
    if (!p) throw new ApiError(404, "NO_ACCOUNT", "No account with this email");
    const r = useCode(p, key, "reset", b.code);
    if (r !== "OK") { await writeDoc(key, "profile", p); throw codeError(r); }
    Object.assign(p, hashPassword(password));
    p.verified = true;            // they proved they own the inbox
    p.tv = (p.tv || 0) + 1;       // signs out every other device
    p.trusted = [];
    p.fails = 0; p.lockedUntil = 0;
    trust(p, b.deviceId);
    await writeDoc(key, "profile", p);
    return session(key, p, b.deviceId);
  },

  async me(req) {
    const { p } = await auth(req);
    return { status: "ok", profile: publicProfile(p) };
  },

  async settings(req, b) {
    const { key, p } = await auth(req);
    if (typeof b.twofa === "boolean") {
      if (b.twofa && !mailConfigured()) throw new ApiError(503, "MAIL_NOT_CONFIGURED", "2-step verification needs the email service");
      p.twofa = b.twofa;
    }
    await writeDoc(key, "profile", p);
    return { status: "ok", profile: publicProfile(p) };
  },

  async backupEmail(req, b) {
    const { key, p } = await auth(req);
    const email = cleanEmail(b.email);
    if (email === p.email) throw new ApiError(400, "SAME_EMAIL", "Use a different email than your main one");
    const code = issueCode(p, key, "backup");
    p.pendingBackup = email;
    await writeDoc(key, "profile", p);
    await sendCode(email, "backup", code, b.lang);
    return { status: "sent", sentTo: [mask(email)] };
  },

  async backupVerify(req, b) {
    const { key, p } = await auth(req);
    const r = useCode(p, key, "backup", b.code);
    if (r !== "OK") { await writeDoc(key, "profile", p); throw codeError(r); }
    p.backupEmail = p.pendingBackup || null;
    delete p.pendingBackup;
    await writeDoc(key, "profile", p);
    return { status: "ok", profile: publicProfile(p) };
  },

  async backupRemove(req) {
    const { key, p } = await auth(req);
    p.backupEmail = null;
    await writeDoc(key, "profile", p);
    return { status: "ok", profile: publicProfile(p) };
  },

  async changePassword(req, b) {
    const { key, p, device } = await auth(req);
    if (!checkPassword(String(b.old || ""), p.salt, p.hash)) throw new ApiError(401, "WRONG_PASSWORD", "Current password is wrong");
    Object.assign(p, hashPassword(checkNewPassword(b.password)));
    p.tv = (p.tv || 0) + 1;
    p.trusted = [];
    trust(p, device);
    await writeDoc(key, "profile", p);
    return session(key, p, device);
  },

  async logoutAll(req) {
    const { key, p, device } = await auth(req);
    p.tv = (p.tv || 0) + 1;
    p.trusted = [];
    trust(p, device);
    await writeDoc(key, "profile", p);
    return session(key, p, device);
  },

  async lockCode(req, b) {
    const { key, p } = await auth(req);
    const sentTo = await sendTo(p, key, "lock", b.lang, true);
    return { status: "sent", sentTo };
  },

  async lockVerify(req, b) {
    const { key, p } = await auth(req);
    const r = useCode(p, key, "lock", b.code);
    await writeDoc(key, "profile", p);
    if (r !== "OK") throw codeError(r);
    return { status: "ok" };
  },

  /** Two-way merge of expenses and quick notes. Each item carries `updated` (ms) and may be a `deleted` tombstone; newest wins. */
  async sync(req, b) {
    const { key, p } = await auth(req);
    const incoming = Array.isArray(b.entries) ? b.entries : [];
    const incomingNotes = Array.isArray(b.notes) ? b.notes : [];
    if (incoming.length + incomingNotes.length > MAX_ENTRIES) throw new ApiError(413, "TOO_MANY", "Too many entries");
    const data = (await readDoc(key, "data")) || { entries: [], notes: [] };
    data.notes = data.notes || [];

    let changed = false;
    function merge(list, items, clean) {
      const map = new Map(list.map((e) => [String(e.id), e]));
      for (const raw of items) {
        if (!raw || raw.id === undefined || raw.id === null) continue;
        const e = clean(raw);
        const cur = map.get(e.id);
        if (!cur || e.updated > (cur.updated || 0)) { map.set(e.id, e); changed = true; }
      }
      return [...map.values()];
    }
    const entries = merge(data.entries, incoming, (raw) => ({
      id: String(raw.id),
      item: String(raw.item || "").slice(0, 300),
      amount: Number(raw.amount) || 0,
      category: String(raw.category || "other").slice(0, 40),
      time: Number(raw.time) || 0,
      note: String(raw.note || "").slice(0, 1000),
      currency: String(raw.currency || "").slice(0, 3).toUpperCase(),
      rateDate: String(raw.rateDate || "").slice(0, 10),
      wallet: String(raw.wallet || "").slice(0, 40),
      updated: Number(raw.updated) || 0,
      deleted: !!raw.deleted,
    }));
    const notes = merge(data.notes, incomingNotes, (raw) => ({
      id: String(raw.id),
      text: String(raw.text || "").slice(0, 5000),
      time: Number(raw.time) || 0,
      pinned: !!raw.pinned,
      updated: Number(raw.updated) || 0,
      deleted: !!raw.deleted,
    }));
    // exchange-rate tables (one per day): the first one saved for a day is kept forever (expenses lock onto it)
    const rateMap = new Map((data.rates || []).map((t) => [t.id, t]));
    for (const t of Array.isArray(b.rates) ? b.rates.slice(0, 400) : []) {
      const id = String((t && (t.id || t.date)) || "").slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(id) || rateMap.has(id) || !t.rates || typeof t.rates !== "object") continue;
      const rates = {};
      for (const [k, v] of Object.entries(t.rates).slice(0, 400)) if (/^[A-Z]{3}$/.test(k) && Number(v) > 0) rates[k] = Number(v);
      rateMap.set(id, { id, date: id, fetchedAt: Number(t.fetchedAt) || 0, updatedAt: Number(t.updatedAt) || 0, source: String(t.source || "").slice(0, 80), rates });
      changed = true;
    }
    const rates = [...rateMap.values()];
    // money planner (wallets, income, budgets, goals, bills, debts): one blob, newest copy wins
    let money = data.money || null;
    const m = b.money;
    if (m && typeof m.data === "string" && m.data.length <= 400000 && Number(m.updated) > ((money && money.updated) || 0)) {
      money = { updated: Number(m.updated), data: m.data };
      changed = true;
    }
    if (changed) await writeDoc(key, "data", { entries, notes, rates, money, updated: Date.now() });
    if (!p.lastSyncSaved || Date.now() - p.lastSyncSaved > 10 * 60 * 1000) {
      p.lastSync = Date.now();
      p.lastSyncSaved = Date.now();
      await writeDoc(key, "profile", p);
    }
    return { status: "ok", entries, notes, rates, money, serverTime: Date.now() };
  },

  async deleteAccount(req, b) {
    const { key, p } = await auth(req);
    if (!checkPassword(String(b.password || ""), p.salt, p.hash)) throw new ApiError(401, "WRONG_PASSWORD", "Wrong password");
    await deleteUser(key);
    return { status: "deleted" };
  },
};

/* ------------------------------------------------------------------ handler */

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const name = String(req.query.action || "");
  const fn = Object.prototype.hasOwnProperty.call(actions, name) ? actions[name] : null;
  try {
    if (!fn) throw new ApiError(404, "NOT_FOUND", "Unknown action");
    if (name !== "health" && req.method !== "POST") throw new ApiError(405, "POST_ONLY", "Use POST");
    const out = await fn(req, body(req));
    res.status(200).send(JSON.stringify(out));
  } catch (e) {
    if (e instanceof ApiError) {
      res.status(e.status).send(JSON.stringify({ error: e.code, message: e.message, ...e.extra }));
    } else {
      console.error(e);
      res.status(500).send(JSON.stringify({ error: "SERVER_ERROR", message: "Something went wrong" }));
    }
  }
}
