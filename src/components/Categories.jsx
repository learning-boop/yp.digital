import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { CATEGORIES } from '../lib/categories.js';
import { CATS } from '../lib/data.js';
import { tradeUrl } from '../lib/links.js';
import { tradePhoto } from '../lib/photos.js';
import { Icon } from './Icons.jsx';
import Photo from './Photo.jsx';
import { Count } from './Motion.jsx';
import { Brush, up } from './Promo.jsx';

const rise = (i) => ({ initial: { y: 160, opacity: 0 }, whileInView: { y: 0, opacity: 1 }, viewport: { once: true, amount: 0.100 }, transition: { type: 'spring', stiffness: 90, damping: 15, delay: i * 0.070 } });
/** Trades with listings come first */
const DOORS = CATEGORIES.map((c) => ({ ...c, trades: [...c.trades].sort((a, b) => c.items.some((x) => x.trade === b) - c.items.some((x) => x.trade === a)) }));

/** Seven photo doors: one is open and shows its trades. Pointing at a door, or tapping it, opens it. The last one leads to every trade. */
export default function Categories() {
  const [open, setOpen] = useState(0);
  const wait = useRef();
  const leave = () => clearTimeout(wait.current);
  const point = (e, i) => { leave(); if (e.pointerType === 'mouse') wait.current = setTimeout(() => setOpen(i), 110); };
  // On phones the doors above close and pull this one up, so follow it
  const tap = (e, i) => { const li = e.currentTarget.parentElement; setOpen(i); setTimeout(() => li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 780); };
  return (
    <section className="cats wrap">
      <div className="cats-top">
        <motion.h2 {...up(0)}>Explore Popular <Brush>Categories</Brush></motion.h2>
        <motion.p {...up(1)}>Open one to see its trades, then call the business you like.</motion.p>
      </div>
      <ul className="doors">
        {DOORS.map((c, i) => (
          <motion.li key={c.slug} className={i === open ? 'open' : ''} {...rise(i)} onPointerEnter={(e) => point(e, i)} onPointerLeave={leave}>
            <span className="door-photo"><Photo file={`/images/trades/${c.photo}`} trade={c.trades[0]} sizes="(max-width: 1100px) 94vw, 52vw" /></span>
            <button aria-expanded={i === open} aria-controls={`door-${c.slug}`} onClick={(e) => tap(e, i)}><i><Icon name={c.icon} /></i><span>{c.name}</span></button>
            <div className="door-in" id={`door-${c.slug}`}>
              <h3><Link to={`/category/${c.slug}`}>{c.name}</Link></h3>
              <div className="door-trades">{c.trades.map((t) => <Link key={t} to={tradeUrl(t)}><span><Photo file={tradePhoto(t)} trade={t} sizes="44px" /></span>{t}</Link>)}</div>
              <Link className="btn" to={`/category/${c.slug}`}>See {c.items.length} {c.items.length === 1 ? 'listing' : 'listings'}<Icon name="next" /></Link>
            </div>
          </motion.li>
        ))}
        <motion.li className="door-all" {...rise(7)}><Link to="/trades"><strong><Count n={CATS.length} /></strong><span>See all trades</span><Icon name="next" /></Link></motion.li>
      </ul>
    </section>
  );
}
