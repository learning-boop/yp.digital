import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { tradeUrl } from '../lib/links.js';
import { matchTrades } from '../lib/search.js';
import HeroRows from './HeroRows.jsx';
import { Icon } from './Icons.jsx';
import { Words } from './Motion.jsx';
import { Brush, pop } from './Promo.jsx';
import SearchBar from './SearchBar.jsx';

const EASE = [0.16, 1, 0.3, 1];
const up = (i) => ({ initial: { y: 30, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.800, delay: i * 0.080, ease: EASE } });
// [name tag, icon, trade it opens, top of the person's head across and down the photo in %]
const PEOPLE = [['Electrician', 'bolt', 'Electricians', 20.700, 14], ['Doctor', 'health', 'Doctors', 40.900, 12.500], ['Sweet shop', 'store', 'Sweet shops', 61, 8.300], ['Plumber', 'wrench', 'Plumbers', 86.500, 18.600]];
const POPULAR = ['Dentists', 'AC repair', 'Caterers', 'Tutors', 'Packers and movers'];
const BADGES = [['shield', 'Trusted Businesses'], ['bolt', 'Quick Access'], ['marker', 'Pan India Coverage'], ['headset', 'Easy Contact']];

/** Types each person's trade into the empty search box, one after another. `done` is the person whose trade is fully typed. */
function useTyping(on) {
  const [[who, letters], set] = useState([0, 0]);
  const word = PEOPLE[who][0].toLowerCase();
  const full = letters >= word.length;
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => set(full ? [(who + 1) % PEOPLE.length, 0] : [who, letters + 1]), full ? 2200 : letters ? 95 : 600);
    return () => clearTimeout(t);
  }, [on, who, letters, full]);
  return { text: `Search for ${word.slice(0, letters)}`, done: on && full ? PEOPLE[who][2] : null };
}

/** Four people behind a search counter. Searching for one of their trades lights up that person's name tag. */
export default function Hero() {
  const [found, setFound] = useState([]);
  const [idle, setIdle] = useState(true); // the box types by itself until someone uses it
  const typing = useTyping(!useReducedMotion() && idle);
  const onType = ({ q }) => { setIdle(false); setFound(q.trim().length > 2 ? matchTrades(q) : []); };
  return (
    <section className="hero">
      <div className="hero-top">
        <div className="wrap">
          <motion.p className="tagline" {...up(0)}><Icon name="marker" />India’s Local Business Directory</motion.p>
          <motion.h1><Words text="Discover the best local businesses" from={0.150} /><Brush>across India</Brush></motion.h1>
          <motion.p className="lede" {...up(2)}>Find trusted services, shops and professionals near you.</motion.p>
        </div>
        <div className="people">
          <motion.img src="/images/hero-people.webp" srcSet="/images/hero-people-small.webp 942w, /images/hero-people.webp 1884w" sizes="(max-width: 900px) 100vw, 58vw" width="1884" height="1380" alt="An electrician, a doctor, a shopkeeper and a plumber, smiling" fetchPriority="high" draggable="false" initial={{ y: 130, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.200, delay: 0.150, ease: EASE }} />
          {PEOPLE.map(([name, icon, trade, x, y], i) => (
            <span key={name} className="who" style={{ left: `${x}%`, top: `${y}%`, '--i': i }}>
              <motion.span initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.700 + i * 0.130 }}>
                <Link to={tradeUrl(trade)} aria-label={`See ${trade.toLowerCase()}`} className={found.includes(trade) || typing.done === trade ? 'on' : ''}><Icon name={icon} /><b>{name}</b></Link>
              </motion.span>
            </span>
          ))}
        </div>
      </div>
      <motion.div className="counter wrap" {...up(3)} onFocus={() => setIdle(false)}>
        <SearchBar cta="Search" onType={onType} hint={idle && typing.text.length > 11 ? typing.text : undefined} />
        <p><b>Popular</b>{POPULAR.map((t, i) => <motion.span key={t} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.800 + i * 0.090 }}><Link to={tradeUrl(t)}>{t}</Link></motion.span>)}</p>
      </motion.div>
      <HeroRows />
      <ul className="badges wrap">{BADGES.map(([icon, t], i) => <li key={t}><motion.span {...pop(i)}><Icon name={icon} /></motion.span>{t}</li>)}</ul>
      <svg className="wave" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path fill="#fedd7a" d="M0 96C360 170 820 120 1440 0V260H0z" /><path fill="#fdbd00" d="M0 122C400 186 860 142 1440 34V260H0z" /></svg>
    </section>
  );
}
