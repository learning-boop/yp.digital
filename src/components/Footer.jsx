import { Link, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { BUSINESSES, TOP } from '../lib/data.js';
import { cityUrl, tradeUrl } from '../lib/links.js';
import { tradePhoto } from '../lib/photos.js';
import { Icon } from './Icons.jsx';
import Photo from './Photo.jsx';
import { Brush, deal, pop, up } from './Promo.jsx';
import SearchBar from './SearchBar.jsx';

const FAN = ['Tailors', 'Dentists', 'Electricians', 'Caterers', 'Hotels'];
const LINKS = [
  ['Trades', 'wrench', ['AC repair', 'Caterers', 'Dentists', 'Electricians', 'Packers and movers', 'Plumbers'].map((t) => [t, tradeUrl(t)])],
  ['Cities', 'marker', TOP.slice(0, 6).map((c) => [c, cityUrl(c)])],
  ['Directory', 'search', [['All trades', '/trades'], ['All cities', '/cities'], ['How it works', '/#how'], ['Saved', '/saved']]],
];

/** An auto-rickshaw seen from the side */
const Rickshaw = () => (
  <svg className="auto" viewBox="0 0 92 64">
    <path fill="#fdbd00" d="M8 26V14Q8 5 18 5H54Q61 5 65 12L74 30 84 36Q88 39 88 45V50H8z" />
    <path fill="#0b0b0b" d="M17 13H33V29H17zM39 13H53Q57 13 59 17L65 30H57V46H39z" />
    <path fill="#fff" d="M8 34H33V38H8zM82 39H88V44H82z" />
    <g fill="#0b0b0b" stroke="#fff" strokeWidth="4"><circle cx="22" cy="52" r="8" /><circle cx="75" cy="52" r="8" /></g>
  </svg>
);

export default function Footer() {
  const { key } = useLocation();
  return (
    <footer>
      <div className="wrap">
        <motion.div className="foot-call" {...up(0)}>
          <div>
            <p className="tagline"><Icon name="marker" />Search across India</p>
            <h2>Who do you need <Brush>today?</Brush></h2>
            <SearchBar key={key} />
          </div>
          <ul className="fan">
            {FAN.map((t, i) => <motion.li key={t} {...deal(i)}><Link to={tradeUrl(t)}><Photo file={tradePhoto(t)} trade={t} sizes="240px" /><span>{t}</span></Link></motion.li>)}
          </ul>
        </motion.div>

        <div className="foot-mid">
          <motion.div className="foot-own" {...up(0)}>
            <motion.i {...pop(0)}><Icon name="store" /></motion.i>
            <h3>Own a business?</h3>
            <p>Add your name, trade and city. Listing is free.</p>
            <Link className="btn" to="/add-business">Add your business<Icon name="next" /></Link>
          </motion.div>
          <nav aria-label="Footer">
            {LINKS.map(([title, icon, links], i) => (
              <motion.div key={title} {...up(i + 1)}>
                <h3><motion.i {...pop(i + 1)}><Icon name={icon} /></motion.i>{title}</h3>
                <ul>{links.map(([name, to]) => <li key={to}><Link to={to}>{name}</Link></li>)}</ul>
              </motion.div>
            ))}
          </nav>
        </div>
      </div>

      <div className="road" aria-hidden="true"><Rickshaw /></div>

      <div className="wrap foot-end">
        <p>© {new Date().getFullYear()} yp.digital. A directory of local businesses across India.</p>
        <p>{BUSINESSES.some((b) => b.real) ? 'Businesses with a number starting 00000 are made-up samples.' : 'Every business and phone number shown here is a made-up sample.'} Stock photos from <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>, not of the businesses shown.</p>
        <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}><Icon name="next" /></button>
      </div>
    </footer>
  );
}
