# yp.digital website (React)

React 19, React Router, Vite and Motion. Plain CSS, no UI kit.

## Run it

    cd yp-digital-react
    npm install
    npm run dev

`npm run build` creates `dist/`. Upload everything inside `dist/`, including the hidden `.htaccess` file, to `public_html` on cPanel, or deploy the folder to Vercel. The site must sit at the root of the domain, not in a subfolder.

## New listings

    npm run listings

shows everything sent through the Add business form, newest first.

To approve them, run the site and open `/admin`. The password is the first line of `data/admin-password.txt`, made the first time you open the page; change that line to choose your own. On a live server set `ADMIN_PASSWORD` instead. Only approved listings show on the site.

Owners can add up to five photos. Each is shrunk in their browser, which also removes the place it was taken, and is private until you approve the listing. Untick a photo on the approval page to hide it.

## Pages

| Address | File in `src/pages/` |
|---|---|
| `/` | `Home.jsx` |
| `/search?q=plumber&place=Pune` | `Search.jsx` |
| `/trades`, `/trade/plumbers` | `Trades.jsx`, `Trade.jsx` |
| `/cities`, `/city/pune`, `/city/pune/plumbers` | `CityList.jsx`, `City.jsx` |
| `/business/blue-tap-plumbing` | `Business.jsx` |
| `/saved` | `Saved.jsx`, saved in the visitor's browser |
| `/add-business` | `AddBusiness.jsx` |
| `/admin` | `Admin.jsx`, private: approve or reject new listings |

## Where things are

| File | What it does |
|---|---|
| `src/styles.css` | All colours, fonts and layout. The palette is at the top |
| `src/components/Hero.jsx` | Home page headline, the four people with name tags, and the search counter |
| `src/lib/categories.js` | The home page categories and the trades in each |
| `public/images/hero-people.webp` | The people in the hero, cut from `public/images/verified-team.webp` |
| `src/components/Categories.jsx` | The "Explore Popular Categories" photo doors (names, icons and photos are in `src/lib/categories.js`) |
| `src/components/KnowWho.jsx` | The "Know who you're calling" section |
| `public/images/callers/` | The four people in it, cut from `public/images/verified-team.webp` |
| `src/components/Cities.jsx` | The "In your city, in every state" photo cards and map (`ON_MAP` sets the cities) |
| `src/lib/cityPhotos.js` | Which landmark each city shows, and its photo credit (keep the credits visible) |
| `public/images/cities/` | The city photos, in a large and a small size |
| `src/lib/photos.js` | Which stock photo each business shows |
| `public/images/trades/` | The stock photos, in a large and a small size |
| `src/components/Street.jsx` | The "Put your name on the street" section |
| `src/components/ListingForm.jsx` | The four-step form on the "List your business" page. The rest of that page (cards, steps, questions) is in `src/pages/AddBusiness.jsx` |
| `public/images/street.webp` | Its street photo |
| `src/components/Promo.jsx` | Pieces those two sections share: brush stroke, round icons, white card |
| `src/components/Listings.jsx` | Business cards, filters, call and WhatsApp buttons |
| `src/pages/Home.jsx` | Home page sections |
| `src/components/Motion.jsx` | The moving parts: counting numbers, rising words, trades strip, page sweep, progress line. The entrance effects are in `Promo.jsx` and the looping ones at the end of `src/styles.css` |
| `src/components/HeroRows.jsx` | The Popular shops and Recently added boxes in the hero, which roll one shop at a time. Popular shops are the ones you tick on the approval page; samples fill a box until it has four real shops |
| `src/components/Picks.jsx` | The "Good places to start" deck of cards. Approved shops come first; `SAMPLES` fill the rest |
| `src/lib/data.js` | Sample businesses, trades, states, cities, city aliases |
| `src/lib/search.js` | Search: trade, city, area, PIN code (`PINS`), spelling help, fallback to the city, state and all India |
| `src/lib/telugu.js` | Telugu words for trades and places, used by the search |
| `src/lib/api.js` | Sends the Add business form |
| `src/lib/listingRules.js` | What a listing must have. Used by the form and again when saving |
| `src/lib/photoRules.js`, `shrink.js` | How many photos and how big, and the code that shrinks them. `src/components/PhotoPicker.jsx` is the upload box |
| `server/` | Saves listings, checks the approval password, and hands approved listings to the site |
| `data/listings.db` | The saved listings, approved or not. Private: it holds owners' phone numbers and photos. Back it up |

## Before launch

- Replace the sample `RAW` list in `data.js` with your real businesses or API.
- Replace the stock photos in `photos.js` with the owners' own photos. Approved shops with their own photos already use them.
- New listings are saved only while the site runs with `npm run dev` or `npm run preview`. The live site needs its own online database: until then its form says the listing couldn't be saved.
- Remove the "made-up sample" note in `Footer.jsx` once the data is real.
- For city and trade pages that must rank on Google, render them on the server, for example with Next.js.
