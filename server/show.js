import { clock } from '../src/lib/hours.js';
import { DB_FILE, allListings } from './store.js';

const list = await allListings();
console.log(`${list.length} ${list.length === 1 ? 'listing' : 'listings'} received, newest first (${DB_FILE})\n`);
for (const b of list) {
  console.log(`${b.name} | ${b.trade} | ${{ new: 'waiting', approved: 'on the website', rejected: 'rejected' }[b.status]}\n  Phone     ${b.phone}\n  Place     ${b.area}, ${b.city}, ${b.state}\n  Hours     ${clock(b.open)} to ${clock(b.close)}`);
  if (b.about) console.log(`  About     ${b.about}`);
  if (b.services.length) console.log(`  Services  ${b.services.join(', ')}`);
  if (b.photos.length) console.log(`  Photos    ${b.photos.length}`);
  console.log(`  Received  ${new Date(b.receivedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}\n`);
}
