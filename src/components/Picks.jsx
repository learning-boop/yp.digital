import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useDragControls, useInView } from 'motion/react';
import { BUSINESSES } from '../lib/data.js';
import { businessUrl, callUrl, whatsappUrl } from '../lib/links.js';
import { photoOf } from '../lib/photos.js';
import { Glyph } from './Bits.jsx';
import { Icon } from './Icons.jsx';
import { Checks, Open, SaveButton } from './Listings.jsx';
import Photo from './Photo.jsx';
import { Brush, pop, up } from './Promo.jsx';

// Your approved shops come first, newest first. These samples fill the deck until there are six.
const SAMPLES = ['godavari-caterers', 'teakline-interiors', 'coolcare-ac-services', 'bright-smile-dental-care', 'safeshift-packers', 'sabarmati-sweets'];
const PICKS = [...BUSINESSES.filter((b) => b.real), ...SAMPLES.map((id) => BUSINESSES.find((b) => b.id === id)).filter(Boolean)].slice(0, 6);
const N = PICKS.length;
/** How many places card i is from the middle one: minus is left, plus is right */
const place = (i, on) => { const d = (i - on + N) % N; return d > N / 2 ? d - N : d; };
const X = [0, 76, 134, 170], SIZE = [1, 0.840, 0.700, 0.600];

/** A deck of business cards: the middle one is ready to call, the others wait at its sides. Arrows, photos, a tap or a swipe bring the next one. */
export default function Picks() {
  const [{ on, was }, setDeck] = useState({ on: 0, was: 0 });
  const [auto, setAuto] = useState(true); // on wide screens it moves on by itself until someone chooses
  const box = useRef(null);
  const swiped = useRef(false);
  const drag = useDragControls();
  const inView = useInView(box, { amount: 0.500 });
  const seen = useInView(box, { once: true, amount: 0.300 });
  const show = (i) => setDeck((d) => ({ on: (i + N) % N, was: d.on }));
  const choose = (i) => { setAuto(false); show(i); };
  return (
    <section className="picks">
      <svg className="picks-edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#fedd7a" d="M0 40C420 110 900 70 1440 0V91H0z" /><path fill="#fdbd00" d="M0 62C440 124 940 88 1440 22V91H0z" /></svg>
      <div className="wrap picks-top">
        <motion.h2 {...up(0)}>Good places <Brush>to start</Brush></motion.h2>
        <motion.p {...up(1)}>Six businesses to begin with. Call one now, or save it for later.</motion.p>
      </div>
      <div className="deck" ref={box}>
        <div className="sun" aria-hidden="true" />
        <motion.ul
          drag="x" dragListener={false} dragControls={drag} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.250}
          onPointerDown={(e) => { swiped.current = false; if (e.pointerType === 'touch') drag.start(e); }}
          onDragEnd={(_, { offset }) => { if (Math.abs(offset.x) > 45) { swiped.current = true; choose(on - Math.sign(offset.x)); } }}
          onClickCapture={(e) => { if (swiped.current) { e.preventDefault(); e.stopPropagation(); swiped.current = false; } }}
        >
          {PICKS.map((b, i) => {
            const d = place(i, on), before = place(i, was), far = Math.abs(d);
            const dir = far === N / 2 ? Math.sign(before) || 1 : Math.sign(d); // the hidden card stays on the side it left from
            const jump = Math.abs(before) === N / 2; // and comes back from the side it is needed on
            return (
              <motion.li
                key={b.id} className={d ? '' : 'on'} style={{ zIndex: 9 - far }} initial={false}
                animate={seen ? { x: `${dir * X[far]}%`, scale: SIZE[far], rotateY: dir * far * -11, rotate: dir * far * 2.200, opacity: far === N / 2 ? 0 : 1 } : { x: '0%', scale: 0.800, rotateY: 0, rotate: d * 5, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 85, damping: 16, ...(jump && { x: { duration: 0 } }), opacity: { duration: 0.300 } }}
              >
                <article className="pick" inert={d !== 0}>
                  <div className="pick-photo"><Photo file={photoOf(b)} trade={b.trade} sizes="440px" /><SaveButton b={b} /><i><Glyph trade={b.trade} /></i></div>
                  <div className="pick-info">
                    <p className="tagline">{b.trade}</p>
                    <h3><Link to={businessUrl(b)}>{b.name}</Link></h3>
                    <p className="pick-place"><Icon name="marker" />{b.area}, {b.city}</p>
                    <p className="pick-about">{b.about}</p>
                    <Open b={b} />
                    <Checks b={b} />
                    <div className="pick-do">
                      <a className="btn" href={callUrl(b)} aria-label={`Call ${b.name} on ${b.phone}`}><Icon name="phone" fill />{b.phone}</a>
                      <a className="btn line" href={whatsappUrl(b)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${b.name}`}><Icon name="chat" />WhatsApp</a>
                    </div>
                  </div>
                </article>
                {d !== 0 && <button type="button" className="pick-pull" tabIndex={-1} aria-hidden="true" onClick={() => choose(i)} />}
              </motion.li>
            );
          })}
        </motion.ul>
        <div className="wrap deck-nav">
          <button type="button" className="round" aria-label="Previous place" onClick={() => choose(on - 1)}><Icon name="next" /></button>
          <ul aria-label="Choose a place">
            {PICKS.map((b, i) => (
              <motion.li key={b.id} {...pop(i * 0.500)}>
                <button type="button" aria-pressed={i === on} aria-label={`${b.name}, ${b.trade}`} onClick={() => choose(i)}>
                  <span><Photo file={photoOf(b)} trade={b.trade} sizes="60px" /></span><b>{b.trade}</b>
                  {auto && inView && i === on && <span className="pick-time" onAnimationEnd={() => show(on + 1)} />}
                </button>
              </motion.li>
            ))}
          </ul>
          <button type="button" className="round" aria-label="Next place" onClick={() => choose(on + 1)}><Icon name="next" /></button>
        </div>
        <p className="deck-more"><Link className="more" to="/trades">See all trades<Icon name="arrow" /></Link></p>
        <p className="sr" role="status">{!auto && `Showing ${PICKS[on].name}`}</p>
      </div>
    </section>
  );
}
