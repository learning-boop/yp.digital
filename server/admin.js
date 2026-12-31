import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { answer, readJson } from './http.js';
import { sendPhoto } from './photos.js';
import { DB_FILE, allListings, decide } from './store.js';

export const PASSWORD_FILE = join(dirname(DB_FILE), 'admin-password.txt');
const HOURS = 12, TRIES = 5, WAIT = 10 * 60e3;
const sessions = new Map(); // token -> when it ends
const wrong = new Map(); // address -> { n, until }

/** ADMIN_PASSWORD on a live server. On your own computer, the first line of the password file, which is made the first time. */
function password() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  try {
    const saved = readFileSync(PASSWORD_FILE, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)[0].trim();
    if (saved) return saved;
  } catch (err) { if (err.code !== 'ENOENT') throw err; }
  const made = randomBytes(9).toString('base64url');
  mkdirSync(dirname(PASSWORD_FILE), { recursive: true });
  writeFileSync(PASSWORD_FILE, `${made}\n`, { mode: 0o600 });
  return made;
}

const hash = (t) => createHash('sha256').update(String(t)).digest();
const tokenOf = (req) => /(?:^|;\s*)yp_admin=([\w-]+)/.exec(req.headers.cookie || '')?.[1];
const signedIn = (req) => (sessions.get(tokenOf(req)) || 0) > Date.now();

function setCookie(req, res, token, seconds) {
  const https = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https';
  res.setHeader('Set-Cookie', `yp_admin=${token}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=${seconds}${https ? '; Secure' : ''}`);
}

async function login(req, res) {
  const { data, refuse } = await readJson(req);
  if (refuse) return answer(res, refuse, {});
  const who = req.socket.remoteAddress, now = Date.now();
  for (const [k, v] of wrong) if (v.until < now) wrong.delete(k);
  for (const [k, end] of sessions) if (end < now) sessions.delete(k);
  const past = wrong.get(who) || { n: 0 };
  if (past.n >= TRIES) return answer(res, 429, { error: 'Too many wrong tries. Wait 10 minutes and try again.' });
  if (!timingSafeEqual(hash(data?.password ?? ''), hash(password()))) {
    wrong.set(who, { n: past.n + 1, until: now + WAIT });
    return answer(res, 401, { error: 'That password is not right.' });
  }
  wrong.delete(who);
  const token = randomBytes(24).toString('base64url');
  sessions.set(token, now + HOURS * 3600e3);
  setCookie(req, res, token, HOURS * 3600);
  return answer(res, 200, { ok: true });
}

/** The approval page's own address, /api/admin/... Everything except signing in needs the password first. */
export async function adminApi(req, res) {
  try {
    const path = `${req.method} ${req.url.split('?')[0]}`;
    if (path === 'POST /login') return await login(req, res);
    if (!signedIn(req)) { password(); return answer(res, 401, { error: 'Please sign in.' }); } // makes the password file, so it is there to read
    if (path === 'GET /listings') return answer(res, 200, { listings: await allListings() });
    if (path.startsWith('GET /photo/')) { req.url = req.url.slice('/photo'.length); return await sendPhoto(req, res, { all: true }); }
    if (path === 'POST /logout') {
      sessions.delete(tokenOf(req));
      setCookie(req, res, '', 0);
      return answer(res, 200, { ok: true });
    }
    if (path === 'POST /decide') {
      const { data, refuse } = await readJson(req);
      if (refuse) return answer(res, refuse, {});
      const error = await decide(data || {});
      return error ? answer(res, 422, { error }) : answer(res, 200, { listings: await allListings() });
    }
    return answer(res, 404, {});
  } catch (err) {
    console.error('Admin:', err);
    return answer(res, 500, { error: 'Something went wrong. Nothing was changed.' });
  }
}
