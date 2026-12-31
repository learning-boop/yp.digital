import { Link, useParams } from 'react-router';
import Band from '../components/Band.jsx';
import { Glyph } from '../components/Bits.jsx';
import { Listings, NoListing } from '../components/Listings.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { BUSINESSES } from '../lib/data.js';
import { cityUrl, tradeFromSlug } from '../lib/links.js';
import { useMeta } from '../lib/useMeta.js';
import NotFound from './NotFound.jsx';

export default function Trade() {
  const trade = tradeFromSlug(useParams().trade);
  useMeta(trade ? `${trade} across India | yp.digital` : 'Page not found | yp.digital', trade && `Find ${trade.toLowerCase()} across India. See opening hours and checks, then call or WhatsApp them directly.`);
  if (!trade) return <NotFound />;
  const items = BUSINESSES.filter((b) => b.trade === trade).sort((a, b) => b.featured - a.featured);
  const cities = [...new Set(items.map((b) => b.city))].sort();
  return (
    <>
      <Band crumbs={[['All trades', '/trades']]} title={trade} art={<Glyph trade={trade} />}><SearchBar key={trade} q={trade} /></Band>
      <div className="wrap body">
        {cities.length > 1 && <div className="chips"><span>By city</span>{cities.map((c) => <Link key={c} to={cityUrl(c, trade)}>{c}</Link>)}</div>}
        <Listings key={trade} items={items} empty={<NoListing>No {trade.toLowerCase()} are listed yet.</NoListing>} />
      </div>
    </>
  );
}
