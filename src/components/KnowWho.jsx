import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESSES } from '../lib/data.js';
import { businessUrl } from '../lib/links.js';
import { Icon } from './Icons.jsx';
import { CHECKS } from './Listings.jsx';
import { Brush, side, up } from './Promo.jsx';

// The four people in the photos, and the listing each one shows. The last has checks missing, on purpose.
const CALLERS = [['electrician', 'voltline-electric'], ['doctor', 'ganga-path-clinic'], ['shopkeeper', 'sabarmati-sweets'], ['plumber', 'ganga-pipe-works']]
  .map(([who, id]) => ({ who, photo: `/images/callers/${who}.webp`, b: BUSINESSES.find((x) => x.id === id) })).filter((c) => c.b);
const ICONS = ['phone', 'marker', 'shield'];

/** A ringing phone. Choosing a person changes who is being called and which checks stand around the phone. */
export default function KnowWho() {
  const [on, setOn] = useState(0);
  const { who, photo, b } = CALLERS[on];
  const passed = b.checks.filter(Boolean).length;
  return (
    <section className="know" id="how">
      <svg className="know-edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#fdbd00" d="M0 0H1440V20C1000 96 480 90 0 34z" /></svg>
      <div className="wrap">
        <div>
          <motion.p className="tagline" {...up(0)}><Icon name="shield" />Verified Business Directory</motion.p>
          <motion.h2 {...up(1)}>Know who <span className="keep">you’re <Brush>calling</Brush></span></motion.h2>
          <motion.p className="promo-lede" {...up(2)}>Check the phone, address and registration before you connect. If a check is missing, the listing says so.</motion.p>
          <div className="lines" role="group" aria-labelledby="try-call">
            <h3 id="try-call">Try a call</h3>
            <ul>{CALLERS.map((c, i) => (
              <motion.li key={c.who} {...side(-70, i)}>
                <button type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
                  <img src={c.photo} alt="" width="560" height="560" loading="lazy" draggable="false" />
                  <span><strong>{c.b.name}</strong>{c.b.trade}</span>
                </button>
              </motion.li>
            ))}</ul>
          </div>
        </div>

        <div className="stage">
          <motion.div className="handset" initial={{ y: 160, rotate: 14, opacity: 0 }} whileInView={{ y: 0, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 80, damping: 13 }}>
            <div className="shake" key={who}>
              <div className="screen">
                <AnimatePresence initial={false}>
                  <motion.img key={who} src={photo} alt={`A smiling ${who}`} width="560" height="560" draggable="false" initial={{ opacity: 0, scale: 1.200 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.500 }} />
                </AnimatePresence>
                <p className="ring"><Icon name="phone" fill />Calling…</p>
                <div className="caller">
                  <h3>{b.name}</h3>
                  <p>{b.trade} in {b.city}</p>
                  <div>
                    <button type="button" onClick={() => setOn((on + 1) % CALLERS.length)}><i><Icon name="next" /></i>Try another</button>
                    <Link to={businessUrl(b)}><i><Icon name="phone" fill /></i>See listing</Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <ul className="proofs">{CHECKS.map((c, i) => (
            <motion.li key={`${who}-${c}`} className={b.checks[i] ? 'yes' : 'no'} initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.250 + i * 0.220 }}>
              <i><Icon name={ICONS[i]} /></i><span><strong>{c}</strong>{b.checks[i] ? 'Checked' : 'Not checked yet'}</span><Icon name={b.checks[i] ? 'check' : 'dash'} />
            </motion.li>
          ))}</ul>
          <p className="sr" role="status">{b.name}: {passed} of 3 checks passed</p>
        </div>
      </div>
    </section>
  );
}
