import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useCircled } from '../lib/circled.js';
import { Logo } from './Bits.jsx';
import { Icon } from './Icons.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const { key } = useLocation();
  const saved = useCircled().length;
  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    const f = () => setLifted(window.scrollY > 24);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className={lifted || open ? 'lifted' : ''} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap">
        <Logo />
        <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
          <NavLink to="/" end>Home</NavLink><NavLink to="/trades">Trades</NavLink><NavLink to="/cities">Cities</NavLink><Link to="/#how">How it works</Link>
          <Link className="only-phone" to="/add-business">Add your business</Link>
        </nav>
        <div className="acts">
          <Link className="round light" to="/saved" aria-label={`Saved businesses, ${saved}`}><Icon name="save" fill={saved > 0} />{saved > 0 && <b>{saved}</b>}</Link>
          <Link className="btn light no-phone" to="/add-business">Add business</Link>
          <button type="button" className="round light only-phone" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </div>
    </header>
  );
}
