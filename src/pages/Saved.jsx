import { Link } from 'react-router';
import Band from '../components/Band.jsx';
import { Grid } from '../components/Listings.jsx';
import { useCircled } from '../lib/circled.js';
import { BUSINESSES } from '../lib/data.js';
import { useMeta } from '../lib/useMeta.js';

export default function Saved() {
  useMeta('Saved businesses | yp.digital');
  const items = useCircled().map((id) => BUSINESSES.find((b) => b.id === id)).filter(Boolean);
  return (
    <>
      <Band title="Saved businesses" lead="Kept in this browser only. No account needed." />
      <div className="wrap body">
        {items.length ? <><h2 className="sr">Your list</h2><Grid items={items} /></>
          : <div className="empty"><p>Nothing saved yet. Use the bookmark on any listing to keep it here and compare.</p><p><Link to="/trades">Browse all trades</Link></p></div>}
      </div>
    </>
  );
}
