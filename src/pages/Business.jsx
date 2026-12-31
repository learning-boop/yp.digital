import { Words } from '../components/Motion.jsx';
import { up } from '../components/Promo.jsx';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { Icon } from '../components/Icons.jsx';
import { CHECKS, Grid, Open, SaveButton } from '../components/Listings.jsx';
import Photo from '../components/Photo.jsx';
import { photoOf } from '../lib/photos.js';
import { BUSINESSES } from '../lib/data.js';
import { DAYS, clock, indiaNow } from '../lib/hours.js';
import { callUrl, cityUrl, tradeUrl, whatsappUrl } from '../lib/links.js';
import { useMeta } from '../lib/useMeta.js';
import NotFound from './NotFound.jsx';

const WEEK = [1, 2, 3, 4, 5, 6, 0];

export default function Business() {
  const { id } = useParams();
  const b = BUSINESSES.find((x) => x.id === id);
  useMeta(b ? `${b.name}, ${b.trade} in ${b.city} | yp.digital` : 'Page not found | yp.digital', b?.about);
  if (!b) return <NotFound />;
  const today = indiaNow().day;
  const more = BUSINESSES.filter((x) => x.trade === b.trade && x.id !== b.id).sort((x, y) => (y.city === b.city) - (x.city === b.city) || (y.state === b.state) - (x.state === b.state)).slice(0, 3);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.area}, ${b.city}, ${b.state}`)}`;
  return (
    <article className="profile">
      <div className="band">
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="You are here"><Link to={cityUrl(b.city)}>{b.city}</Link><Link to={tradeUrl(b.trade)}>{b.trade}</Link><Link to={cityUrl(b.city, b.trade)}>{b.trade} in {b.city}</Link></nav>
            <h1 key={b.id}><Words text={b.name} /></h1>
            <p className="lead">{b.about}</p>
            <Open b={b} />
            <div className="do">
              <a className="btn" href={callUrl(b)}><Icon name="phone" />{b.phone}</a>
              <a className="btn line" href={whatsappUrl(b)} target="_blank" rel="noreferrer"><Icon name="chat" />WhatsApp</a>
              <SaveButton b={b} label />
            </div>
          </div>
          <motion.div key={id} className="poster" initial={{ rotate: 22, y: 140 }} animate={{ rotate: 3, y: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 15 }}><Photo file={photoOf(b)} trade={b.trade} sizes="720px" eager /></motion.div>
        </div>
      </div>
      <div className="wrap body facts">
        <motion.section {...up(0)}><h2>Services</h2><ul className="services">{b.services.map((s) => <li key={s}>{s}</li>)}</ul></motion.section>
        <motion.section {...up(1)}><h2>Hours</h2>
          <table><tbody>{WEEK.map((d) => <tr key={d} className={d === today ? 'today' : ''}><th scope="row">{DAYS[d]}{d === today && ' (today)'}</th><td>{d === b.closedDay ? 'Closed' : `${clock(b.open)} to ${clock(b.close)}`}</td></tr>)}</tbody></table>
        </motion.section>
        <motion.section {...up(2)}><h2>What we checked</h2>
          <ul className="bigchecks">{CHECKS.map((c, i) => <li key={c} className={b.checks[i] ? 'yes' : 'no'}><Icon name={b.checks[i] ? 'check' : 'dash'} />{c} {b.checks[i] ? 'checked' : 'not checked yet'}</li>)}</ul>
          <a className="place" href={map} target="_blank" rel="noreferrer"><Icon name="pin" /><span>{b.area}, {b.city}<small>See the area on Google Maps</small></span></a>
        </motion.section>
      </div>
      {more.length > 0 && <div className="wrap body more-biz"><h2 className="sub">More {/repair$/.test(b.trade) ? b.trade : b.trade.toLowerCase()}</h2><Grid items={more} /></div>}
      <div className="callnow"><a className="btn" href={callUrl(b)}><Icon name="phone" />Call</a><a className="btn line" href={whatsappUrl(b)} target="_blank" rel="noreferrer">WhatsApp</a></div>
    </article>
  );
}
