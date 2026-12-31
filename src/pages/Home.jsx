import Categories from '../components/Categories.jsx';
import Cities from '../components/Cities.jsx';
import Hero from '../components/Hero.jsx';
import KnowWho from '../components/KnowWho.jsx';
import { Ticker } from '../components/Motion.jsx';
import Picks from '../components/Picks.jsx';
import Street from '../components/Street.jsx';
import { useMeta } from '../lib/useMeta.js';

export default function Home() {
  useMeta('yp.digital: find local businesses across India', 'Find local businesses across India by service and city. Call or WhatsApp them directly. Free listing for every business.');
  return (
    <>
      <Hero />
      <Ticker />
      <Categories />
      <Picks />
      <KnowWho />
      <Cities />
      <Street />
    </>
  );
}
