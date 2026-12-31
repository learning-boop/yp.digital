import { Suspense, lazy, useEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { Progress, Sweep } from './components/Motion.jsx';
import Home from './pages/Home.jsx';
import Search from './pages/Search.jsx';
import Trades from './pages/Trades.jsx';
import Trade from './pages/Trade.jsx';
import CityList from './pages/CityList.jsx';
import City from './pages/City.jsx';
import Category from './pages/Category.jsx';
import Business from './pages/Business.jsx';
import Saved from './pages/Saved.jsx';
import AddBusiness from './pages/AddBusiness.jsx';
import NotFound from './pages/NotFound.jsx';

const Admin = lazy(() => import('./pages/Admin.jsx')); // only you need it, so visitors don't download it

function Shell() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const main = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    const initial = first.current;
    first.current = false;
    if (hash) { document.getElementById(hash.slice(1))?.scrollIntoView(); return; }
    if (initial || type === 'POP') return; // Back and Forward keep the browser's own scroll position
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current.focus({ preventScroll: true });
  }, [pathname, hash, key, type]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Progress />
      <Sweep />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/trades" element={<Trades />} />
          <Route path="/trade/:trade" element={<Trade />} />
          <Route path="/category/:category" element={<Category />} />
          <Route path="/cities" element={<CityList />} />
          <Route path="/city/:city/:trade?" element={<City />} />
          <Route path="/business/:id" element={<Business />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/add-business" element={<AddBusiness />} />
          <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter><Shell /></BrowserRouter>
    </MotionConfig>
  );
}
