import { CATS, CITIES, slug } from './data.js';

const TRADES = Object.fromEntries(CATS.map((t) => [slug(t), t]));
const PLACES = Object.fromEntries(CITIES.map((c) => [slug(c), c]));
export const tradeFromSlug = (s) => TRADES[s];
export const cityFromSlug = (s) => PLACES[s];

export const tradeUrl = (trade) => `/trade/${slug(trade)}`;
export const cityUrl = (city, trade) => `/city/${slug(city)}${trade ? `/${slug(trade)}` : ''}`;
export const businessUrl = (b) => `/business/${b.id}`;
export const searchUrl = (search) => {
  const p = new URLSearchParams();
  for (const k of ['q', 'place', 'trade']) if (search[k]?.trim()) p.set(k, search[k].trim());
  return `/search${p.size ? `?${p}` : ''}`;
};
export const callUrl = (b) => `tel:+91${b.phone.replace(/\D/g, '')}`;
export const whatsappUrl = (b) => `https://wa.me/91${b.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${b.name}, I found you on yp.digital.`)}`;
