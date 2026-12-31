import { BUSINESSES } from './data.js';

/** [name, icon, photo from public/images/trades, trades]. The number on each card is the real count of listings. */
export const CATEGORIES = [
  ['Restaurants', 'food', 'caterers-4', ['Restaurants', 'Caterers', 'Bakeries', 'Sweet shops', 'Banquet halls']],
  ['Healthcare', 'health', 'physiotherapists-1', ['Doctors', 'Dentists', 'Hospitals', 'Pharmacies', 'Physiotherapists', 'Opticians', 'Veterinary clinics']],
  ['Education', 'cap', 'tutors-2', ['Tutors', 'Bookshops', 'Driving schools', 'Yoga classes']],
  ['Home & Property', 'home', 'interior-designers-2', ['Interior designers', 'Architects', 'Packers and movers', 'Carpenters', 'Painters', 'Furniture shops', 'Hardware shops', 'Solar installers']],
  ['Salons & Beauty', 'scissors', 'tailors-1', ['Beauty salons', 'Tailors', 'Jewellers', 'Gyms']],
  ['Automotive', 'car', 'car-repair-1', ['Car repair', 'Driving schools']],
  ['Repairs', 'wrench', 'electricians-2', ['AC repair', 'Electricians', 'Plumbers', 'Mobile repair', 'Pest control', 'Laundry']],
].map(([name, icon, photo, trades]) => ({ name, icon, photo, trades, slug: name.toLowerCase().replace(/[^a-z]+/g, '-'), items: BUSINESSES.filter((b) => trades.includes(b.trade)) }));
