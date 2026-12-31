import { useId, useState } from 'react';
import { useNavigate } from 'react-router';
import { ST } from '../lib/data.js';
import { searchUrl } from '../lib/links.js';
import { PLACE_OPTIONS } from '../lib/search.js';
import { Icon } from './Icons.jsx';

export const PlaceList = ({ id }) => (
  <datalist id={id}>{PLACE_OPTIONS.map((c) => <option key={c} value={c}>{ST[c] !== c ? ST[c] : ''}</option>)}</datalist>
);

/** Give it a `key` that changes with the page address, so the fields follow the page. onType gets each change; hint replaces the example in the first box; cta gives the wide home page bar, with icons and a labelled button. */
export default function SearchBar({ q: q0 = '', place: place0 = '', onType, cta, hint }) {
  const go = useNavigate();
  const list = useId();
  const [q, setQ] = useState(q0);
  const [place, setPlace] = useState(place0);
  return (
    <form className={`search ${cta ? 'wide' : ''}`} role="search" onSubmit={(e) => { e.preventDefault(); go(searchUrl({ q, place })); }}>
      <label>{cta && <Icon name="search" />}<span>What</span><input type="search" autoComplete="off" value={q} onChange={(e) => { setQ(e.target.value); onType?.({ q: e.target.value, place }); }} placeholder={hint || (cta ? 'Search for business (e.g. Dentist, Plumber)' : 'Plumber, dentist, caterer')} /></label>
      <label>{cta && <Icon name="marker" />}<span>Where</span><input list={list} autoComplete="off" value={place} onChange={(e) => { setPlace(e.target.value); onType?.({ q, place: e.target.value }); }} placeholder={cta ? 'Select city' : 'All India'} /></label>
      {cta ? <button className="btn">{cta}<Icon name="next" /></button> : <button className="round" aria-label="Search"><Icon name="search" /></button>}
      <PlaceList id={list} />
    </form>
  );
}
