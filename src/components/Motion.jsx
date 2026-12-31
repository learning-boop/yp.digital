import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useLocation } from 'react-router';
import { CATS } from '../lib/data.js';
import { Glyph, glyphOf } from './Bits.jsx';

/** A number that counts up from 0 the first time it is seen */
export function Count({ n }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, n, { duration: 1.600, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setNow(Math.round(v)) });
    return () => run.stop();
  }, [seen, still, n]);
  return <span ref={ref}><span className="sr">{n}</span><span aria-hidden="true">{still ? n : now}</span></span>;
}

/** A line of text whose words rise one after another */
export const Words = ({ text, from = 0 }) => text.split(' ').map((w, i) => (
  <span key={`${w}${i}`}><motion.span className="word" initial={{ y: '0.900em', rotate: 7, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 150, damping: 15, delay: from + i * 0.090 }}>{w}</motion.span>{' '}</span>
));

const DRAWN = CATS.filter((t) => glyphOf(t) !== glyphOf()); // trades with an icon of their own

/** A black strip of trades that keeps moving, and stops under the mouse */
export function Ticker() {
  const row = DRAWN.map((t) => <span key={t}><Glyph trade={t} />{t}</span>);
  return <div className="ticker" aria-hidden="true"><div style={{ '--time': `${DRAWN.length * 3}s` }}><p>{row}</p><p>{row}</p></div></div>;
}

/** The yellow line at the top that shows how far down the page you are */
export function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

/** A yellow and black sweep across the screen when the page changes */
export function Sweep() {
  const { pathname } = useLocation();
  const first = useRef(pathname);
  if (pathname !== first.current) first.current = null;
  return first.current === null && <div key={pathname} className="sweep" aria-hidden="true"><i /><i /></div>;
}

/** A wide picture that drifts sideways while the page scrolls */
export function Drift({ children, ...rest }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['3.500%', '-3.500%']);
  return <div ref={ref} className="promo-scene" {...rest}><motion.div className="drift" style={still ? undefined : { x, scale: 1.080 }}>{children}</motion.div></div>;
}
