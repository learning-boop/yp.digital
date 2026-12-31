import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { CITY_PHOTOS } from '../lib/cityPhotos.js';
import { ST } from '../lib/data.js';
import { cityUrl } from '../lib/links.js';
import { Icon } from './Icons.jsx';
import { deal, up } from './Promo.jsx';

// The photo cards, in order, and where each city is on the map below
const ON_MAP = { Bengaluru: [94, 246], Ahmedabad: [47, 146], Vijayawada: [122, 211], Kochi: [82, 277], Amritsar: [69, 60], Pune: [60, 191], Madurai: [99, 277], Mumbai: [50, 185], Hyderabad: [102, 202], Chennai: [119, 245], Kolkata: [194, 150], Lucknow: [125, 108] };
const CARDS = Object.keys(ON_MAP).filter((name) => CITY_PHOTOS[name]).map((name) => ({ name, photo: CITY_PHOTOS[name], file: `/images/cities/${name.toLowerCase()}` }));
// One city for each state and territory that has no photo above
const OTHERS = ['Delhi', 'Jaipur', 'Patna', 'Bhubaneswar', 'Indore', 'Guwahati', 'Gurugram', 'Ranchi', 'Raipur', 'Dehradun', 'Srinagar', 'Chandigarh', 'Shimla', 'Panaji', 'Puducherry', 'Shillong', 'Imphal', 'Agartala', 'Kohima', 'Aizawl', 'Itanagar', 'Gangtok', 'Leh', 'Port Blair', 'Daman', 'Kavaratti'].filter((name) => ST[name]);

const Pin = () => <><path fill="#fdbd00" d="M0 0C-5 -9 -17 -19 -17 -32A17 17 0 1 1 17 -32C17 -19 5 -9 0 0Z" /><circle cy="-32" r="7.500" fill="#0b0b0b" /></>;

/** India in dots. The pin stands on the city of the yellow card. */
const IndiaMap = ({ city }) => {
  const [x, y] = ON_MAP[city];
  return (
    <svg className="map" viewBox="-6 -46 296 346" aria-hidden="true">
      <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.500" cy="2.500" r="1.600" fill="#c3c3cb" /></pattern>
      <path fill="url(#dots)" d="M7 140L12 133L33 132L24 120L19 106L29 96L42 93L50 81L60 74L65 65L70 53L60 46L56 31L47 18L48 12L66 5L85 15L96 21L118 21L118 36L106 43L111 51L103 58L107 65L126 74L117 87L135 97L154 102L170 110L192 112L192 97L198 95L199 104L207 109L228 108L224 98L235 92L251 84L266 82L277 94L273 103L257 110L252 124L248 137L240 136L239 154L233 156L231 139L222 146L220 137L230 127L208 123L207 114L195 112L192 118L199 124L192 131L197 144L200 158L181 162L180 169L165 181L149 196L138 209L127 217L118 221L117 241L119 245L114 258L114 273L107 283L100 288L93 295L82 277L70 257L67 244L61 228L54 207L49 186L49 168L47 154L43 164L32 168L15 154L26 147L16 148Z" />
      {CARDS.map(({ name }) => <circle key={name} cx={ON_MAP[name][0]} cy={ON_MAP[name][1]} r="4.500" fill="#fdbd00" stroke="#0b0b0b" strokeWidth="2" />)}
      <motion.g initial={false} animate={{ x, y }} transition={{ type: 'spring', stiffness: 130, damping: 17 }}><g key={city} className="hop"><Pin /></g></motion.g>
    </svg>
  );
};

/** Every city photo in a card of its own. One card at a time is yellow: they take turns, and the card under the mouse goes first. */
export default function Cities() {
  const grid = useRef(null);
  const still = useReducedMotion();
  const inView = useInView(grid, { amount: 0.250 });
  const [on, setOn] = useState(2);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!inView || held || still) return;
    const t = setInterval(() => setOn((i) => (i + 1) % CARDS.length), 2600);
    return () => clearInterval(t);
  }, [inView, held, still]);
  const hold = (i) => { setHeld(true); setOn(i); };

  return (
    <section className="block cities">
      <div className="wrap">
        <div className="cities-top">
          <motion.svg {...up(0)} className="cities-pin" viewBox="-46 -56 92 72" aria-hidden="true"><ellipse className="ripple" cy="2" rx="42" ry="11" fill="none" stroke="#fdbd00" strokeWidth="3" /><ellipse cy="2" rx="22" ry="6" fill="#fedd7a" /><g className="bob"><Pin /></g></motion.svg>
          <motion.h2 {...up(0)}>In your city, <br />in every state<svg viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true"><motion.path fill="none" stroke="#fdbd00" strokeWidth="9" strokeLinecap="round" d="M6 17C110 5 250 3 394 12" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.900, delay: 0.350 }} /></svg></motion.h2>
          <motion.p {...up(1)}>Find trusted local businesses across India.</motion.p>
          <IndiaMap city={CARDS[on].name} />
          <Link className="cities-all" to="/cities">All cities<Icon name="next" /></Link>
        </div>

        <ul className="city-cards" ref={grid} onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
          {CARDS.map((c, i) => (
            <motion.li key={c.name} {...deal(i % 4)}>
              <Link to={cityUrl(c.name)} className={i === on ? 'on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && hold(i)} onFocus={() => hold(i)}>
                <img src={`${c.file}.webp`} srcSet={`${c.file}-small.webp 500w, ${c.file}.webp ${c.photo.width}w`} sizes={c.photo.wide ? '660px' : '400px'} alt={c.photo.place} loading="lazy" draggable="false" style={{ objectPosition: c.photo.focus }} />
                <strong>{c.name}</strong>
                <span className="go"><Icon name="next" /></span>
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className="also"><h3>And in the other states and territories</h3><ul>{OTHERS.map((name) => <li key={name}><Link to={cityUrl(name)} title={ST[name]}>{name}</Link></li>)}</ul></div>

        <details className="credits">
          <summary>Photo credits</summary>
          <ul>{Object.entries(CITY_PHOTOS).map(([city, p]) => <li key={city}><a href={p.page} target="_blank" rel="noreferrer">{p.place}, {city}</a> by {p.by}, <a href={p.licenceUrl} target="_blank" rel="noreferrer">{p.licence}</a></li>)}</ul>
          <p>Photos from Wikimedia Commons, resized and cropped to fit.</p>
        </details>
      </div>
      <img className="skyline" src="/images/skyline.webp" width="3344" height="432" alt="" loading="lazy" />
    </section>
  );
}
