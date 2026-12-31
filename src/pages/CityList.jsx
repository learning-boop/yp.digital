import { motion } from 'motion/react';
import { up } from '../components/Promo.jsx';
import { Link } from 'react-router';
import Band from '../components/Band.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { BUSINESSES, STATES } from '../lib/data.js';
import { cityUrl, searchUrl } from '../lib/links.js';
import { useMeta } from '../lib/useMeta.js';

const LISTED = new Set(BUSINESSES.map((b) => b.city));

export default function CityList() {
  useMeta('All cities and states | yp.digital', 'Browse local businesses by city across 28 states and 8 union territories of India.');
  return (
    <>
      <Band title="Every state, city by city" lead="Cities with a dot already have listings."><SearchBar /></Band>
      <div className="wrap body states">
        {Object.keys(STATES).sort().map((s) => (
          <motion.section key={s} {...up(0)}>
            <h2><Link to={searchUrl({ place: s })}>{s}</Link></h2>
            <ul>{STATES[s].map((c) => <li key={c}><Link className={LISTED.has(c) ? 'has' : ''} to={cityUrl(c)}>{c}</Link></li>)}</ul>
          </motion.section>
        ))}
      </div>
    </>
  );
}
