import { useLayoutEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { CATS } from '../lib/data.js';
import { useDraft } from '../lib/useDraft.js';
import { Icon } from './Icons.jsx';
import { Drift } from './Motion.jsx';
import { Brush, Card, Corner, Points, up } from './Promo.jsx';

const GAINS = [['rocket', 'Get Discovered', 'Locally'], ['handshake', 'Build Trust', 'with Verified Badge'], ['chart', 'Grow Your', 'Business']];

/** The street photo. A typed name replaces FASHION on the middle shop's sign; positions are the photo's own pixels. */
function Scene({ name }) {
  const text = useRef(null);
  useLayoutEffect(() => {
    if (!text.current) return;
    text.current.setAttribute('font-size', 27);
    text.current.setAttribute('font-size', Math.min(27, (27 * 138) / (text.current.getComputedTextLength() || 1)));
  }, [name]);
  return (
    <Drift aria-hidden="true">
      <img src="/images/street.webp" alt="" width="1672" height="377" loading="lazy" draggable="false" />
      {name && (
        <svg viewBox="0 0 1672 377">
          <path d="M605 168 762 153.500V193.500L605 204z" fill="#2b2726" />
          <text ref={text} transform="translate(684 180) skewY(-4.700)" textAnchor="middle" dominantBaseline="central" fill="#fff" fontFamily="Inter,sans-serif" fontWeight="800" fontSize="27">{name}</text>
        </svg>
      )}
    </Drift>
  );
}

export default function Street() {
  const go = useNavigate();
  const [name, setName] = useDraft('owner-name', '');
  const [trade, setTrade] = useDraft('owner-trade', 'Tailors');
  return (
    <section className="promo" id="owners">
      <Corner />
      <div className="wrap">
        <div>
          <motion.p className="tagline" {...up(0)}><Icon name="shield" />Get Listed. Get Found.</motion.p>
          <motion.h2 {...up(1)}>Put your name <span className="keep">on the <Brush>street</Brush></span></motion.h2>
          <motion.p className="promo-lede" {...up(2)}>Be visible to local customers and grow your business with yp.digital.</motion.p>
          <Points items={GAINS} />
          <motion.div {...up(4)}><Link className="btn ringed" to="/add-business">Add Your Business<Icon name="next" /></Link></motion.div>
        </div>
        <Card>
          <form className="promo-box" onSubmit={(e) => { e.preventDefault(); go('/add-business#start'); }}>
            <div className="promo-head"><i><Icon name="store" /></i><div><h3>Start Your Free Listing</h3><p>Type your name and see it on the shop below</p></div></div>
            <label>Business Name<span><Icon name="store" /><input maxLength={30} autoComplete="organization" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sri Lakshmi Tailor" /></span></label>
            <label>Trade<span><Icon name="wrench" /><select value={trade} onChange={(e) => setTrade(e.target.value)}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></span></label>
            <button className="btn"><Icon name="marker" />Continue my listing<Icon name="next" /></button>
          </form>
        </Card>
      </div>
      <Scene name={name.trim()} />
    </section>
  );
}
