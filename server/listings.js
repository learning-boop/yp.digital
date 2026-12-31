import { checkListing } from '../src/lib/listingRules.js';
import { saveListing } from './store.js';

const LIMIT = 10_000; // bytes; a full listing is under 3,000

async function readBody(req) {
  let size = 0;
  const parts = [];
  for await (const part of req) {
    size += part.length;
    if (size <= LIMIT) parts.push(part); // read the rest but don't keep it, so the sender still gets an answer
  }
  return size > LIMIT ? null : Buffer.concat(parts).toString('utf8');
}

/** POST /api/listings. There is no way to read listings here: they hold phone numbers nobody has checked yet. */
export async function listingsApi(req, res) {
  const answer = (status, body) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(body)); };
  try {
    if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return answer(405, { saved: false }); }
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return answer(415, { saved: false }); // also stops other sites' forms posting here
    const body = await readBody(req);
    if (body === null) return answer(413, { saved: false });
    let raw;
    try { raw = JSON.parse(body); } catch { return answer(400, { saved: false }); }
    const { listing, errors } = checkListing(raw);
    if (Object.keys(errors).length) return answer(422, { saved: false, errors });
    await saveListing(listing);
    return answer(201, { saved: true });
  } catch (err) {
    console.error('Could not save a listing:', err);
    return answer(500, { saved: false });
  }
}
