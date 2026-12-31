import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import Band from '../components/Band.jsx';
import { Listings, NoListing } from '../components/Listings.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { cityUrl, searchUrl, tradeUrl } from '../lib/links.js';
import { ST } from '../lib/data.js';
import { correctSpelling, isPlace, matchTrades, searchWithFallback } from '../lib/search.js';
import { useMeta } from '../lib/useMeta.js';

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get('q') || '', place = params.get('place') || '', trade = params.get('trade') || '';
  const r = useMemo(() => searchWithFallback({ q, place, trade }), [q, place, trade]);
  const known = !r.place || isPlace(r.place);
  const fix = r.exact.length || r.near.length ? '' : correctSpelling(r.q);
  const trades = r.q ? matchTrades(r.q) : [];
  const said = trade || r.q;
  const what = said ? said[0].toUpperCase() + said.slice(1) : 'All businesses';
  const spot = [r.area, r.place].filter(Boolean).join(', ');
  const title = `${what}${spot ? ` in ${spot}` : r.pin ? ` in ${r.pin}` : ''}`;
  useMeta(`${title} | yp.digital`);
  return (
    <>
      <Band title={title}><SearchBar key={params.toString()} q={q || trade} place={place} /></Band>
      <div className="wrap body">
        {fix && <p className="hint">Did you mean <Link to={searchUrl({ q: fix, place: r.place })}>{fix}</Link>?</p>}
        {r.pin && !r.area && <p className="hint">{r.place ? `${r.pin} is a ${r.place} PIN code, so this search covers all of ${r.place}.` : `We don’t know the PIN code ${r.pin} yet. Try the city name.`}</p>}
        {r.price && <p className="hint">Shops don’t list prices here yet. Please ask when you call.</p>}
        {trades.length > 0 && (
          <div className="chips"><span>Browse</span>{trades.slice(0, 5).map((t) => <Link key={t} to={ST[r.place] ? cityUrl(r.place, t) : tradeUrl(t)}>{t}{ST[r.place] ? ` in ${r.place}` : ''}</Link>)}</div>
        )}
        <Listings key={params.toString()} items={r.exact} near={r.near} nearLabel={r.nearLabel} empty={
          known ? <NoListing>{spot ? `Nothing listed for this in ${spot} yet.` : 'Nothing listed for this yet.'}</NoListing>
            : <div className="empty"><p>We don’t recognise “{r.place}” as a city or state. Check the spelling, or <Link to="/cities">choose from all cities</Link>.</p></div>
        } />
      </div>
    </>
  );
}
