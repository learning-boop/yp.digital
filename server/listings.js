import { checkListing } from '../src/lib/listingRules.js';
import { MAX_BYTES, MAX_PHOTOS } from '../src/lib/photoRules.js';
import { answer, readJson } from './http.js';
import { readPhotos } from './photos.js';
import { approvedListings, saveListing } from './store.js';

const LIMIT = 10_000 + MAX_PHOTOS * Math.ceil(MAX_BYTES * 1.340); // photos travel as text, which is a third bigger
const HOUR = 3600e3, PER_HOUR = 20;
const sent = new Map(); // address -> { n, until }

/** Stops one address filling the disk with photos */
function tooMany(req) {
  const who = req.socket.remoteAddress, now = Date.now();
  for (const [k, v] of sent) if (v.until < now) sent.delete(k);
  const past = sent.get(who) || { n: 0, until: now + HOUR };
  sent.set(who, { ...past, n: past.n + 1 });
  return past.n >= PER_HOUR;
}

/** GET gives the approved listings only. POST sends a new one in, to wait for approval. */
export async function listingsApi(req, res) {
  try {
    if (req.method === 'GET') return answer(res, 200, { listings: await approvedListings() });
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return answer(res, 405, { saved: false }); }
    const { data, refuse } = await readJson(req, LIMIT);
    if (refuse) return answer(res, refuse, { saved: false });
    const { listing, errors } = checkListing(data);
    if (Object.keys(errors).length) return answer(res, 422, { saved: false, errors });
    const photos = readPhotos(data.photos);
    if (!photos) return answer(res, 422, { saved: false, error: 'We couldn’t use one of your photos. Remove it and try again.' });
    if (tooMany(req)) return answer(res, 429, { saved: false, error: 'Too many listings were sent from here. Please try again in an hour.' });
    await saveListing(listing, photos);
    return answer(res, 201, { saved: true });
  } catch (err) {
    console.error('Listings:', err);
    return answer(res, 500, { saved: false });
  }
}
