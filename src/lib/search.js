import { ALIAS, BUSINESSES, CATS, CITIES, ST, STATES, WORDS } from './data.js';
import { fromTelugu, tidy } from './telugu.js';

const PLACES = {};
for (const n of [...Object.keys(STATES), ...CITIES]) PLACES[n.toLowerCase()] = n;
Object.assign(PLACES, ALIAS);
const KEYS = Object.keys(PLACES).filter((k) => k.length > 2).sort((a, b) => b.length - a.length);
const STOP = new Set(['repair']);
// Words that say nothing about the trade
const FILLER = new Set('in near me for the a an my of and not at best top good need want nearby find show get give which who where what is are there any please looking service services provider providers offer offers shop shops store stores place places business businesses'.split(' '));
const words = (t) => tidy(t).toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
// How PIN codes begin in the main cities, checked against India Post's list
const PINS = { 520: 'Vijayawada', 530: 'Visakhapatnam', 5220: 'Guntur', 5175: 'Tirupati', 500: 'Hyderabad', 560: 'Bengaluru', 600: 'Chennai', 400: 'Mumbai', 110: 'Delhi', 700: 'Kolkata', 411: 'Pune', 380: 'Ahmedabad', 302: 'Jaipur', 226: 'Lucknow', 682: 'Kochi', 781: 'Guwahati' };
const MONEY = '(?:₹|\\b(?:rs\\.?|inr|rupees))', SUM = '\\d[\\d,]*(?:\\s*(?:k|thousand|lakhs?)\\b)?(?:\\s*(?:rupees\\b|rs\\b|/-))?';
const PRICE = new RegExp(`(?:\\b(?:under|below|less than|up ?to|within|max)\\s*${MONEY}\\s*${SUM})|(?:\\b(?:under|below|less than|up ?to|max)\\s*${SUM})|(?:${MONEY}\\s*${SUM})`, 'gi');

export const isPlace = (p) => p in STATES || p in ST;
export const PLACE_OPTIONS = [...Object.keys(STATES), ...CITIES.filter((c) => !STATES[c])];

/** "vizag" -> "Visakhapatnam" */
export const toPlace = (t = '') => PLACES[t.trim().toLowerCase()] || t.trim();

/** "plumber in bangalore" -> { q: "plumber", place: "Bengaluru" } */
export function splitQuery(q) {
  const t = ` ${words(q).join(' ')} `;
  const k = KEYS.find((key) => t.includes(` ${key} `));
  if (!k) return { q: q.trim(), place: '' };
  return { q: t.replace(` ${k} `, ' ').replace(/ (in|at|near) $/, '').trim(), place: PLACES[k] };
}

/** "clinic near Benz Circle 520010 under ₹500" -> the words left, and the city, area, PIN code and price that were in them */
export function readSearch({ q = '', place = '' }) {
  const names = words(q).join(' ');
  if (names && BUSINESSES.some((b) => words(b.name).join(' ') === names)) return { q: q.trim(), place: toPlace(fromTelugu(place)), area: '', pin: '', price: '' };
  let price = '', pin = '', area = '', pinCity = '';
  const pull = (t) => t.replace(/(?<!\d)[1-9]\d{2} ?\d{3}(?!\d)/, (m) => { pin = m.replace(' ', ''); return ' '; });
  const text = pull(fromTelugu(q).replace(PRICE, (m) => { price = m.trim(); return ' '; }));
  let where = pull(fromTelugu(place)).trim();
  if (pin) pinCity = PINS[Object.keys(PINS).sort((a, b) => b.length - a.length).find((k) => pin.startsWith(k))] || '';
  // An area counts when it is in the city asked for, or when no city was
  const spots = [...new Map(BUSINESSES.filter((b) => b.area).map((b) => [`${b.area}|${b.city}`, b])).values()].sort((a, b) => b.area.length - a.area.length);
  const findArea = (t, city) => {
    const line = ` ${words(t).join(' ')} `;
    const at = spots.filter((b) => (!city || b.city === city || b.state === city) && line.includes(` ${words(b.area).join(' ')} `));
    return at.length ? [at[0], line.replace(` ${words(at[0].area).join(' ')} `, ' ').trim()] : null;
  };
  if (where && !isPlace(toPlace(where))) {
    const s = splitQuery(where);
    const got = findArea(where, s.place);
    if (got) { area = got[0].area; where = got[0].city; } else if (s.place) where = s.place;
  }
  const s = splitQuery(text);
  let rest = s.q, city = s.place || toPlace(where) || pinCity;
  if (!area) {
    const got = findArea(rest, city) || findArea(text, city);
    if (got) { area = got[0].area; city = got[0].city; rest = splitQuery(got[1]).q; }
  }
  rest = rest.replace(/\s+/g, ' ').replace(/ (in|at|near|around|within|and|with|pin|pincode)$/i, '').trim();
  if (words(rest).every((w) => FILLER.has(w))) rest = area || city || price ? '' : rest;
  return { q: rest, place: city, area, pin, price };
}

/** "bakeries" -> "bakery", "dentists" -> "dentist" */
const singular = (w) => (w.length < 4 ? w : w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1'));
const stem = (t) => words(t).map(singular).join(' ');
const TRADE_BY_NAME = Object.fromEntries(CATS.map((t) => [stem(t), t]));

export function findBusinesses(search) {
  const { trade = '' } = search;
  const s = search.read ? search : readSearch(search);
  const { place: where, area } = s;
  // Typing a trade's own name means that trade, not any business that shares a word with it
  const named = trade ? '' : TRADE_BY_NAME[stem(s.q)] || '';
  // "wedding photographers" or "plumber near Bhavani Nagar" name one trade, so other trades stay out
  const line = ` ${stem(s.q)} `;
  const said = trade || named ? [] : CATS.filter((t) => line.includes(` ${stem(t)} `));
  const only = trade || named || (said.length === 1 ? said[0] : '');
  const all = named ? [] : words(s.q);
  const key = all.filter((w) => !STOP.has(w) && !FILLER.has(w));
  const use = key.length ? key : all;
  if (s.q && !named && !use.length) return []; // only signs, no words
  const hit = (list, w) => list.some((x) => x === w || (w.length > 2 && x.startsWith(w)));
  const scored = BUSINESSES
    .filter((b) => (!where || b.city === where || b.state === where) && (!area || b.area === area) && (!only || b.trade === only))
    .map((b) => {
      const n = words(b.name), c = words(`${b.trade} ${WORDS[b.trade] || ''}`), v = words(b.services.join(' ')), a = words(b.area);
      const points = use.map((w) => (hit(n, w) ? 4 : hit(c, w) ? 3 : hit(v, w) ? 2 : 0));
      return { b, matched: points.filter(Boolean).length, near: use.filter((w) => hit(a, w)).length, score: points.reduce((t, x) => t + x, 0) };
    });
  // Keep whoever matches the most words. Score only sets the order, so it never hides a business.
  // Part of an area's name, such as "nagar", only counts when nothing else fits.
  if (use.length && !scored.some((x) => x.matched)) for (const x of scored) x.matched = x.near;
  const most = Math.max(0, ...scored.map((x) => x.matched));
  return scored
    .filter((x) => !use.length || (x.matched > 0 && x.matched === most))
    .sort((a, b) => b.score - a.score || b.near - a.near || b.b.featured - a.b.featured)
    .map((x) => x.b);
}

/** Exact matches first, then the rest of the city, the state and all India. */
export function searchWithFallback(search) {
  const r = readSearch(search);
  const { place, area, q } = r;
  const find = (at) => findBusinesses({ q, trade: search.trade, place: '', area: '', ...at, read: true });
  const exact = find({ place, area });
  const out = (near, nearLabel) => ({ ...r, exact, near, nearLabel });
  if (area) {
    const rest = find({ place }).filter((b) => !exact.includes(b));
    if (rest.length) return out(rest, `Elsewhere in ${place}`);
  }
  if (exact.length || !place) return out([], '');
  const state = Object.keys(STATES).find((k) => STATES[k].includes(place));
  const inState = state ? find({ place: state }) : [];
  if (inState.length) return out(inState, `Elsewhere in ${state}`);
  return out(find({}).slice(0, 6), 'In other parts of India');
}

/** Trades that fit the words, even when no business is listed under them yet. */
const TRADE_WORDS = CATS.map((t) => [t, words(`${t} ${WORDS[t] || ''}`).map(singular)]);
export function matchTrades(q) {
  const text = readSearch({ q }).q;
  const named = TRADE_BY_NAME[stem(text)];
  if (named) return [named];
  const found = new Set();
  for (const w of words(text).filter((x) => !STOP.has(x) && !FILLER.has(x)).map(singular)) {
    let fits = TRADE_WORDS.filter(([, list]) => list.includes(w));
    if (!fits.length && w.length > 2) fits = TRADE_WORDS.filter(([, list]) => list.some((x) => x.startsWith(w)));
    fits.forEach(([t]) => found.add(t));
  }
  return [...found];
}

const VOCAB = [...new Set(words([...CATS, ...Object.values(WORDS), ...BUSINESSES.flatMap((b) => b.services)].join(' ')))].filter((w) => w.length > 3);
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}
/** "plumbr" -> "plumber". Returns '' when there is nothing to correct. */
export function correctSpelling(q) {
  let changed = false;
  const out = words(q).map((w) => {
    if (w.length < 4 || STOP.has(w) || FILLER.has(w) || VOCAB.some((v) => v.startsWith(w) || singular(v) === w)) return w;
    const limit = w.length > 7 ? 2 : 1;
    const best = VOCAB.flatMap((v) => [...new Set([singular(v), v])])
      .map((v) => [distance(w, v), v]).sort((a, b) => a[0] - b[0])[0];
    if (best[0] > limit) return w;
    changed = true;
    return best[1];
  });
  return changed ? out.join(' ') : '';
}
