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

## Where things are

| File | What it does |
|---|---|
| `src/styles.css` | All colours, fonts and layout. The palette is at the top |
| `src/components/Hero.jsx` | Home page headline, the big pin with four people (`PEOPLE`), the small photo pins (`PINS`), and the search counter |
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
| `src/components/Building.jsx` | The drawn shop whose sign shows the owner's name as they type |
| `src/components/Street.jsx` | The "Put your name on the street" section |
| `public/images/street.webp` | Its street photo |
| `src/components/Promo.jsx` | Pieces those two sections share: brush stroke, round icons, white card |
| `src/components/Listings.jsx` | Business cards, filters, call and WhatsApp buttons |
| `src/pages/Home.jsx` | Home page sections |
| `src/components/Motion.jsx` | The moving parts: counting numbers, rising words, trades strip, page sweep, progress line. The entrance effects are in `Promo.jsx` and the looping ones at the end of `src/styles.css` |
| `src/components/Picks.jsx` | The "Good places to start" deck of cards. `PICKS` sets the featured businesses |
| `src/lib/data.js` | Sample businesses, trades, states, cities, city aliases |
| `src/lib/search.js` | Search, spelling help, fallback to the state and then all India |
| `src/lib/api.js` | Sends the Add business form |
| `src/lib/listingRules.js` | What a listing must have. Used by the form and again when saving |
| `server/` | Saves listings and lists them for you |
| `data/listings.db` | The saved listings. Private: it holds owners' phone numbers. Back it up |

## Before launch

- Replace the sample `RAW` list in `data.js` with your real businesses or API.
- Replace the stock photos in `photos.js` with the owners' own photos.
- New listings are saved only while the site runs with `npm run dev` or `npm run preview`. The live site needs its own online database: until then its form says the listing couldn't be saved.
- Saved listings don't show on the site by themselves. Check each one first.
- Remove the "made-up sample" note in `Footer.jsx` once the data is real.
- For city and trade pages that must rank on Google, render them on the server, for example with Next.js.
