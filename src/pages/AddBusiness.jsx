import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Icon } from '../components/Icons.jsx';
import ListingForm from '../components/ListingForm.jsx';
import { Checks, Open } from '../components/Listings.jsx';
import Photo from '../components/Photo.jsx';
import { Brush, deal, pop, up } from '../components/Promo.jsx';
import { BUSINESSES } from '../lib/data.js';
import { DAYS, clock } from '../lib/hours.js';
import { businessUrl } from '../lib/links.js';
import { photoOf } from '../lib/photos.js';
import { useMeta } from '../lib/useMeta.js';

const shop = (id) => BUSINESSES.find((b) => b.id === id) || BUSINESSES[0];
const TAILOR = shop('sri-durga-tailors');
// [tab, icon, heading, sample shop, what a customer might search for]
const KINDS = [
  ['Shops', 'store', 'Bring people to your shop', shop('sabarmati-sweets'), 'Sweet shop in Ahmedabad'],
  ['Services', 'wrench', 'Get calls for your work', shop('coolcare-ac-services'), 'AC repair near Benz Circle'],
  ['Food', 'food', 'Fill your order book', shop('godavari-caterers'), 'Caterers in Vijayawada'],
];
const HOW = [
  ['Create', 'Tell us your name, trade, number and area. Add photos if you have them.'],
  ['Get checked', 'We look at your details before your listing goes on the site.'],
  ['Get calls', 'Customers find you by trade and area, then call or WhatsApp you directly.'],
];
const ASKED = [
  ['Is a listing free?', 'Yes. A basic listing is free and stays free.'],
  ['When will my business appear?', 'After we check your details and approve them. It does not appear straight away.'],
  ['Can I add my own photos?', 'Yes, up to five. We check them before they go on the site. If you add none, your listing shows a stock photo for your trade.'],
  ['Do I need a website?', 'No. Your listing is a page of its own, with an address you can share.'],
  ['Who can see my mobile number?', 'Everyone who opens your listing, because customers use it to call or WhatsApp you. Give the number you use for business.'],
  ['What are the phone, address and registration checks?', 'Each listing shows which of the three have been checked. If one is missing, the listing says so.'],
];

const Start = ({ className = 'btn', children }) => <Link className={className} to="#start" onClick={() => document.getElementById('start')?.focus({ preventScroll: true })}>{children}</Link>;

/** A wide row of coloured cards that slides with the arrows or a swipe */
function Reasons() {
  const row = useRef(null);
  const goal = useRef(null); // the card we are sliding to, so quick clicks each count
  const move = (way) => {
    const cards = [...row.current.children];
    const spot = (c) => c.offsetLeft - cards[0].offsetLeft;
    const now = goal.current ?? cards.reduce((best, c, i) => (Math.abs(spot(c) - row.current.scrollLeft) < Math.abs(spot(cards[best]) - row.current.scrollLeft) ? i : best), 0);
    goal.current = Math.min(cards.length - 1, Math.max(0, now + way));
    row.current.scrollTo({ left: spot(cards[goal.current]), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <>
      <ul className="lp-row" ref={row} onScrollEnd={() => { goal.current = null; }} onPointerDown={() => { goal.current = null; }} tabIndex={0} aria-label="What your listing shows">
        <li className="sun-yellow"><div><h3>Show what you do</h3><p>Your photos, your services and a few words about your work, all on a page of your own.</p></div>
          <div className="lp-mock" aria-hidden="true"><div className="lp-photo"><Photo file={photoOf(TAILOR)} trade={TAILOR.trade} sizes="420px" /></div><strong>{TAILOR.name}</strong><ul className="lp-tags">{TAILOR.services.map((s) => <li key={s}>{s}</li>)}</ul></div></li>
        <li className="soft"><div><h3>Build trust with checks</h3><p>People see whether your phone, address and registration have been checked, before they call.</p></div>
          <div className="lp-mock lp-ticks" aria-hidden="true">{[['phone', 'Phone'], ['marker', 'Address'], ['shield', 'Registration']].map(([icon, t]) => <p key={t}><i><Icon name={icon} /></i><strong>{t}</strong><Icon name="check" /></p>)}</div></li>
        <li className="dark"><div><h3>Always say when you’re open</h3><p>Your hours and weekly off are clear, so nobody makes a trip to a closed shop.</p></div>
          <div className="lp-mock lp-week" aria-hidden="true">{[1, 2, 3, 4, 5, 6, 0].map((d) => <p key={d}><strong>{DAYS[d]}</strong><span>{d === TAILOR.closedDay ? 'Closed' : `${clock(TAILOR.open)} to ${clock(TAILOR.close)}`}</span></p>)}</div></li>
      </ul>
      <div className="wrap lp-arrows"><button type="button" className="round" aria-label="Back" onClick={() => move(-1)}><Icon name="next" /></button><button type="button" className="round" aria-label="More" onClick={() => move(1)}><Icon name="next" /></button></div>
    </>
  );
}

export default function AddBusiness() {
  useMeta('List your business free | yp.digital', 'List your business on yp.digital. A basic listing is free and stays free.');
  const [kind, setKind] = useState(0);
  const [, , heading, b, search] = KINDS[kind];
  return (
    <div className="lp">
      <section className="lp-top wrap">
        <motion.h1 {...up(0)}>Stand out in your city with a <Brush>free listing</Brush></motion.h1>
        <motion.p className="lp-lede" {...up(1)}>Get a page of your own on yp.digital. Show your work, your hours and your number, so people near you can call.</motion.p>
        <motion.div {...up(2)}><Start>List my business<Icon name="next" /></Start></motion.div>
        <motion.div className="lp-hero" initial={{ y: 120, scale: 0.940, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ duration: 1.100, delay: 0.200, ease: [0.16, 1, 0.3, 1] }}>
          <div className="lp-big"><Photo file="/images/trades/florists-1" trade="Florists" sizes="(max-width: 1100px) 92vw, 1100px" eager /></div>
          <motion.p className="lp-float ask" aria-hidden="true" initial={{ x: -80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.900 }}><Icon name="search" />Flower shop near me</motion.p>
          <motion.div className="lp-float found" aria-hidden="true" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 1.300 }}><i><Icon name="store" /></i><div><strong>Your shop here</strong><span>Florists in your area</span></div><b><Icon name="phone" fill /></b><b><Icon name="chat" /></b></motion.div>
        </motion.div>
      </section>

      <section className="lp-why">
        <div className="wrap lp-mid"><motion.h2 {...up(0)}>Easily connect with <Brush>customers</Brush></motion.h2><motion.p {...up(1)}>Be found when people nearby look for a business just like yours.</motion.p></div>
        <Reasons />
      </section>

      <section className="lp-dark">
        <div className="wrap">
          <div className="lp-tabs" role="group" aria-label="Kind of business">{KINDS.map(([name, icon], i) => <button key={name} type="button" aria-pressed={i === kind} onClick={() => setKind(i)}><Icon name={icon} />{name}</button>)}</div>
          <motion.h2 key={heading} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.500 }}>{heading}</motion.h2>
          <Link className="btn" to={businessUrl(b)}>See a sample page<Icon name="next" /></Link>
          <ul className="lp-three">
            <motion.li {...deal(0)}><h3>Get found for what you do</h3><p>People search by trade, city, area or PIN code, in English or Telugu.</p><div className="lp-mock" aria-hidden="true"><p className="lp-ask"><Icon name="search" />{search}</p><strong>{b.name}</strong><p>{b.trade} in {b.area}, {b.city}</p></div></motion.li>
            <motion.li {...deal(1)}><div className="lp-mock" aria-hidden="true"><div className="lp-photo"><Photo key={b.id} file={photoOf(b)} trade={b.trade} sizes="380px" /></div><Open b={b} /><Checks b={b} /></div><h3>Look your best</h3><p>A clear page with a photo, your hours and your checks.</p></motion.li>
            <motion.li {...deal(2)}><h3>Talk to customers directly</h3><p>Calls and WhatsApp messages come straight to your own number.</p><div className="lp-mock lp-chat" aria-hidden="true"><p>Hello {b.name}, I found you on yp.digital.</p><div className="lp-call"><span><Icon name="phone" fill />Call</span><span><Icon name="chat" />WhatsApp</span></div></div></motion.li>
          </ul>
        </div>
      </section>

      <section className="lp-how wrap">
        <motion.h2 {...up(0)}>Get listed in <Brush>3 simple steps</Brush></motion.h2>
        <ol>{HOW.map(([t, text], i) => <motion.li key={t} {...up(i)}><motion.b {...pop(i)}>{i + 1}</motion.b><h3>{t}</h3><p>{text}</p></motion.li>)}</ol>
      </section>

      <section className="lp-start" id="start" tabIndex={-1} aria-labelledby="start-title">
        <div className="wrap"><h2 id="start-title">Create your listing</h2><ListingForm /></div>
      </section>

      <section className="lp-faq wrap">
        <h2>Frequently asked questions</h2>
        <div>{ASKED.map(([q, a]) => <details key={q}><summary>{q}<i /></summary><p>{a}</p></details>)}</div>
      </section>
    </div>
  );
}
