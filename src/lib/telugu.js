/* Telugu words people type, and the trade or place each one means. Spellings vary, so common ones are listed together. */
const TRADES = {
  'AC repair': 'ఏసీ రిపేర్|ఏసి రిపేర్|ఏసీ మరమ్మతు|ఏసీ|ఏసి',
  Accountants: 'చార్టర్డ్ అకౌంటెంట్|అకౌంటెంట్',
  Architects: 'ఆర్కిటెక్ట్',
  Astrologers: 'జ్యోతిష్కుడు|జ్యోతిష్యుడు|జ్యోతిష్యం|జ్యోతిషం',
  Bakeries: 'బేకరీ|బేకరి',
  'Banquet halls': 'ఫంక్షన్ హాల్|కళ్యాణ మండపం|కల్యాణ మండపం',
  'Beauty salons': 'బ్యూటీ పార్లర్|బ్యూటీపార్లర్|సెలూన్',
  Bookshops: 'పుస్తకాల షాపు|పుస్తకాల దుకాణం|పుస్తకాలు',
  'Car repair': 'కారు రిపేర్|కార్ రిపేర్|కారు మెకానిక్|కార్ మెకానిక్|మెకానిక్',
  Carpenters: 'కార్పెంటర్|వడ్రంగి',
  Caterers: 'క్యాటరింగ్|కేటరింగ్|క్యాటరర్',
  Dentists: 'డెంటల్ క్లినిక్|డెంటల్ డాక్టర్|దంత వైద్యుడు|దంత వైద్యులు|దంత వైద్యం|పంటి డాక్టర్|పళ్ళ డాక్టర్|పళ్ల డాక్టర్|పంటి నొప్పి|డెంటిస్ట్|డెంటల్',
  Doctors: 'డాక్టర్|డాక్టరు|వైద్యుడు|వైద్యులు|క్లినిక్',
  'Driving schools': 'డ్రైవింగ్ స్కూల్|డ్రైవింగ్',
  Electricians: 'ఎలక్ట్రీషియన్|ఎలక్ట్రిషియన్|ఎలెక్ట్రీషియన్|ఎలెక్ట్రిషియన్|కరెంట్ పని',
  'Event planners': 'ఈవెంట్ ప్లానర్|ఈవెంట్ మేనేజర్',
  Florists: 'పూల షాపు|పూల దుకాణం|పూలు',
  'Furniture shops': 'ఫర్నిచర్|ఫర్నీచర్',
  Gyms: 'జిమ్|వ్యాయామశాల',
  'Hardware shops': 'హార్డ్వేర్',
  Hospitals: 'ఆసుపత్రి|ఆస్పత్రి|హాస్పిటల్',
  Hotels: 'హోటల్|లాడ్జి',
  'Interior designers': 'ఇంటీరియర్ డిజైనర్|ఇంటీరియర్ డిజైన్|ఇంటీరియర్',
  Jewellers: 'నగల షాపు|బంగారం షాపు|నగల దుకాణం|జ్యువెలరీ|నగలు',
  Laundry: 'లాండ్రీ|ఇస్త్రీ',
  Lawyers: 'లాయర్|న్యాయవాది|వకీలు',
  'Mobile repair': 'మొబైల్ రిపేర్|సెల్ ఫోన్ రిపేర్|సెల్ రిపేర్|ఫోన్ రిపేర్|మొబైల్',
  Opticians: 'కళ్ళద్దాలు|కళ్లద్దాలు|కళ్ళజోడు',
  'Packers and movers': 'ప్యాకర్స్ అండ్ మూవర్స్|ప్యాకర్స్|మూవర్స్|ఇల్లు మార్చడం',
  Painters: 'పెయింటర్|పెయింటింగ్',
  'Pest control': 'పెస్ట్ కంట్రోల్',
  Pharmacies: 'మెడికల్ షాపు|మెడికల్ షాప్|మందుల షాపు|మందుల దుకాణం|ఫార్మసీ',
  Photographers: 'ఫోటోగ్రాఫర్|ఫొటోగ్రాఫర్|ఫోటో స్టూడియో|ఫొటో స్టూడియో',
  Physiotherapists: 'ఫిజియోథెరపీ|ఫిజియోథెరపిస్ట్',
  Plumbers: 'ప్లంబర్|ప్లంబింగ్|కుళాయి రిపేర్|కుళాయి',
  Printers: 'ప్రింటింగ్ ప్రెస్|ప్రింటింగ్',
  Restaurants: 'రెస్టారెంట్|భోజనం',
  'Solar installers': 'సోలార్',
  'Sweet shops': 'స్వీట్ షాపు|స్వీట్ షాప్|స్వీట్స్|మిఠాయి',
  Tailors: 'టైలర్|టైలరు|దర్జీ',
  'Travel agents': 'ట్రావెల్ ఏజెంట్|ట్రావెల్స్',
  Tutors: 'ట్యూషన్|ట్యూటర్|కోచింగ్',
  'Veterinary clinics': 'పశువుల ఆసుపత్రి|పశువుల డాక్టర్|పశువైద్యుడు',
  'Web designers': 'వెబ్ డిజైనర్|వెబ్సైట్',
  'Yoga classes': 'యోగా|యోగ',
};
const PLACES = {
  Vijayawada: 'విజయవాడ|బెజవాడ', Hyderabad: 'హైదరాబాద్|హైదరాబాదు|సికింద్రాబాద్', Visakhapatnam: 'విశాఖపట్నం|విశాఖపట్టణం|విశాఖ|వైజాగ్',
  Guntur: 'గుంటూరు', Tirupati: 'తిరుపతి', Nellore: 'నెల్లూరు', Kakinada: 'కాకినాడ', Rajahmundry: 'రాజమండ్రి|రాజమహేంద్రవరం', Eluru: 'ఏలూరు',
  Ongole: 'ఒంగోలు', Kurnool: 'కర్నూలు', Kadapa: 'కడప', Anantapur: 'అనంతపురం', Srikakulam: 'శ్రీకాకుళం', Vizianagaram: 'విజయనగరం',
  Warangal: 'వరంగల్', Karimnagar: 'కరీంనగర్', Nizamabad: 'నిజామాబాద్', Khammam: 'ఖమ్మం', Bengaluru: 'బెంగళూరు|బెంగుళూరు', Chennai: 'చెన్నై',
  Mumbai: 'ముంబై', Delhi: 'ఢిల్లీ', 'Andhra Pradesh': 'ఆంధ్రప్రదేశ్|ఆంధ్ర ప్రదేశ్', Telangana: 'తెలంగాణ',
  'Benz Circle': 'బెంజ్ సర్కిల్', Governorpet: 'గవర్నర్పేట|గవర్నరుపేట', Patamata: 'పటమట', Labbipet: 'లబ్బీపేట|లబ్బిపేట', Moghalrajpuram: 'మొగల్రాజపురం',
  'Auto Nagar': 'ఆటోనగర్|ఆటో నగర్', Kanuru: 'కానూరు', Gollapudi: 'గొల్లపూడి', 'One Town': 'వన్ టౌన్', 'Besant Road': 'బీసెంట్ రోడ్|బీసెంట్ రోడ్డు',
};
const FILLER = 'దగ్గరలో|దగ్గర|సమీపంలో|సమీపం|నాకు|కావాలి|కావలెను|మంచి|ఉత్తమ|ఎక్కడ|ఉంది|ఉన్నాయి|షాపు|షాప్|దుకాణం|లో';
// Endings such as "in", "to" and the plural
const END = '(?:లోని|లో|లకు|లు|ల|కి|కు|ని|ను)?';
const TELUGU = /[\u0c00-\u0c7f]/;

/** Same letters, one way of writing them. Phones add invisible joining characters. */
export const tidy = (t = '') => t.normalize('NFC').replace(/[\u200b-\u200d\ufeff]/g, '');
const RULES = [TRADES, PLACES, { '': FILLER }]
  .flatMap((list) => Object.entries(list).flatMap(([en, all]) => tidy(all).split('|').map((te) => [te, en])))
  .sort((a, b) => b[0].length - a[0].length)
  .map(([te, en]) => [new RegExp(`(^|[^\\p{L}\\p{M}])${te}${END}(?![\\p{L}\\p{M}])`, 'gu'), `$1${en}`]);

/** "విజయవాడలో ప్లంబర్" -> "Vijayawada Plumbers". Other text comes back as it was. */
export function fromTelugu(t) {
  const text = tidy(t);
  if (!TELUGU.test(text)) return text;
  return RULES.reduce((out, [find, en]) => out.replace(find, en), text).replace(/\s+/g, ' ').trim();
}
