import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CITIES } from '../lib/data.js';
import { tradeUrl } from '../lib/links.js';
import { tradePhoto } from '../lib/photos.js';
import { matchTrades } from '../lib/search.js';
import { Icon } from './Icons.jsx';
import { Brush, pop } from './Promo.jsx';
import SearchBar from './SearchBar.jsx';

const EASE = [0.16, 1, 0.3, 1];
const up = (i) => ({ initial: { y: 30, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.800, delay: i * 0.080, ease: EASE } });
// The people who take turns in the big pin: [a or an, word in the headline, photo, icon, trade it opens]
const PEOPLE = [['an', 'electrician', 'electrician', 'bolt', 'Electricians'], ['a', 'doctor', 'doctor', 'health', 'Doctors'], ['a', 'plumber', 'plumber', 'wrench', 'Plumbers'], ['a', 'sweet shop', 'shopkeeper', 'store', 'Sweet shops']];
// The small pins: [trade, where its point stands across and down the map in %]
const PINS = [['Tailors', 8.500, 40], ['Caterers', 91.500, 36], ['Dentists', 8.500, 85], ['Florists', 91.500, 82]];
const POPULAR = ['Dentists', 'AC repair', 'Caterers', 'Tutors', 'Packers and movers'];
const BADGES = [['shield', 'Trusted Businesses'], ['bolt', 'Quick Access'], ['marker', 'Pan India Coverage'], ['headset', 'Easy Contact']];

/** The pin from the logo */
const PinShape = () => <svg viewBox="0 0 100 129" aria-hidden="true"><path fill="currentColor" d="M50 0A50 50 0 0 1 91 78.600L56 125Q50 132 44 125L9 78.600A50 50 0 0 1 50 0Z" /></svg>;

const Streets = () => (
  <svg className="streets" viewBox="0 0 1440 760" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <g fill="#fec835"><path d="M640 90H790V210H640zM1010 40H1130V150H1010zM1260 250H1440V390H1260zM600 470H720V600H600zM850 590H1010V700H850zM1180 560H1290V680H1180z" /></g>
    <g fill="none" stroke="#fedd7a" strokeLinecap="round"><path strokeWidth="22" d="M540 760C620 600 640 520 800 440S1130 330 1460 180M820 -10C850 160 940 290 930 460S1010 660 1060 780" /><path strokeWidth="10" d="M560 250H870M600 60 720 480M980 210 1450 460M1150 -10 1240 780M700 640 1440 520M1000 0 1440 90M470 420 830 700M1330 -10 1390 780" /></g>
  </svg>
);

/** The logo's pin on a street map. Four people take turns in it, with the headline and the search box following along, until someone uses the box. Searching for a trade on the map lifts its pin. */
export default function Hero() {
  const still = useReducedMotion();
  const [who, setWho] = useState(0);
  const [found, setFound] = useState([]);
  const [idle, setIdle] = useState(true);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (still || !idle || held) return;
    const t = setTimeout(() => setWho((who + 1) % PEOPLE.length), 3600);
    return () => clearTimeout(t);
  }, [who, still, idle, held]);
  const onType = ({ q }) => {
    setIdle(false);
    const trades = q.trim().length > 2 ? matchTrades(q) : [];
    setFound(trades);
    const person = PEOPLE.findIndex((p) => trades.includes(p[4]));
    if (person >= 0) setWho(person);
  };
  const [article, word, photo, icon, trade] = PEOPLE[who];
  return (
    <section className="hero">
      <div className="hero-top">
        <Streets />
        <div className="wrap hero-in">
          <div className="hero-text">
            <motion.p className="tagline" {...up(0)}><Icon name="marker" />India’s Local Business Directory</motion.p>
            <h1>
              <span className="sr">Find local businesses near you, across India</span>
              <motion.span aria-hidden="true" {...up(1)}>Need {article}<br /><span className="hero-word"><Brush key={word}><motion.span className="hero-roll" initial={still ? false : { y: 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.500, ease: EASE }}>{word}?</motion.span></Brush></span><br />Find one near you.</motion.span>
            </h1>
            <motion.p className="lede" {...up(2)}>Shops, services and professionals in {CITIES.length} cities. Call or WhatsApp them directly.</motion.p>
          </div>

          <div className="spot" onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
            <svg className="route" viewBox="0 0 100 92" aria-hidden="true"><motion.path fill="none" stroke="#0b0b0b" strokeWidth="0.700" strokeLinecap="round" strokeDasharray="0.100 1.900" d="M8.500 78C18 91 36 93 50 82S78 64 91.500 75M50 82C32 80 20 58 8.500 37M50 82C68 80 80 56 91.500 33" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.200, duration: 0.800 }} /></svg>
            {PINS.map(([name, x, y], i) => (
              <span key={name} className="small-pin" style={{ left: `${x}%`, top: `${y}%`, '--i': i }}>
                <motion.span initial={{ y: -260, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 190, damping: 13, delay: 0.700 + i * 0.160 }}>
                  <Link to={tradeUrl(name)} className={found.includes(name) ? 'on' : ''}><PinShape /><img src={`${tradePhoto(name)}-small.webp`} alt="" draggable="false" /><b>{name}</b></Link>
                </motion.span>
              </span>
            ))}
            <motion.div className="big-pin" initial={{ y: -420, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 13, delay: 0.200 }}>
              <span className="ground" key={`ground ${who}`} aria-hidden="true"><i /><i /></span>
              <div className="jump" key={who}>
                <PinShape />
                <div className="face">
                  <AnimatePresence initial={false}>
                    <motion.img key={photo} src={`/images/callers/${photo}.webp`} alt={`${word[0].toUpperCase()}${word.slice(1)}, smiling`} draggable="false" initial={{ scale: 1.250, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.700, ease: EASE }} />
                  </AnimatePresence>
                </div>
                <Link className="face-tag" to={tradeUrl(trade)}><i><Icon name={icon} /></i>{trade}<Icon name="next" /></Link>
              </div>
            </motion.div>
          </div>
        </div>
        <svg className="hero-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path fill="#fedd7a" d="M0 70C420 130 900 90 1440 10V121H0z" /><path fill="#fff" d="M0 88C440 142 940 106 1440 30V121H0z" /></svg>
      </div>

      <motion.div className="counter wrap" {...up(3)} onFocus={() => setIdle(false)}>
        <SearchBar cta="Search" onType={onType} hint={idle ? `Search for ${word}` : undefined} />
        <p><b>Popular</b>{POPULAR.map((t, i) => <motion.span key={t} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.800 + i * 0.090 }}><Link to={tradeUrl(t)}>{t}</Link></motion.span>)}</p>
      </motion.div>
      <ul className="badges wrap">{BADGES.map(([name, t], i) => <li key={t}><motion.i {...pop(i)}><Icon name={name} /></motion.i>{t}</li>)}</ul>
    </section>
  );
}
