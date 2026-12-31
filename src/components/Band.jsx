import { motion } from 'motion/react';
import { Words } from './Motion.jsx';
import { Link } from 'react-router';

/** Sky-blue page heading. crumbs: [[label, address], ...] */
export default function Band({ crumbs = [], title, lead, art, children }) {
  return (
    <section className="band">
      <div className="wrap">
        <div>
          {crumbs.length > 0 && <nav className="crumbs" aria-label="You are here">{crumbs.map(([t, to]) => <Link key={to} to={to}>{t}</Link>)}</nav>}
          <h1 key={`title ${title}`}><Words text={title} /></h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        {art && <motion.div key={title} className="art" aria-hidden="true" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 13, delay: 0.200 }}>{art}</motion.div>}
      </div>
    </section>
  );
}
