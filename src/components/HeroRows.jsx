import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { BUSINESSES } from '../lib/data.js';
import { businessUrl } from '../lib/links.js';
import { photoOf } from '../lib/photos.js';
import { Icon } from './Icons.jsx';
import Photo from './Photo.jsx';

// Samples that fill a box until it has four real shops of its own
const POPULAR = ['godavari-caterers', 'teakline-interiors', 'coolcare-ac-services', 'bright-smile-dental-care', 'safeshift-packers', 'sabarmati-sweets', 'speedway-car-garage', 'movewell-physiotherapy'];
const RECENT = ['sri-durga-tailors', 'candid-pelli-studio', 'kalinga-solar', 'dal-view-houseboats', 'stepup-maths-tuition', 'sector-17-opticals', 'brahmaputra-travels', 'gomti-legal-chambers'];
const ROW = 60, SHOWN = 2; // height of one shop, and how many show at once. The height is also in styles.css
const EVERY = 2800; // milliseconds between steps

const real = BUSINESSES.filter((b) => b.real); // newest first
const fill = (shops, samples) => (shops.length >= 4 ? shops.slice(0, 12) : [...shops, ...samples.map((id) => BUSINESSES.find((b) => b.id === id)).filter(Boolean)].slice(0, 8));
const BOXES = [
  ['Popular shops', 'chart', fill(real.filter((b) => b.popular), POPULAR), 0],
  ['Recently added', 'clock', fill(real, RECENT), EVERY / 2],
];

const Shop = ({ b }) => (
  <Link to={businessUrl(b)}>
    <i><Photo file={photoOf(b)} trade={b.trade} sizes="60px" /></i>
    <span><b>{b.name}</b>{b.trade} in {b.city}</span>
    <Icon name="next" />
  </Link>
);

/** One box. Its shops roll upwards one at a time: the top one leaves as the next one comes in below. */
function Box({ label, icon, list, wait }) {
  const box = useRef(null);
  const still = useReducedMotion();
  const seen = useInView(box);
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false); // someone is pointing at it or has tabbed into it
  const go = seen && !still && !paused && !held;
  useEffect(() => {
    if (!go) return;
    let timer;
    const start = setTimeout(() => { timer = setInterval(() => { if (!document.hidden) setTop((n) => n + 1); }, EVERY); }, wait);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, [go, wait]);
  return (
    <section ref={box} className="roll" aria-label={label}>
      <h2><Icon name={icon} />{label}</h2>
      {!still && <button type="button" aria-label={`${paused ? 'Play' : 'Pause'} ${label.toLowerCase()}`} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} /></button>}
      <ul onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true); }} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        {still ? list.map((b) => <li key={b.id}><Shop b={b} /></li>) : (
          <AnimatePresence initial={false}>
            {Array.from({ length: SHOWN }, (_, i) => top + i).map((n) => (
              <motion.li key={n} className="rolling" initial={{ y: SHOWN * ROW, opacity: 0, scale: 0.9 }} animate={{ y: (n - top) * ROW, opacity: 1, scale: 1 }} exit={{ y: -ROW, opacity: 0, scale: 0.9 }} transition={{ type: 'spring', stiffness: 130, damping: 19 }}><Shop b={list[n % list.length]} /></motion.li>
            ))}
          </AnimatePresence>
        )}
      </ul>
    </section>
  );
}

/** Popular and recently added shops, side by side under the search box */
export default function HeroRows() {
  return <div className="rows wrap">{BOXES.map(([label, icon, list, wait]) => <Box key={label} {...{ label, icon, list, wait }} />)}</div>;
}
