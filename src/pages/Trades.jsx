import { motion } from 'motion/react';
import { up } from '../components/Promo.jsx';
import { Link } from 'react-router';
import Band from '../components/Band.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { BUSINESSES, CATS } from '../lib/data.js';
import { tradeUrl } from '../lib/links.js';
import { useMeta } from '../lib/useMeta.js';

const GROUPS = Object.entries(Object.groupBy ? Object.groupBy(CATS, (c) => c[0]) : CATS.reduce((g, c) => ({ ...g, [c[0]]: [...(g[c[0]] || []), c] }), {}));
const count = (t) => BUSINESSES.filter((b) => b.trade === t).length;

export default function Trades() {
  useMeta('All trades from A to Z | yp.digital', 'Browse every trade in the yp.digital directory, from AC repair to yoga classes.');
  return (
    <>
      <Band title="Every trade, A to Z"><SearchBar /></Band>
      <div className="wrap body atoz">
        {GROUPS.map(([l, list]) => (
          <motion.section key={l} {...up(0)}>
            <h2>{l}</h2>
            <ul>{list.map((t) => <li key={t}><Link to={tradeUrl(t)}>{t}<span>{count(t) || 'None yet'}</span></Link></li>)}</ul>
          </motion.section>
        ))}
      </div>
    </>
  );
}
