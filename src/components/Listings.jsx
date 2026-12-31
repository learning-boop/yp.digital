import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { toggleCircle, useCircled } from '../lib/circled.js';
import { openState } from '../lib/hours.js';
import { businessUrl, callUrl, whatsappUrl } from '../lib/links.js';
import { photoOf } from '../lib/photos.js';
import { deal } from './Promo.jsx';
import { Icon } from './Icons.jsx';
import Photo from './Photo.jsx';

export const CHECKS = ['Phone', 'Address', 'Registration'];

export function SaveButton({ b, label }) {
  const on = useCircled().includes(b.id);
  return (
    <button type="button" className={label ? 'btn line' : 'round light'} aria-pressed={on} aria-label={label ? undefined : `Save ${b.name}`} onClick={() => toggleCircle(b.id)}>
      <Icon name="save" fill={on} />{label && (on ? 'Saved' : 'Save')}
    </button>
  );
}

export const Checks = ({ b }) => (
  <ul className="checks" aria-label="What we checked">
    {CHECKS.map((c, i) => <li key={c} className={b.checks[i] ? 'yes' : 'no'}><Icon name={b.checks[i] ? 'check' : 'dash'} />{c}<span className="sr"> {b.checks[i] ? 'checked' : 'not checked'}</span></li>)}
  </ul>
);

export const Open = ({ b }) => { const s = openState(b); return <p className={`state ${s.open ? 'open' : 'shut'}`}>{s.text}</p>; };

export function Listing({ b, i = 0 }) {
  return (
    <motion.li className="biz" {...deal(i % 2)}>
      <div className="biz-art"><Photo file={photoOf(b)} trade={b.trade} /></div>
      <SaveButton b={b} />
      <div className="biz-main">
        <h3><Link to={businessUrl(b)}>{b.name}</Link></h3>
        <p>{b.trade} in {b.area}, {b.city}</p>
        <Open b={b} />
        <Checks b={b} />
      </div>
      <div className="biz-do">
        <a className="btn" href={callUrl(b)} aria-label={`Call ${b.name} on ${b.phone}`}><Icon name="phone" />{b.phone}</a>
        <a className="btn line" href={whatsappUrl(b)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${b.name}`}><Icon name="chat" />WhatsApp</a>
      </div>
    </motion.li>
  );
}

export const Grid = ({ items }) => <ul className="bizgrid">{items.map((b, i) => <Listing key={b.id} b={b} i={i} />)}</ul>;

export function Listings({ items, near = [], nearLabel, empty }) {
  const [openNow, setOpenNow] = useState(false);
  const [checked, setChecked] = useState(false);
  const keep = (b) => (!openNow || openState(b).open) && (!checked || b.checks.every(Boolean));
  const shown = items.filter(keep), others = near.filter(keep);
  const total = items.length + near.length;
  return (
    <>
      {total > 1 && (
        <div className="filters">
          <label><input type="checkbox" checked={openNow} onChange={(e) => setOpenNow(e.target.checked)} />Open now</label>
          <label><input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />All checks passed</label>
          <p role="status">{shown.length + others.length} of {total} shown</p>
        </div>
      )}
      {!items.length && empty}
      {shown.length > 0 && <><h2 className="sr">Results</h2><Grid items={shown} /></>}
      {others.length > 0 && <><h2 className="sub">{nearLabel}</h2><Grid items={others} /></>}
      {total > 0 && !shown.length && !others.length && (
        <div className="empty"><p>None of these match your filters right now.</p><button type="button" className="btn" onClick={() => { setOpenNow(false); setChecked(false); }}>Show all {total}</button></div>
      )}
    </>
  );
}

export const NoListing = ({ children }) => (
  <div className="empty"><p>{children}</p><p>Run this kind of business? <Link to="/add-business">Be the first to add yours.</Link></p></div>
);
