import { Link, useParams } from 'react-router';
import Band from '../components/Band.jsx';
import { Glyph } from '../components/Bits.jsx';
import { Listings, NoListing } from '../components/Listings.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { NATIVE } from '../lib/cityNames.js';
import { BUSINESSES, ST, STATES } from '../lib/data.js';
import { cityFromSlug, cityUrl, searchUrl, tradeFromSlug, tradeUrl } from '../lib/links.js';
import { searchWithFallback } from '../lib/search.js';
import { useMeta } from '../lib/useMeta.js';
import NotFound from './NotFound.jsx';

export default function City() {
  const p = useParams();
  const city = cityFromSlug(p.city), trade = p.trade && tradeFromSlug(p.trade);
  const found = city && (!p.trade || trade);
  const title = trade ? `${trade} in ${city}` : city;
  useMeta(found ? `${trade ? title : `Local businesses in ${city}`} | yp.digital` : 'Page not found | yp.digital', found ? `${trade || 'Local businesses'} in ${city}, ${ST[city]}. See opening hours and checks, then call or WhatsApp them directly.` : undefined);
  if (!found) return <NotFound />;
  const r = searchWithFallback({ place: city, trade });
  const native = NATIVE[city];
  const trades = [...new Set(BUSINESSES.filter((b) => b.city === city).map((b) => b.trade))].sort();
  const nearby = STATES[ST[city]].filter((c) => c !== city);
  const crumbs = [['All cities', '/cities'], ...(ST[city] !== city ? [[ST[city], searchUrl({ place: ST[city] })]] : []), ...(trade ? [[city, cityUrl(city)], [trade, tradeUrl(trade)]] : [])];
  return (
    <>
      <Band crumbs={crumbs} title={title} art={trade ? <Glyph trade={trade} /> : native && <b className="native" lang={native.lang}>{native.name}</b>}>
        <SearchBar key={title} q={trade || ''} place={city} />
      </Band>
      <div className="wrap body">
        {trades.length > 1 && <div className="chips"><span>In {city}</span>{trades.map((t) => <Link key={t} aria-current={t === trade ? 'page' : undefined} to={cityUrl(city, t)}>{t}</Link>)}</div>}
        <Listings key={title} items={r.exact} near={r.near} nearLabel={r.nearLabel} empty={<NoListing>{trade ? `No ${trade.toLowerCase()} are` : 'No businesses are'} listed in {city} yet.</NoListing>} />
        {nearby.length > 0 && <><h2 className="sub">More cities in {ST[city]}</h2><div className="chips">{nearby.map((c) => <Link key={c} to={cityUrl(c, trade)}>{c}</Link>)}</div></>}
      </div>
    </>
  );
}
