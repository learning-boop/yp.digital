import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { Icon } from '../components/Icons.jsx';
import { CHECKS, Grid, Open } from '../components/Listings.jsx';
import MapArt from '../components/MapArt.jsx';
import Photo from '../components/Photo.jsx';
import { toggleCircle, useCircled } from '../lib/circled.js';
import { BUSINESSES } from '../lib/data.js';
import { DAYS, clock, indiaNow, openState } from '../lib/hours.js';
import { callUrl, cityUrl, tradeUrl, whatsappUrl } from '../lib/links.js';
import { photoOf } from '../lib/photos.js';
import { useMeta } from '../lib/useMeta.js';
import NotFound from './NotFound.jsx';

const WEEK = [1, 2, 3, 4, 5, 6, 0];
const TELLS = ['We called this number and the owner answered.', 'We checked that the shop is at this address.', 'We saw a registration paper for this business.'];

const Week = ({ b, today }) => <table><tbody>{WEEK.map((d) => <tr key={d} className={d === today ? 'today' : ''}><th scope="row">{DAYS[d]}{d === today && <span className="sr"> (today)</span>}</th><td>{d === b.closedDay ? 'Closed' : `${clock(b.open)} to ${b.close === 24 ? 'midnight' : clock(b.close)}`}</td></tr>)}</tbody></table>;

function Share({ b }) {
  const [said, setSaid] = useState('');
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title: b.name, url }); } catch { /* closed without sharing */ } return; }
    try { await navigator.clipboard.writeText(url); setSaid('Link copied'); } catch { setSaid('Copy the page address'); }
    setTimeout(() => setSaid(''), 2500);
  };
  return <button type="button" onClick={share}><i><Icon name="share" /></i><span role="status">{said || 'Share'}</span></button>;
}

function Shop({ b }) {
  const [tab, setTab] = useState('Overview');
  const saved = useCircled().includes(b.id);
  const today = indiaNow().day;
  const own = b.photos?.length > 0;
  const photos = own ? b.photos : [photoOf(b)].filter(Boolean);
  const cover = photos.length > 2 ? photos.slice(0, 3) : photos.slice(0, 1);
  const spot = encodeURIComponent(`${b.area}, ${b.city}, ${b.state}`);
  const map = `https://www.google.com/maps/search/?api=1&query=${spot}`;
  const tabs = ['Overview', 'Services', ...(photos.length ? ['Photos'] : []), 'Checks'];
  const step = (e) => {
    const way = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!way) return;
    e.preventDefault();
    const next = tabs[(tabs.indexOf(tab) + way + tabs.length) % tabs.length];
    setTab(next);
    document.getElementById(`tab-${next}`).focus();
  };
  return (
    <div className="gb wrap">
      <nav className="crumbs" aria-label="You are here"><Link to={cityUrl(b.city)}>{b.city}</Link><Link to={tradeUrl(b.trade)}>{b.trade}</Link><Link to={cityUrl(b.city, b.trade)}>{b.trade} in {b.city}</Link></nav>
      <div className="gb-cols">
        <motion.article className="gb-card" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <div className={`gb-cover n${cover.length}`}>
            {(cover.length ? cover : [undefined]).map((p, i) => <div key={p || i}><Photo file={p} trade={b.trade} sizes="(max-width: 900px) 94vw, 800px" eager /></div>)}
            {photos.length > 1 && <button type="button" onClick={() => setTab('Photos')}><Icon name="camera" />See {photos.length} photos</button>}
          </div>
          <div className="gb-head">
            <h1>{b.name}</h1>
            <p>{b.trade} in {b.area}, {b.city}</p>
            <Open b={b} />
          </div>
          <div className="gb-do">
            <a href={callUrl(b)} aria-label={`Call ${b.name} on ${b.phone}`}><i><Icon name="phone" fill /></i>Call</a>
            <a href={whatsappUrl(b)} target="_blank" rel="noreferrer"><i><Icon name="chat" /></i>WhatsApp</a>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${spot}`} target="_blank" rel="noreferrer"><i><Icon name="marker" /></i>Directions</a>
            <button type="button" aria-pressed={saved} onClick={() => toggleCircle(b.id)}><i><Icon name="save" fill={saved} /></i>{saved ? 'Saved' : 'Save'}</button>
            <Share b={b} />
          </div>
          <div className="gb-tabs" role="tablist" aria-label={b.name} onKeyDown={step}>{tabs.map((t) => <button key={t} type="button" role="tab" id={`tab-${t}`} aria-controls="gb-panel" aria-selected={t === tab} tabIndex={t === tab ? 0 : -1} onClick={() => setTab(t)}>{t}{t === tab && <motion.i layoutId="gb-line" />}</button>)}</div>
          <motion.div key={tab} className="gb-panel" id="gb-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
            {tab === 'Overview' && <>
              {b.about && <p className="gb-about">{b.about}</p>}
              <ul className="gb-rows">
                <li><Icon name="marker" /><a href={map} target="_blank" rel="noreferrer">{b.area}, {b.city}, {b.state}</a></li>
                <li><Icon name="clock" /><details><summary>{openState(b).text}<Icon name="next" /></summary><Week b={b} today={today} /></details></li>
                <li><Icon name="phone" fill /><a href={callUrl(b)}>{b.phone}</a></li>
                <li><Icon name="shield" /><button type="button" onClick={() => setTab('Checks')}>{b.checks.filter(Boolean).length} of {CHECKS.length} checks done</button></li>
              </ul>
              {b.services.length > 0 && <><h2>Services</h2><ul className="lp-tags">{b.services.map((s) => <li key={s}>{s}</li>)}</ul></>}
            </>}
            {tab === 'Services' && (b.services.length ? <ul className="gb-list">{b.services.map((s) => <li key={s}><i><Icon name="check" /></i>{s}</li>)}</ul> : <p>No services are listed yet. Please ask when you call.</p>)}
            {tab === 'Photos' && <>
              <ul className="gb-photos">{photos.map((p, i) => <li key={p}>{own ? <a href={p} target="_blank" rel="noreferrer"><img src={p} alt={`${b.name}, photo ${i + 1}`} loading="lazy" /></a> : <Photo file={p} trade={b.trade} sizes="400px" />}</li>)}</ul>
              {!own && <p className="gb-small">This is a stock photo for {b.trade.toLowerCase()}, not of this business.</p>}
            </>}
            {tab === 'Checks' && <ul className="gb-list">{CHECKS.map((c, i) => <li key={c} className={b.checks[i] ? '' : 'no'}><i><Icon name={b.checks[i] ? 'check' : 'dash'} /></i><span><b>{c}</b>{b.checks[i] ? TELLS[i] : 'Not checked yet.'}</span></li>)}</ul>}
          </motion.div>
        </motion.article>
        <aside>
          <a className="gb-map" href={map} target="_blank" rel="noreferrer"><MapArt /><span><b>{b.area}</b>{b.city}, {b.state}<em>Open in Google Maps</em></span></a>
          <section className="gb-hours"><h2><Icon name="clock" />Hours</h2><Week b={b} today={today} /></section>
          <section className="gb-own"><h2>Own a business?</h2><p>Get a page like this for your shop. A basic listing is free.</p><Link className="btn" to="/add-business">List my business</Link></section>
        </aside>
      </div>
    </div>
  );
}

export default function Business() {
  const { id } = useParams();
  const b = BUSINESSES.find((x) => x.id === id);
  useMeta(b ? `${b.name}, ${b.trade} in ${b.city} | yp.digital` : 'Page not found | yp.digital', b?.about);
  if (!b) return <NotFound />;
  const more = BUSINESSES.filter((x) => x.trade === b.trade && x.id !== b.id).sort((x, y) => (y.city === b.city) - (x.city === b.city) || (y.state === b.state) - (x.state === b.state)).slice(0, 4);
  return (
    <>
      <Shop key={b.id} b={b} />
      {more.length > 0 && <div className="wrap body"><h2 className="sub">More {/repair$/.test(b.trade) ? b.trade : b.trade.toLowerCase()}</h2><Grid items={more} /></div>}
      <div className="callnow"><a className="btn" href={callUrl(b)}><Icon name="phone" />Call</a><a className="btn line" href={whatsappUrl(b)} target="_blank" rel="noreferrer">WhatsApp</a></div>
    </>
  );
}
