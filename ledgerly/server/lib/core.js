// Ledgerly API core: storage (Vercel Blob, encrypted), crypto, codes, email.
import crypto from "node:crypto";
import { put, list, del } from "@vercel/blob";
import nodemailer from "nodemailer";

export const VERSION = "2.0.0";

/* ------------------------------------------------------------------ errors */

export class ApiError extends Error {
  constructor(status, code, message, extra) {
    super(message || code);
    this.status = status;
    this.code = code;
    this.extra = extra || {};
  }
}

/* ------------------------------------------------------------------ crypto */

function secret() {
  const s = process.env.APP_SECRET;
  if (!s || s.length < 32) throw new ApiError(500, "SERVER_NOT_CONFIGURED", "APP_SECRET missing");
  return s;
}

const encKey = () => crypto.createHash("sha256").update("enc:" + secret()).digest();
const macKey = () => crypto.createHash("sha256").update("mac:" + secret()).digest();

export function encrypt(obj) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", encKey(), iv);
  const ct = Buffer.concat([c.update(JSON.stringify(obj), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64");
}

export function decrypt(b64) {
  const buf = Buffer.from(b64, "base64");
  const d = crypto.createDecipheriv("aes-256-gcm", encKey(), buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  return JSON.parse(Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString("utf8"));
}

export function userKey(email) {
  return crypto.createHmac("sha256", macKey()).update(email.trim().toLowerCase()).digest("hex").slice(0, 40);
}

export function hashPassword(password, saltHex) {
  const salt = saltHex ? Buffer.from(saltHex, "hex") : crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return { salt: salt.toString("hex"), hash: hash.toString("hex") };
}

export function checkPassword(password, saltHex, hashHex) {
  const { hash } = hashPassword(password, saltHex);
  const a = Buffer.from(hash, "hex"), b = Buffer.from(hashHex, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const b64url = (buf) => Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export function makeToken(key, tv, deviceId) {
  const body = b64url(JSON.stringify({ k: key, v: tv, d: String(deviceId || "").slice(0, 64), t: Date.now() }));
  const sig = b64url(crypto.createHmac("sha256", macKey()).update(body).digest());
  return body + "." + sig;
}

export function readToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expect = b64url(crypto.createHmac("sha256", macKey()).update(body).digest());
  const a = Buffer.from(sig), b = Buffer.from(expect);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(body.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"));
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ storage */
// Every write goes to a brand-new random URL, and reads list the folder first, so a read
// never hits a stale CDN copy. Older copies are deleted after each write.

// Two interchangeable backends:
//  • Vercel Blob (BLOB_READ_WRITE_TOKEN) — preferred when a Blob store is connected.
//  • A private GitHub repo (GITHUB_DATA_TOKEN + GITHUB_DATA_REPO "owner/name") — free fallback.
// Docs are always encrypted with APP_SECRET before they leave the function.

const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const useGithub = () => Boolean(process.env.GITHUB_DATA_TOKEN && process.env.GITHUB_DATA_REPO);
export const storageReady = () => useBlob() || useGithub();
export const storageKind = () => (useBlob() ? "blob" : useGithub() ? "github" : "none");

function needStorage() {
  if (!storageReady()) throw new ApiError(503, "STORAGE_NOT_READY", "Cloud storage is not available yet");
}

/* ---- Vercel Blob ---- */

async function latest(prefix) {
  const out = [];
  let cursor;
  do {
    const r = await list({ prefix, limit: 1000, cursor });
    out.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  out.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt) || (a.pathname < b.pathname ? 1 : -1));
  return out;
}

const blobStore = {
  async read(key, kind) {
    const blobs = await latest(`u/${key}/${kind}-`);
    if (!blobs.length) return null;
    const r = await fetch(blobs[0].url + "?n=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new ApiError(503, "STORAGE_ERROR", "Could not read storage");
    return await r.text();
  },
  async write(key, kind, data) {
    const before = await latest(`u/${key}/${kind}-`);
    await put(`u/${key}/${kind}-${Date.now()}.bin`, data, {
      access: "public", addRandomSuffix: true, contentType: "application/octet-stream", cacheControlMaxAge: 60,
    });
    if (before.length) {
      try { await del(before.map((b) => b.url)); } catch { /* old copies are harmless */ }
    }
  },
  async removeUser(key) {
    const blobs = await latest(`u/${key}/`);
    if (blobs.length) await del(blobs.map((b) => b.url));
  },
};

/* ---- GitHub repo (Contents API) ---- */

async function gh(method, path, body, raw = false) {
  const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_DATA_REPO}/contents/${path}`, {
    method,
    headers: {
      authorization: `Bearer ${process.env.GITHUB_DATA_TOKEN}`,
      accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      "user-agent": "ledgerly-api",
      ...(body ? { "content-type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (r.status === 404) return null;
  if (r.status === 401 || r.status === 403) throw new ApiError(503, "STORAGE_ERROR", "GitHub storage token was refused");
  if (!r.ok && r.status !== 409 && r.status !== 422) throw new ApiError(503, "STORAGE_ERROR", `GitHub storage error ${r.status}`);
  return r;
}

async function ghSha(path) {
  const r = await gh("GET", path);
  if (!r || !r.ok) return null;
  const j = await r.json();
  return Array.isArray(j) ? null : j.sha;
}

const githubStore = {
  async read(key, kind) {
    const r = await gh("GET", `u/${key}/${kind}.bin`, null, true);
    if (!r || !r.ok) return null;
    return await r.text();
  },
  async write(key, kind, data) {
    const path = `u/${key}/${kind}.bin`;
    for (let attempt = 0; attempt < 3; attempt++) {
      const sha = await ghSha(path);
      const r = await gh("PUT", path, {
        message: `${kind} ${key.slice(0, 8)}`,
        content: Buffer.from(data, "utf8").toString("base64"),
        ...(sha ? { sha } : {}),
      });
      if (r && r.ok) return;
      // 409/422: someone wrote in between — fetch the new sha and try again
    }
    throw new ApiError(503, "STORAGE_ERROR", "Could not save to storage");
  },
  async removeUser(key) {
    const r = await gh("GET", `u/${key}`);
    if (!r || !r.ok) return;
    const files = await r.json();
    for (const f of Array.isArray(files) ? files : []) {
      await gh("DELETE", f.path, { message: `delete ${key.slice(0, 8)}`, sha: f.sha });
    }
  },
};

const store = () => { needStorage(); return useBlob() ? blobStore : githubStore; };

export async function readDoc(key, kind) {
  const text = await store().read(key, kind);
  return text == null ? null : decrypt(text);
}

export async function writeDoc(key, kind, obj) {
  await store().write(key, kind, encrypt(obj));
}

export async function deleteUser(key) {
  await store().removeUser(key);
}

/* ------------------------------------------------------------------ codes */

export const CODE_TTL = 10 * 60 * 1000;
const RESEND_GAP = 30 * 1000;

const codeHash = (key, purpose, code) => crypto.createHmac("sha256", macKey()).update(`${key}:${purpose}:${code}`).digest("hex");

/** Creates a fresh 6-digit code on the profile (caller saves the profile). */
export function issueCode(profile, key, purpose) {
  profile.codes = profile.codes || {};
  const prev = profile.codes[purpose];
  if (prev && Date.now() - prev.sent < RESEND_GAP) {
    throw new ApiError(429, "TOO_SOON", "Please wait a few seconds before asking for a new code", {
      retryIn: Math.ceil((RESEND_GAP - (Date.now() - prev.sent)) / 1000),
    });
  }
  const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
  profile.codes[purpose] = { h: codeHash(key, purpose, code), exp: Date.now() + CODE_TTL, tries: 0, sent: Date.now() };
  return code;
}

/** Checks a code. Mutates the profile (attempt counter / consumption); caller saves it. */
export function useCode(profile, key, purpose, code) {
  const c = profile.codes && profile.codes[purpose];
  if (!c) return "NO_CODE";
  if (Date.now() > c.exp) { delete profile.codes[purpose]; return "CODE_EXPIRED"; }
  if (c.tries >= 5) { delete profile.codes[purpose]; return "TOO_MANY_TRIES"; }
  const clean = String(code || "").replace(/\D/g, "");
  if (clean.length !== 6 || codeHash(key, purpose, clean) !== c.h) { c.tries++; return "WRONG_CODE"; }
  delete profile.codes[purpose];
  return "OK";
}

/* ------------------------------------------------------------------ email */

export const mailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

let transport;
function mailer() {
  if (!transport) {
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

const SUBJECTS = {
  verify: { en: "Confirm your Ledgerly account", bn: "আপনার Ledgerly অ্যাকাউন্ট নিশ্চিত করুন" },
  login: { en: "Ledgerly sign-in code", bn: "Ledgerly লগইন কোড" },
  reset: { en: "Reset your Ledgerly password", bn: "Ledgerly পাসওয়ার্ড রিসেট" },
  lock: { en: "Ledgerly app lock reset code", bn: "Ledgerly অ্যাপ লক রিসেট কোড" },
  backup: { en: "Confirm your backup email for Ledgerly", bn: "Ledgerly ব্যাকআপ ইমেইল নিশ্চিত করুন" },
};

const LINES = {
  verify: { en: "Use this code to confirm your email address.", bn: "আপনার ইমেইল নিশ্চিত করতে এই কোডটি দিন।" },
  login: { en: "Someone (hopefully you) is signing in to your Ledgerly account on a new device. Enter this code to allow it.", bn: "নতুন একটি ডিভাইস থেকে আপনার Ledgerly অ্যাকাউন্টে লগইন করার চেষ্টা হচ্ছে। আপনি হলে এই কোডটি দিন।" },
  reset: { en: "Use this code to set a new password.", bn: "নতুন পাসওয়ার্ড সেট করতে এই কোডটি দিন।" },
  lock: { en: "Use this code to remove the app lock on your phone.", bn: "ফোনে অ্যাপ লক সরাতে এই কোডটি দিন।" },
  backup: { en: "Use this code to add this address as the backup email of a Ledgerly account.", bn: "এই ঠিকানাটিকে Ledgerly অ্যাকাউন্টের ব্যাকআপ ইমেইল হিসেবে যোগ করতে এই কোডটি দিন।" },
};

export async function sendCode(to, purpose, code, lang) {
  if (!mailConfigured()) throw new ApiError(503, "MAIL_NOT_CONFIGURED", "Email service is not set up yet");
  const L = lang === "bn" ? "bn" : "en";
  const other = L === "bn" ? "en" : "bn";
  const html = `<!doctype html><html><body style="margin:0;background:#f4f6f8;font-family:Arial,Helvetica,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
  <table width="440" cellpadding="0" cellspacing="0" style="max-width:440px;background:#ffffff;border:1px solid #e6e8ec;border-radius:16px;padding:32px">
  <tr><td style="font-size:20px;font-weight:bold;color:#0f6e56;padding-bottom:20px">Ledgerly</td></tr>
  <tr><td style="font-size:15px;line-height:22px;color:#14171c">${LINES[purpose][L]}<br><span style="color:#5f6672">${LINES[purpose][other]}</span></td></tr>
  <tr><td style="padding:24px 0"><div style="font-size:34px;letter-spacing:10px;font-weight:bold;color:#14171c;background:#f4f6f8;border-radius:12px;padding:16px;text-align:center">${code}</div></td></tr>
  <tr><td style="font-size:13px;line-height:20px;color:#5f6672">${L === "bn" ? "কোডটি ১০ মিনিট কাজ করবে। আপনি না চাইলে এই ইমেইলটি উপেক্ষা করুন।" : "The code works for 10 minutes. If you didn't ask for it, you can ignore this email."}</td></tr>
  </table></td></tr></table></body></html>`;
  try {
    await mailer().sendMail({
      from: process.env.MAIL_FROM || `Ledgerly <${process.env.SMTP_USER}>`,
      to,
      subject: `${SUBJECTS[purpose][L]} — ${code}`,
      text: `${LINES[purpose][L]}\n\n${code}\n\n${LINES[purpose][other]}`,
      html,
    });
  } catch (e) {
    console.error("mail error", e && e.message);
    throw new ApiError(502, "MAIL_FAILED", "Could not send the email");
  }
}

export function mask(email) {
  if (!email) return "";
  const [u, d] = email.split("@");
  if (!d) return email;
  const shown = u.length <= 2 ? u[0] : u[0] + "•".repeat(Math.min(5, u.length - 2)) + u[u.length - 1];
  return `${shown}@${d}`;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
