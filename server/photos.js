import { LONG_SIDE, MAX_BYTES, MAX_PHOTOS } from '../src/lib/photoRules.js';
import { photoFile } from './store.js';

/** A JPEG without its hidden details (place, camera, notes), or null if it isn't a JPEG of a size we allow */
export function cleanJpeg(b) {
  if (b.length > MAX_BYTES || b.length < 100 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  const keep = [b.subarray(0, 2)];
  let sized = false;
  for (let i = 2; i + 4 <= b.length;) {
    if (b[i] !== 0xff) return null;
    const kind = b[i + 1];
    if (kind === 0xff) { i += 1; continue; } // padding
    const end = i + 2 + b.readUInt16BE(i + 2);
    if (end > b.length || end < i + 4) return null;
    if (kind === 0xda) return sized ? Buffer.concat([...keep, b.subarray(i)]) : null; // the picture itself runs from here
    if (kind >= 0xc0 && kind <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(kind)) {
      if (end < i + 9) return null;
      const h = b.readUInt16BE(i + 5), w = b.readUInt16BE(i + 7);
      if (!h || !w || Math.max(h, w) > LONG_SIDE) return null;
      sized = true;
    }
    const hidden = (kind >= 0xe1 && kind <= 0xef && kind !== 0xee) || kind === 0xfe; // 0xee holds colour settings
    if (!hidden) keep.push(b.subarray(i, end));
    i = end;
  }
  return null;
}

/** The photos sent with a listing, cleaned. Null if any of them can't be used. */
export function readPhotos(sent) {
  if (sent === undefined) return [];
  if (!Array.isArray(sent) || sent.length > MAX_PHOTOS) return null;
  const photos = sent.map((p) => {
    const text = typeof p === 'string' && /^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/.exec(p)?.[1];
    return text ? cleanJpeg(Buffer.from(text, 'base64')) : null;
  });
  return photos.includes(null) ? null : photos;
}

/** Sends one photo. Visitors get it only while its listing is approved and you have left it showing. */
export async function sendPhoto(req, res, { all = false } = {}) {
  const id = /^\/([0-9a-f]{24})\.jpg$/.exec(req.url.split('?')[0])?.[1];
  const jpeg = id && req.method === 'GET' ? await photoFile(id, all) : null;
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!jpeg) { res.statusCode = 404; res.setHeader('Cache-Control', 'no-store'); return res.end(); }
  res.setHeader('Content-Type', 'image/jpeg');
  res.setHeader('Content-Length', jpeg.length);
  res.setHeader('Cache-Control', all ? 'private, no-store' : 'public, max-age=300'); // short, so a photo you hide is gone soon
  return res.end(jpeg);
}

export async function photosApi(req, res) {
  try { return await sendPhoto(req, res); } catch (err) { console.error('Photos:', err); res.statusCode = 500; return res.end(); }
}
