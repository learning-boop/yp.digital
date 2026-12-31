import { ALIAS, BUSINESSES, CATS, CITIES, ST, STATES, WORDS } from './data.js';

const PLACES = {};
for (const n of [...Object.keys(STATES), ...CITIES]) PLACES[n.toLowerCase()] = n;
Object.assign(PLACES, ALIAS);
const KEYS = Object.keys(PLACES).filter((k) => k.length > 2).sort((a, b) => b.length - a.length);
const STOP = new Set('in near me for the a an my of and not at best good need want nearby repair shop'.split(' '));
const words = (t) => t.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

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

/** "bakeries" -> "bakery", "dentists" -> "dentist" */
const singular = (w) => (w.length < 4 ? w : w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1'));
const stem = (t) => words(t).map(singular).join(' ');
const TRADE_BY_NAME = Object.fromEntries(CATS.map((t) => [stem(t), t]));

export function findBusinesses({ q = '', place = '', trade = '' }) {
  const s = splitQuery(q);
  const where = s.place || toPlace(place);
  // Typing a trade's own name means that trade, not any business that shares a word with it
  const named = trade ? '' : TRADE_BY_NAME[stem(s.q)] || '';
  const only = trade || named;
  const all = named ? [] : words(s.q);
  const key = all.filter((w) => !STOP.has(w));
  const use = key.length ? key : all;
  const hit = (list, w) => list.some((x) => x === w || (w.length > 2 && x.startsWith(w)));
  const scored = BUSINESSES
    .filter((b) => (!where || b.city === where || b.state === where) && (!only || b.trade === only))
    .map((b) => {
      const n = words(b.name), c = words(`${b.trade} ${WORDS[b.trade] || ''}`), v = words(`${b.services.join(' ')} ${b.area}`);
      const points = use.map((w) => (hit(n, w) ? 4 : hit(c, w) ? 3 : hit(v, w) ? 2 : 0));
      return { b, matched: points.filter(Boolean).length, score: points.reduce((t, x) => t + x, 0) };
    });
  // Keep whoever matches the most words. Score only sets the order, so it never hides a business.
  const most = Math.max(0, ...scored.map((x) => x.matched));
  return scored
    .filter((x) => !use.length || (x.matched > 0 && x.matched === most))
    .sort((a, b) => b.score - a.score || b.b.featured - a.b.featured)
    .map((x) => x.b);
}

/** Exact matches first, then the same state, then all India. */
export function searchWithFallback(search) {
  const s = splitQuery(search.q || '');
  const place = s.place || toPlace(search.place);
  const base = { q: s.q, trade: search.trade };
  const exact = findBusinesses({ ...base, place });
  if (exact.length || !place) return { place, q: s.q, exact, near: [], nearLabel: '' };
  const state = Object.keys(STATES).find((k) => STATES[k].includes(place));
  const inState = state ? findBusinesses({ ...base, place: state }) : [];
  if (inState.length) return { place, q: s.q, exact, near: inState, nearLabel: `Elsewhere in ${state}` };
  return { place, q: s.q, exact, near: findBusinesses(base).slice(0, 6), nearLabel: 'In other parts of India' };
}

/** Trades that fit the words, even when no business is listed under them yet. */
const TRADE_WORDS = CATS.map((t) => [t, words(`${t} ${WORDS[t] || ''}`).map(singular)]);
export function matchTrades(q) {
  const text = splitQuery(q).q;
  const named = TRADE_BY_NAME[stem(text)];
  if (named) return [named];
  const found = new Set();
  for (const w of words(text).filter((x) => !STOP.has(x)).map(singular)) {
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
    if (w.length < 4 || STOP.has(w) || VOCAB.some((v) => v.startsWith(w) || singular(v) === w)) return w;
    const limit = w.length > 7 ? 2 : 1;
    const best = VOCAB.flatMap((v) => [...new Set([singular(v), v])])
      .map((v) => [distance(w, v), v]).sort((a, b) => a[0] - b[0])[0];
    if (best[0] > limit) return w;
    changed = true;
    return best[1];
  });
  return changed ? out.join(' ') : '';
}
