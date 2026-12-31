/* Sample data. Replace BUSINESSES with your API response; keep the same field names. */
export const TOP=['Mumbai','Delhi','Bengaluru','Hyderabad','Chennai','Kolkata','Ahmedabad','Pune','Jaipur','Lucknow','Kochi','Vijayawada','Guwahati'];
export const STATES={
'Andhra Pradesh':'Anantapur|Eluru|Guntur|Kadapa|Kakinada|Kurnool|Nellore|Ongole|Rajahmundry|Srikakulam|Tirupati|Vijayawada|Visakhapatnam|Vizianagaram',
'Arunachal Pradesh':'Itanagar|Naharlagun|Pasighat|Tawang','Assam':'Dibrugarh|Guwahati|Jorhat|Nagaon|Silchar|Tezpur|Tinsukia',
'Bihar':'Bhagalpur|Darbhanga|Gaya|Muzaffarpur|Patna|Purnia','Chhattisgarh':'Bhilai|Bilaspur|Durg|Korba|Raipur',
'Goa':'Mapusa|Margao|Panaji|Vasco da Gama','Gujarat':'Ahmedabad|Anand|Bhavnagar|Bhuj|Gandhinagar|Jamnagar|Junagadh|Morbi|Rajkot|Surat|Vadodara|Vapi',
'Haryana':'Ambala|Faridabad|Gurugram|Hisar|Karnal|Panchkula|Panipat|Rohtak|Sonipat','Himachal Pradesh':'Dharamshala|Kullu|Mandi|Shimla|Solan',
'Jharkhand':'Bokaro|Deoghar|Dhanbad|Jamshedpur|Ranchi','Karnataka':'Ballari|Belagavi|Bengaluru|Davanagere|Hubballi|Kalaburagi|Mangaluru|Mysuru|Shivamogga|Tumakuru|Udupi',
'Kerala':'Alappuzha|Kannur|Kochi|Kollam|Kottayam|Kozhikode|Malappuram|Palakkad|Thiruvananthapuram|Thrissur',
'Madhya Pradesh':'Bhopal|Dewas|Gwalior|Indore|Jabalpur|Ratlam|Sagar|Satna|Ujjain','Maharashtra':'Amravati|Chhatrapati Sambhajinagar|Kolhapur|Mumbai|Nagpur|Nanded|Nashik|Navi Mumbai|Pimpri-Chinchwad|Pune|Sangli|Satara|Solapur|Thane',
'Manipur':'Churachandpur|Imphal|Thoubal','Meghalaya':'Jowai|Shillong|Tura','Mizoram':'Aizawl|Champhai|Lunglei','Nagaland':'Dimapur|Kohima|Mokokchung',
'Odisha':'Balasore|Berhampur|Bhubaneswar|Cuttack|Puri|Rourkela|Sambalpur','Punjab':'Amritsar|Bathinda|Jalandhar|Ludhiana|Mohali|Patiala',
'Rajasthan':'Ajmer|Alwar|Bikaner|Jaipur|Jodhpur|Kota|Sikar|Udaipur','Sikkim':'Gangtok|Namchi|Pelling','Tamil Nadu':'Chennai|Coimbatore|Erode|Hosur|Kanchipuram|Madurai|Salem|Thanjavur|Tiruchirappalli|Tirunelveli|Tiruppur|Vellore',
'Telangana':'Hyderabad|Karimnagar|Khammam|Mahabubnagar|Nizamabad|Warangal','Tripura':'Agartala|Dharmanagar|Udaipur (Tripura)',
'Uttar Pradesh':'Agra|Aligarh|Ayodhya|Bareilly|Ghaziabad|Gorakhpur|Jhansi|Kanpur|Lucknow|Mathura|Meerut|Moradabad|Noida|Prayagraj|Varanasi',
'Uttarakhand':'Dehradun|Haldwani|Haridwar|Nainital|Rishikesh|Roorkee','West Bengal':'Asansol|Darjeeling|Durgapur|Howrah|Kharagpur|Kolkata|Siliguri',
'Andaman and Nicobar Islands':'Port Blair','Chandigarh':'Chandigarh','Dadra and Nagar Haveli and Daman and Diu':'Daman|Diu|Silvassa','Delhi':'Delhi',
'Jammu and Kashmir':'Anantnag|Baramulla|Jammu|Srinagar','Ladakh':'Kargil|Leh','Lakshadweep':'Kavaratti','Puducherry':'Karaikal|Puducherry'};
for(const k in STATES)STATES[k]=STATES[k].split('|');
export const ST={};for(const k in STATES)for(const c of STATES[k])ST[c]=k;
export const CITIES=Object.keys(ST).sort();
/* Old names, short names and common spellings all lead to one city page */
export const ALIAS={bangalore:'Bengaluru',bombay:'Mumbai',madras:'Chennai',calcutta:'Kolkata','new delhi':'Delhi',gurgaon:'Gurugram',vizag:'Visakhapatnam',bezawada:'Vijayawada',cochin:'Kochi',ernakulam:'Kochi',trivandrum:'Thiruvananthapuram',calicut:'Kozhikode',trichur:'Thrissur',mysore:'Mysuru',mangalore:'Mangaluru',hubli:'Hubballi',belgaum:'Belagavi',bellary:'Ballari',gulbarga:'Kalaburagi',shimoga:'Shivamogga',tumkur:'Tumakuru',allahabad:'Prayagraj',banaras:'Varanasi',benares:'Varanasi',faizabad:'Ayodhya',baroda:'Vadodara',poona:'Pune',trichy:'Tiruchirappalli',pondicherry:'Puducherry',bhubaneshwar:'Bhubaneswar',orissa:'Odisha',aurangabad:'Chhatrapati Sambhajinagar',rajamahendravaram:'Rajahmundry',tanjore:'Thanjavur',simla:'Shimla',shiliguri:'Siliguri',secunderabad:'Hyderabad',pimpri:'Pimpri-Chinchwad',dharamsala:'Dharamshala',jk:'Jammu and Kashmir',up:'Uttar Pradesh',mp:'Madhya Pradesh',ncr:'Delhi'};

export const CATS=['AC repair','Accountants','Architects','Astrologers','Bakeries','Banquet halls','Beauty salons','Bookshops','Car repair','Carpenters','Caterers','Dentists','Doctors','Driving schools','Electricians','Event planners','Florists','Furniture shops','Gyms','Hardware shops','Hospitals','Hotels','Interior designers','Jewellers','Laundry','Lawyers','Mobile repair','Opticians','Packers and movers','Painters','Pest control','Pharmacies','Photographers','Physiotherapists','Plumbers','Printers','Restaurants','Solar installers','Sweet shops','Tailors','Travel agents','Tutors','Veterinary clinics','Web designers','Yoga classes'];
/* Everyday words people type, mapped to a trade */
export const WORDS={'AC repair':'ac cooling cool air conditioner fridge','Dentists':'tooth teeth dental pain braces gums clinic','Electricians':'wiring fan switch power inverter current','Caterers':'food wedding catering lunch meals function','Packers and movers':'shifting house moving relocation transport','Tutors':'tuition maths science coaching class','Physiotherapists':'physio back knee pain therapy','Tailors':'blouse stitching alteration suit dress','Plumbers':'leak tap pipe water motor bathroom','Photographers':'photo wedding camera shoot album','Car repair':'mechanic garage service puncture vehicle','Interior designers':'kitchen modular interiors home','Doctors':'clinic fever physician','Web designers':'website seo app','Solar installers':'rooftop panel','Sweet shops':'mithai laddu sweets'};
/* name, trade, city, area, open, close, closed day (0 Sun, -1 none), checks passed [phone, address, registration], featured, about, services */
const RAW=[
['CoolCare AC Services','AC repair','Vijayawada','Benz Circle',9,20,-1,[1,1,1],1,'Split, window and cassette AC repair with same-day visits inside the city.','Gas refill|Deep cleaning|Installation|Annual service'],
['Krishna Air Solutions','AC repair','Hyderabad','Kukatpally',9,19,0,[1,1,0],0,'AC and fridge repair for homes and small offices.','AC repair|Fridge repair|Compressor change'],
['Marina Cooling Works','AC repair','Chennai','Adyar',10,20,-1,[1,0,0],0,'Repairs for all major AC brands.','Gas refill|Cooling check|Uninstall and refit'],
['Godavari Caterers','Caterers','Vijayawada','Patamata',8,21,-1,[1,1,1],1,'Andhra vegetarian and non-vegetarian meals for 50 to 2,000 guests.','Wedding meals|Housewarming|Banana-leaf service|Live counters'],
['Annapurna Kitchens','Caterers','Bengaluru','Jayanagar',8,20,1,[1,1,0],0,'South Indian vegetarian catering for family functions.','Breakfast|Wedding meals|Office lunch'],
['Bandra Table Catering','Caterers','Mumbai','Bandra West',10,22,-1,[1,0,1],0,'Small-party menus with staff and serveware.','House parties|Corporate lunch|Dessert tables'],
['Speedway Car Garage','Car repair','Hyderabad','Gachibowli',9,20,0,[1,1,1],0,'Multi-brand garage with written estimates before work starts.','General service|Brakes|Denting and painting|Pickup and drop'],
['Ring Road Motors','Car repair','Vijayawada','Auto Nagar',9,19,0,[1,1,0],0,'Mechanical and electrical repair for cars and light vehicles.','Engine work|Clutch|Battery|Wheel alignment'],
['Bright Smile Dental Care','Dentists','Vijayawada','Governorpet',10,20,0,[1,1,1],1,'Family dental clinic. Walk-ins are seen between booked appointments.','Root canal|Cleaning|Braces|Child dentistry'],
['Tooth & Co Dental Clinic','Dentists','Bengaluru','Indiranagar',9,19,0,[1,1,1],0,'Evening appointments on weekdays.','Aligners|Fillings|Whitening|Implants'],
['Park Street Dental Rooms','Dentists','Kolkata','Park Street',11,20,0,[1,0,0],0,'General dentistry by appointment.','Check-up|Fillings|Dentures'],
['Shakti Electricals','Electricians','Vijayawada','One Town',8,21,-1,[1,1,0],0,'House wiring and urgent fault repair.','Wiring|Fan fitting|Inverter|Fault repair'],
['VoltLine Electric','Electricians','Chennai','T Nagar',8,20,-1,[1,1,1],0,'Licensed electrical contractor for homes and shops.','Rewiring|Panel upgrade|Earthing|Lighting'],
['Deccan Power Works','Electricians','Hyderabad','Secunderabad',9,20,0,[1,0,0],0,'Electrical repair and new connections.','Switchboards|Inverter|Motor repair'],
['Teakline Interiors','Interior designers','Hyderabad','Jubilee Hills',10,19,0,[1,1,1],1,'Modular kitchens and full-home interiors with a fixed quote.','Modular kitchen|Wardrobes|False ceiling|Full home'],
['Studio Aangan','Interior designers','Pune','Koregaon Park',10,18,0,[1,1,0],0,'Compact-home interiors.','Space planning|Furniture|Lighting'],
['SafeShift Packers','Packers and movers','Bengaluru','Whitefield',7,21,-1,[1,1,1],1,'Local and intercity shifting with an itemised packing list.','House shifting|Office moves|Bike transport|Storage'],
['Andhra Home Movers','Packers and movers','Vijayawada','Gollapudi',7,21,-1,[1,1,0],0,'House shifting across Andhra Pradesh and Telangana.','House shifting|Loading|Car transport'],
['Yamuna Relocations','Packers and movers','Delhi','Dwarka',8,20,-1,[1,0,1],0,'Household moves within Delhi and nearby cities.','House shifting|Packing only|Storage'],
['Candid Pelli Studio','Photographers','Vijayawada','Labbipet',10,20,-1,[1,1,0],0,'Telugu wedding photography and films.','Weddings|Pre-wedding|Albums|Drone'],
['Frame by Meera','Photographers','Chennai','Mylapore',10,19,1,[1,1,1],0,'Portrait and family photography.','Families|Newborn|Portfolios'],
['MoveWell Physiotherapy','Physiotherapists','Hyderabad','Madhapur',7,20,0,[1,1,1],0,'One-to-one sessions and home visits.','Back pain|Knee rehab|Sports injury|Home visits'],
['Blue Tap Plumbing','Plumbers','Mumbai','Andheri East',8,21,-1,[1,1,0],0,'Leak repair and bathroom fitting.','Leak repair|Bathroom fitting|Water heater'],
['Ganga Pipe Works','Plumbers','Vijayawada','Moghalrajpuram',8,20,-1,[1,0,0],0,'Pipes, taps and motors repaired at home.','Tap repair|Motor fitting|Tank cleaning'],
['Sri Durga Tailors','Tailors','Vijayawada','Besant Road',10,21,0,[1,1,0],0,'Blouses and dresses stitched to measure, with urgent orders by arrangement.','Blouse stitching|Alterations|Maggam work'],
['Savile Lane Bespoke','Tailors','Delhi','Lajpat Nagar',11,20,2,[1,1,1],0,'Suits and sherwanis made to measure.','Suits|Sherwani|Alterations'],
['StepUp Maths Tuition','Tutors','Vijayawada','Kanuru',16,21,0,[1,1,0],0,'Small maths and science batches for classes 8 to 12.','Class 8 to 10|Class 11 and 12|Doubt sessions'],
['Sabarmati Sweets','Sweet shops','Ahmedabad','Navrangpura',8,22,-1,[1,1,1],1,'Gujarati sweets and farsan made in the shop each morning.','Mithai|Farsan|Wedding boxes|Gift packs'],
['Tapi Cooling Point','AC repair','Surat','Adajan',9,20,-1,[1,1,0],0,'AC repair for homes and textile shops.','Gas refill|Installation|Annual service'],
['Hawa Lane Photo House','Photographers','Jaipur','C Scheme',10,20,-1,[1,1,0],0,'Palace weddings and family portraits.','Weddings|Pre-wedding|Portraits'],
['Gomti Legal Chambers','Lawyers','Lucknow','Hazratganj',10,18,0,[1,1,1],0,'Property and family law consultations.','Property papers|Family law|Agreements'],
['Brahmaputra Travels','Travel agents','Guwahati','Paltan Bazaar',8,20,-1,[1,1,1],0,'Cabs and tours across Assam and Meghalaya.','Airport cab|Shillong tours|Kaziranga tours'],
['Upper Lake Tutorials','Tutors','Bhopal','Arera Colony',15,21,0,[1,0,0],0,'Science and commerce batches.','Class 11 and 12|Accounts|Physics'],
['Ganga Path Clinic','Doctors','Patna','Boring Road',9,20,0,[1,1,0],0,'General physician, walk-in and appointments.','Fever|Diabetes check|Health check-up'],
['Kalinga Solar','Solar installers','Bhubaneswar','Saheed Nagar',9,18,0,[1,1,1],0,'Rooftop solar for homes and shops.','Site survey|Installation|Cleaning'],
['Sector 17 Opticals','Opticians','Chandigarh','Sector 17',10,20,-1,[1,1,0],0,'Eye tests and spectacles.','Eye test|Spectacles|Contact lenses'],
['Sarafa Caterers','Caterers','Indore','Vijay Nagar',8,22,-1,[1,1,0],0,'Malwa-style vegetarian catering.','Wedding meals|Chaat counters|Office lunch'],
['Dal View Houseboats','Hotels','Srinagar','Boulevard Road',8,22,-1,[1,1,0],0,'Houseboat rooms with breakfast.','Rooms|Shikara rides|Meals'],
['Mandovi Car Clinic','Car repair','Panaji','Patto',9,19,0,[1,0,1],0,'Car servicing and repair.','General service|Battery|Tyres'],
['Mahanadi Plumbers','Plumbers','Raipur','Shankar Nagar',8,20,-1,[1,0,0],0,'Home plumbing and motor repair.','Leak repair|Motor fitting|Tank cleaning'],
['Subarnarekha Movers','Packers and movers','Ranchi','Lalpur',7,21,-1,[1,1,0],0,'House shifting across Jharkhand.','House shifting|Loading|Storage'],
['Malabar Learning Hub','Tutors','Kochi','Kaloor',15,20,0,[1,0,0],0,'After-school coaching in small groups.','Maths|Science|English'],
];

export const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const BUSINESSES=RAW.map((r,i)=>({id:slug(r[0]),name:r[0],trade:r[1],city:r[2],state:ST[r[2]],area:r[3],open:r[4],close:r[5],closedDay:r[6],checks:r[7],featured:!!r[8],about:r[9],services:r[10].split('|'),phone:'00000 00'+(101+i)}));
/** Puts approved listings before the samples. Call it before the pages load, because some of them count businesses once. */
export function addListings(list){
 const real=new Set(list.map(b=>b.trade));
 for(const b of BUSINESSES)if(real.has(b.trade))b.featured=false;
 BUSINESSES.unshift(...list.map(b=>({...b,real:true})));
}
/* Trades that have a drawn glyph get a spread in the 3D book */
export const GLYPHS={
'AC repair':'<path d="M4 8h40v18H4zM9 19h30v3H9z" fill-rule="evenodd"/><path d="M12 30h4v5l-3 6-3-2 2-5zM22 30h4v12h-4zM32 30h4v4l2 5-3 2-3-6z"/>',
'Caterers':'<path d="M22 8h4v4a18 18 0 0 1 16 18H6a18 18 0 0 1 16-18zM3 33h42v5H3z"/>',
'Car repair':'<path d="M10 14h28l5 12v12h-7v-5H12v5H5V26zm3 4-3 8h28l-3-8zM9 28h6v3H9zm24 0h6v3h-6z" fill-rule="evenodd"/>',
'Dentists':'<path d="M14 5c4 0 6 2 10 2s6-2 10-2c6 0 9 5 8 12-1 6-4 9-5 15-1 7-2 12-5 12-4 0-3-14-8-14s-4 14-8 14c-3 0-4-5-5-12-1-6-4-9-5-15C5 10 8 5 14 5z"/>',
'Electricians':'<path d="M28 2 8 27h13l-4 19 23-27H26z"/>',
'Interior designers':'<path d="M10 10h28v14H10zM4 20h5v9h30v-9h5v18h-5v5h-4v-5H13v5H9v-5H4z"/>',
'Packers and movers':'<path d="M3 11h26v24H3zM31 18h8l6 8v9H31z"/><circle cx="12" cy="37" r="5"/><circle cx="37" cy="37" r="5"/>',
'Photographers':'<path d="M15 9h18l3 6h8v26H4V15h8zm9 9a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fill-rule="evenodd"/>',
'Physiotherapists':'<circle cx="35" cy="9" r="5"/><path d="M4 38h40v5H4zM8 30l14-4 6-12 5 3-5 13 12 0v5H22L9 36z"/>',
'Plumbers':'<path d="M18 5h14v4h-5v5h5c7 0 11 4 11 11v3H33v-3H19v5H5V14h15V9h-2zM34 32h7c1 4 3 5 3 8a6 6 0 0 1-12 0c0-3 1-4 2-8z"/>',
'Tailors':'<path d="M12 4 26 24 36 4l3 3-10 21 3 4a7 7 0 1 1-4 3l-3-5-3 5a7 7 0 1 1-4-3l4-5L9 7zM15 35a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm20 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" fill-rule="evenodd"/>',
'Tutors':'<path d="M4 9c8-2 14-1 18 3v29c-4-4-10-5-18-3zM44 9c-8-2-14-1-18 3v29c4-4 10-5 18-3z"/>'};
export const BOOK=Object.keys(GLYPHS).sort().map(trade=>({trade,list:BUSINESSES.filter(b=>b.trade===trade).sort((a,b)=>b.featured-a.featured).slice(0,3)}));
