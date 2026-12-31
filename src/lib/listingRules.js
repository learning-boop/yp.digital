import { CATS, ST } from './data.js';
import { toPlace } from './search.js';

/** 10-digit mobile number, without +91 or a leading 0 */
export const mobile = (t) => String(t ?? '').replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');

const text = (v, max) => (typeof v === 'string' ? v : '').replace(/[\p{Cc}\s]+/gu, ' ').trim().slice(0, max);
const whole = (v, min, max) => (['string', 'number'].includes(typeof v) && v !== '' && Number.isInteger(+v) && +v >= min && +v <= max ? +v : null);

/**
 * The one set of rules for a new listing. The form uses it to show what to fix,
 * and the server uses it again because anyone can send it anything.
 */
export function checkListing(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const city = toPlace(text(r.city, 60));
  const services = (Array.isArray(r.services) ? r.services : []).map((s) => text(s, 60)).filter(Boolean).slice(0, 20);
  const listing = {
    name: text(r.name, 30), trade: text(r.trade, 40), phone: mobile(r.phone), city, state: ST[city], area: text(r.area, 60),
    open: whole(r.open, 0, 24), close: whole(r.close, 0, 24), closedDay: whole(r.closedDay, -1, 6), about: text(r.about, 160), services,
  };
  const errors = {};
  if (!listing.name) errors.name = 'Enter your business name.';
  if (!CATS.includes(listing.trade)) errors.trade = 'Choose a trade from the list.';
  if (!/^[6-9]\d{9}$/.test(listing.phone)) errors.phone = 'Enter a 10-digit Indian mobile number.';
  if (!Object.hasOwn(ST, city)) errors.city = 'Choose a city from the list.';
  if (!listing.area) errors.area = 'Enter your area or locality.';
  if (listing.open === null) errors.open = 'Choose an opening time.';
  if (listing.close === null || listing.close <= listing.open) errors.close = 'Closing time must be after opening time.';
  if (listing.closedDay === null) errors.closed = 'Choose your weekly off.';
  return { listing, errors };
}
