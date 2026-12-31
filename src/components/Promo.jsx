import { motion } from 'motion/react';
import { Icon } from './Icons.jsx';

// Pieces shared by "Know who you're calling" and "Put your name on the street"
const EASE = [0.16, 1, 0.3, 1];
const BRUSH = ['M20 13H326', 'M8 29H342', 'M15 45H334', 'M5 61H346', 'M24 76H322'];
const draw = (delay) => ({ initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true }, transition: { duration: 0.500, delay, ease: 'easeOut' } });
const SPRING = { type: 'spring', stiffness: 110, damping: 15 };
export const up = (i) => ({ initial: { y: 70, opacity: 0 }, whileInView: { y: 0, opacity: 1 }, viewport: { once: true }, transition: { duration: 0.900, delay: i * 0.100, ease: EASE } });
/** Cards that spring up with a tilt, one after another */
export const deal = (i) => ({ initial: { y: 110, rotate: i % 2 ? 5 : -5, scale: 0.900, opacity: 0 }, whileInView: { y: 0, rotate: 0, scale: 1, opacity: 1 }, viewport: { once: true }, transition: { ...SPRING, delay: i * 0.110 } });
/** Slides in from the side: minus is left, plus is right */
export const side = (x, i = 0) => ({ initial: { x, opacity: 0 }, whileInView: { x: 0, opacity: 1 }, viewport: { once: true }, transition: { ...SPRING, delay: i * 0.090 } });
/** Round icons that spin and pop into place */
export const pop = (i = 0) => ({ initial: { scale: 0, rotate: -160 }, whileInView: { scale: 1, rotate: 0 }, viewport: { once: true }, transition: { type: 'spring', stiffness: 200, damping: 13, delay: 0.250 + i * 0.130 } });

const Rays = ({ className, d }) => <svg className={`rays ${className}`} viewBox="0 0 80 70" aria-hidden="true">{d.map((p, i) => <motion.path key={p} d={p} {...draw(0.700 + i * 0.100)} />)}</svg>;

/** A word on a yellow brush stroke */
export const Brush = ({ children }) => (
  <span className="brush">
    <svg viewBox="0 0 350 90" preserveAspectRatio="none" aria-hidden="true">{BRUSH.map((d, i) => <motion.path key={d} d={d} {...draw(0.350 + i * 0.070)} />)}</svg>{children}
    <Rays className="by-word" d={['M10 34 32 10', 'M20 54 58 46']} />
  </span>
);

export const Corner = () => <svg className="promo-corner" viewBox="0 0 125 70" aria-hidden="true"><path fill="#fedd7a" d="M0 0H125C75 8 25 32 0 70z" /><path fill="#fdbd00" d="M0 0H100C58 8 20 26 0 56z" /></svg>;

/** Three round icons, each with two short lines of text */
export const Points = ({ items }) => <motion.ul className="points" {...up(3)}>{items.map(([icon, a, b], i) => <li key={icon}><motion.i {...pop(i)}><Icon name={icon} fill={icon === 'phone'} /></motion.i><span>{a}<br />{b}</span></li>)}</motion.ul>;

/** The white card with yellow shapes behind it */
export const Card = ({ children }) => (
  <motion.div className="promo-card" initial={{ x: 120, rotate: 5, opacity: 0 }} whileInView={{ x: 0, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ ...SPRING, delay: 0.150 }}>
    <Rays className="left" d={['M34 6 52 30', 'M10 26 44 44', 'M12 58 44 58']} />
    <Rays className="right" d={['M18 6 10 36', 'M52 12 28 42', 'M72 44 38 58']} />
    {children}
  </motion.div>
);
