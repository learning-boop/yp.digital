import { BUSINESSES } from './data.js';

/**
 * Stock photos from Unsplash (free for commercial use), saved in public/images/trades as plumbers-1, plumbers-2 and so on.
 * The ids say where each came from: unsplash.com photo ids, in the same order. Swap in owners' own photos before launch.
 */
export const PHOTOS = {
  Plumbers: ['1676210134188-4c05dd172f89', '1607472586893-edb57bdc0e39', '1585704032915-c3400ca199e7'],
  Dentists: ['1606811841689-23dfddce3e95', '1629909613654-28e377c37b09', '1598256989800-fe5f95da9787'],
  Tailors: ['1780504863007-44f229d4d33f', '1594938298603-c8148c4dae35'],
  Caterers: ['1546833999-b9f581a1996d', '1555244162-803834f70033', '1589302168068-964664d93dc0', '1585937421612-70a008356fbe'],
  Electricians: ['1621905252507-b35492cc74b4', '1555963966-b7ae5404b6ed', '1621905251189-08b45d6a269e'],
  Hotels: ['1595815771614-ade9d652a65d'],
  'Car repair': ['1487754180451-c456f719a1fc', '1619642751034-765dfdf7c58e', '1530046339160-ce3e530c7d2f'],
  'Interior designers': ['1618221195710-dd6b41faaea6', '1600210492486-724fe5c67fb0'],
  'Travel agents': ['1477587458883-47145ed94245'],
  Photographers: ['1542038784456-1ea8e935640e', '1516035069371-29a1b244cc32', '1554048612-b6a482bc67e5'],
  'Sweet shops': ['1666190092159-3171cf0fbb12'],
  Physiotherapists: ['1649751361457-01d3a696c7e6'],
  'Solar installers': ['1509391366360-2e959784a276'],
  'AC repair': ['1621905251918-48416bd8575a', '1718203862467-c33159fdc504', '1635335874521-7987db781153'],
  Tutors: ['1580582932707-520aed937b7b', '1509062522246-3755977927d7', '1456513080510-7bf3a84b82f8'],
  'Packers and movers': ['1520038410233-7141be7e6f97', '1601584115197-04ecc0da31d7', '1586528116311-ad8dd3c8310d'],
  Opticians: ['1574258495973-f010dfbb5371'],
  Lawyers: ['1589829545856-d10d557cf95f'],
  Doctors: ['1576091160550-2173dba999ef'],
  Accountants: ['1638030195605-e38e33f3a083'],
  Architects: ['1503387762-592deb58ef4e'],
  Astrologers: ['1652377755407-9b1cc4d48091'],
  Bakeries: ['1762754104628-cb53c14d79b7'],
  'Banquet halls': ['1587271407850-8d438ca9fdf2'],
  'Beauty salons': ['1562322140-8baeececf3df'],
  Bookshops: ['1694340139403-c59143075caa'],
  Carpenters: ['1561297331-a9c00b9c2c44'],
  'Driving schools': ['1527593167147-e9c94a5883e6'],
  'Event planners': ['1591203281954-23fa2ff8ef18'],
  Florists: ['1739125875360-52013bb8c529'],
  'Furniture shops': ['1687180498602-5a1046defaa4'],
  Gyms: ['1576678927484-cc907957088c'],
  'Hardware shops': ['1759200165738-6366977a73c6'],
  Hospitals: ['1580281657702-257584239a55'],
  Jewellers: ['1758995115857-2de1eb6283d0'],
  Laundry: ['1563310196-3f10e40dd789'],
  'Mobile repair': ['1639776739297-f7e1f21526f4'],
  Painters: ['1693985120993-e9b203ce7631'],
  'Pest control': ['1742483359033-13315b247c74'],
  Pharmacies: ['1580281658223-9b93f18ae9ae'],
  Printers: ['1633927275459-05077d1028dd'],
  Restaurants: ['1785845506893-70768a28ba44'],
  'Veterinary clinics': ['1644675272883-0c4d582528d8'],
  'Web designers': ['1546514714-df0ccc50d7bf'],
  'Yoga classes': ['1758797315487-b3b225dff7d8'],
};

/** The photo for a business: the owner's own first photo, or a stock one without its ending. Businesses in one trade take that trade's photos in turn. */
export const photoOf = (b) => {
  if (b.photos?.length) return b.photos[0];
  const set = PHOTOS[b.trade];
  return set && `/images/trades/${b.trade.toLowerCase().replaceAll(' ', '-')}-${(BUSINESSES.filter((x) => x.trade === b.trade).indexOf(b) % set.length) + 1}`;
};

/** A trade's first photo, or undefined if it has none */
export const tradePhoto = (trade) => (PHOTOS[trade] ? `/images/trades/${trade.toLowerCase().replaceAll(' ', '-')}-1` : undefined);
