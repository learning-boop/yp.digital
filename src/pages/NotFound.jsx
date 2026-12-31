import Band from '../components/Band.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { useMeta } from '../lib/useMeta.js';

export default function NotFound() {
  useMeta('Page not found | yp.digital');
  return <><Band title="We can’t find that page" lead="The address may be old or mistyped. Search for what you need instead."><SearchBar /></Band><div className="body" /></>;
}
