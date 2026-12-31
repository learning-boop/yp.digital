import { Link, useParams } from 'react-router';
import Band from '../components/Band.jsx';
import { Listings, NoListing } from '../components/Listings.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { CATEGORIES } from '../lib/categories.js';
import { tradeUrl } from '../lib/links.js';
import { useMeta } from '../lib/useMeta.js';
import NotFound from './NotFound.jsx';

export default function Category() {
  const { category } = useParams();
  const c = CATEGORIES.find((x) => x.slug === category);
  useMeta(c ? `${c.name} across India | yp.digital` : 'Page not found | yp.digital');
  if (!c) return <NotFound />;
  return (
    <>
      <Band crumbs={[['All trades', '/trades']]} title={c.name}><SearchBar /></Band>
      <div className="wrap body">
        <div className="chips"><span>Browse</span>{c.trades.map((t) => <Link key={t} to={tradeUrl(t)}>{t}</Link>)}</div>
        <Listings key={category} items={c.items} empty={<NoListing>Nothing listed here yet.</NoListing>} />
      </div>
    </>
  );
}
