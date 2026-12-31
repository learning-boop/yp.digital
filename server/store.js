import { createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DB_FILE = process.env.LISTINGS_DB || fileURLToPath(new URL('../data/listings.db', import.meta.url));

let db;
async function open() {
  if (db) return db;
  const { DatabaseSync } = await import('node:sqlite'); // built into Node 22.13 and later
  mkdirSync(dirname(DB_FILE), { recursive: true });
  const d = new DatabaseSync(DB_FILE, { timeout: 5000 });
  d.exec('CREATE TABLE IF NOT EXISTS listings (id TEXT PRIMARY KEY, received_at TEXT NOT NULL, details TEXT NOT NULL)');
  return (db = d);
}

/** Saves a checked listing. The id comes from its details, so pressing Submit twice saves it once and a changed listing is kept as a new one. */
export async function saveListing(listing) {
  const details = JSON.stringify(listing);
  const id = createHash('sha256').update(details).digest('hex').slice(0, 24);
  (await open()).prepare('INSERT INTO listings (id, received_at, details) VALUES (?, ?, ?) ON CONFLICT (id) DO NOTHING').run(id, new Date().toISOString(), details);
}

/** Everything received, newest first */
export async function allListings() {
  return (await open()).prepare('SELECT received_at, details FROM listings ORDER BY received_at DESC').all().map((r) => ({ receivedAt: r.received_at, ...JSON.parse(r.details) }));
}
