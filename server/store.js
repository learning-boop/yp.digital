import { createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUSINESSES, slug } from '../src/lib/data.js';

export const DB_FILE = process.env.LISTINGS_DB || fileURLToPath(new URL('../data/listings.db', import.meta.url));

let db;
async function open() {
  if (db) return db;
  const { DatabaseSync } = await import('node:sqlite'); // built into Node 22.13 and later
  mkdirSync(dirname(DB_FILE), { recursive: true });
  const d = new DatabaseSync(DB_FILE, { timeout: 5000 });
  d.exec('CREATE TABLE IF NOT EXISTS listings (id TEXT PRIMARY KEY, received_at TEXT NOT NULL, details TEXT NOT NULL)');
  // status: new, approved or rejected. checks: phone, address, registration. slug: its page address, fixed once given
  const has = d.prepare('PRAGMA table_info(listings)').all().map((c) => c.name);
  if (!has.includes('status')) d.exec("ALTER TABLE listings ADD COLUMN status TEXT NOT NULL DEFAULT 'new'");
  if (!has.includes('checks')) d.exec("ALTER TABLE listings ADD COLUMN checks TEXT NOT NULL DEFAULT '[0,0,0]'");
  if (!has.includes('popular')) d.exec('ALTER TABLE listings ADD COLUMN popular INTEGER NOT NULL DEFAULT 0');
  if (!has.includes('slug')) d.exec('ALTER TABLE listings ADD COLUMN slug TEXT');
  // Owners' photos sit in the same file, so one backup holds everything. shown: 0 when you hide one
  d.exec('CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, listing TEXT NOT NULL, place INTEGER NOT NULL, shown INTEGER NOT NULL DEFAULT 1, jpeg BLOB NOT NULL)');
  d.exec('CREATE INDEX IF NOT EXISTS photos_listing ON photos (listing, place)');
  return (db = d);
}

/** Saves a checked listing. The id comes from its details, so pressing Submit twice saves it once and a changed listing is kept as a new one. */
export async function saveListing(listing, photos = []) {
  const details = JSON.stringify(listing);
  const name = (...parts) => { const h = createHash('sha256'); for (const p of parts) h.update(p); return h.digest('hex').slice(0, 24); };
  const id = name(details, ...photos);
  const d = await open();
  d.exec('BEGIN IMMEDIATE'); // the listing and its photos are saved together or not at all
  try {
    d.prepare('INSERT INTO listings (id, received_at, details) VALUES (?, ?, ?) ON CONFLICT (id) DO NOTHING').run(id, new Date().toISOString(), details);
    const add = d.prepare('INSERT INTO photos (id, listing, place, jpeg) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO NOTHING');
    photos.forEach((jpeg, place) => add.run(name(id, jpeg), id, place, jpeg));
    d.exec('COMMIT');
  } catch (err) { d.exec('ROLLBACK'); throw err; }
}

/** One photo's file. Without `all`, only if the website may show it. */
export async function photoFile(id, all) {
  const r = (await open()).prepare(`SELECT jpeg FROM photos p JOIN listings l ON l.id = p.listing WHERE p.id = ?${all ? '' : " AND p.shown = 1 AND l.status = 'approved'"}`).get(id);
  return r ? Buffer.from(r.jpeg) : null;
}

/** Adds each listing's photos, in the owner's order, as [{ id, shown }] */
function withPhotos(d, list) {
  const of = new Map();
  for (const p of d.prepare('SELECT id, listing, shown FROM photos ORDER BY listing, place').all()) of.set(p.listing, [...(of.get(p.listing) || []), { id: p.id, shown: !!p.shown }]);
  return list.map((b) => ({ ...b, photos: of.get(b.id) || [] }));
}

const row = (r) => ({ ...JSON.parse(r.details), id: r.id, receivedAt: r.received_at, status: r.status, checks: JSON.parse(r.checks), popular: !!r.popular, slug: r.slug });

/** Everything received, newest first. Private: only for the approval page and `npm run listings`. */
export async function allListings() {
  const d = await open();
  return withPhotos(d, d.prepare('SELECT * FROM listings ORDER BY received_at DESC').all().map(row));
}

/** What the website may show, in the shape src/lib/data.js uses */
export async function approvedListings() {
  const d = await open();
  return withPhotos(d, d.prepare("SELECT * FROM listings WHERE status = 'approved' ORDER BY received_at DESC").all().map(row))
    .map(({ slug: id, name, trade, city, state, area, open: from, close, closedDay, checks, about, services, phone, photos, popular }) => (
      { id, name, trade, city, state, area, open: from, close, closedDay, checks, about, services, phone: `${phone.slice(0, 5)} ${phone.slice(5)}`, featured: false, popular, photos: photos.filter((p) => p.shown).map((p) => `/api/photos/${p.id}.jpg`) }));
}

/** "Sri Sai Tailors" in Guntur -> sri-sai-tailors-guntur, or -2, -3 if that address is taken */
function newSlug(d, { name, city }) {
  const base = slug(`${name} ${city}`);
  const taken = (s) => BUSINESSES.some((b) => b.id === s) || d.prepare('SELECT 1 FROM listings WHERE slug = ?').get(s);
  let s = base;
  for (let n = 2; taken(s); n++) s = `${base}-${n}`;
  return s;
}

const STATUS = { approve: 'approved', reject: 'rejected', wait: 'new' };

/** Approves, rejects or sends back to waiting. `photos` lists the ids of the photos to show. Returns what is wrong, or nothing when it is done. */
export async function decide({ id, action, checks, photos, popular }) {
  if (typeof id !== 'string' || !Object.hasOwn(STATUS, action)) return 'That did not work. Reload the page and try again.';
  const d = await open();
  const r = d.prepare('SELECT * FROM listings WHERE id = ?').get(id);
  if (!r) return 'That listing is no longer here.';
  if (action !== 'approve') { d.prepare('UPDATE listings SET status = ? WHERE id = ?').run(STATUS[action], id); return ''; }
  const ticks = [0, 1, 2].map((i) => (Array.isArray(checks) && checks[i] === true ? 1 : 0));
  if (!ticks[0]) return 'Call the number first, then tick Phone.';
  if (Array.isArray(photos)) for (const p of d.prepare('SELECT id FROM photos WHERE listing = ?').all(id)) d.prepare('UPDATE photos SET shown = ? WHERE id = ?').run(photos.includes(p.id) ? 1 : 0, p.id);
  d.prepare('UPDATE listings SET status = ?, checks = ?, popular = ?, slug = ? WHERE id = ?').run('approved', JSON.stringify(ticks), popular === true ? 1 : 0, r.slug || newSlug(d, JSON.parse(r.details)), id);
  return '';
}
