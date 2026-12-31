import { useState } from 'react';
import Band from '../components/Band.jsx';
import { tint } from '../components/Bits.jsx';
import Building from '../components/Building.jsx';
import { PlaceList } from '../components/SearchBar.jsx';
import { submitListing } from '../lib/api.js';
import { CATS } from '../lib/data.js';
import { DAYS, clock } from '../lib/hours.js';
import { checkListing, mobile } from '../lib/listingRules.js';
import { toPlace } from '../lib/search.js';
import { useDraft } from '../lib/useDraft.js';
import { useMeta } from '../lib/useMeta.js';

const HOURS = Array.from({ length: 25 }, (_, h) => h);
const hourName = (h) => (h === 0 || h === 24 ? 'Midnight' : clock(h));

function Field({ id, label, hint, error, children }) {
  return <div className="fld"><label htmlFor={id}>{label}</label>{hint && <small id={`${id}-hint`}>{hint}</small>}{children}{error && <p className="err" id={`${id}-err`}>{error}</p>}</div>;
}

export default function AddBusiness() {
  useMeta('Add your business free | yp.digital', 'List your business on yp.digital. A basic listing is free and stays free.');
  const [name, setName] = useDraft('owner-name', '');
  const [trade, setTrade] = useDraft('owner-trade', 'Tailors');
  const [phone, setPhone] = useDraft('owner-phone', '');
  const [city, setCity] = useDraft('owner-city', '');
  const [area, setArea] = useDraft('owner-area', '');
  const [open, setOpen] = useDraft('owner-open', '9');
  const [close, setClose] = useDraft('owner-close', '20');
  const [closedDay, setClosedDay] = useDraft('owner-closed', '0');
  const [about, setAbout] = useDraft('owner-about', '');
  const [services, setServices] = useDraft('owner-services', '');
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle, sending, sent, failed
  const list = services.split(',').map((s) => s.trim()).filter(Boolean);
  const digits = mobile(phone);

  const showErrors = (bad) => {
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (!first) return false;
    setState('idle');
    document.getElementById(`add-${first}`)?.focus();
    return true;
  };
  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending') return;
    const { listing, errors: bad } = checkListing({ name, trade, phone, city, area, open, close, closedDay, about, services: list });
    if (showErrors(bad)) return;
    setState('sending');
    try {
      await submitListing(listing);
      setState('sent');
    } catch (err) { if (!showErrors(err.errors || {})) setState('failed'); }
  };
  const inp = (key, set) => ({ id: `add-${key}`, 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `add-${key}-err` : undefined, onChange: (e) => { set(e.target.value); setErrors(({ [key]: _, ...rest }) => rest); setState('idle'); } });

  return (
    <>
      <Band title="Add your business" lead="A basic listing is free and stays free. Watch your listing build as you type." />
      <div className="wrap body add">
        <form onSubmit={submit} noValidate>
          <Field id="add-name" label="Business name" error={errors.name}><input maxLength={30} autoComplete="organization" value={name} {...inp('name', setName)} /></Field>
          <Field id="add-trade" label="Trade"><select value={trade} {...inp('trade', setTrade)}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field id="add-phone" label="Mobile number customers will call" error={errors.phone}><input type="tel" autoComplete="tel" value={phone} {...inp('phone', setPhone)} /></Field>
          <div className="two">
            <Field id="add-city" label="City" error={errors.city}><input list="add-places" autoComplete="off" value={city} {...inp('city', setCity)} /></Field>
            <Field id="add-area" label="Area" error={errors.area}><input maxLength={40} value={area} {...inp('area', setArea)} /></Field>
          </div>
          <PlaceList id="add-places" />
          <div className="three">
            <Field id="add-open" label="Opens"><select value={open} {...inp('open', setOpen)}>{HOURS.slice(0, 24).map((h) => <option key={h} value={h}>{hourName(h)}</option>)}</select></Field>
            <Field id="add-close" label="Closes" error={errors.close}><select value={close} {...inp('close', setClose)}>{HOURS.slice(1).map((h) => <option key={h} value={h}>{hourName(h)}</option>)}</select></Field>
            <Field id="add-closed" label="Weekly off"><select value={closedDay} {...inp('closed', setClosedDay)}><option value="-1">None</option>{DAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}</select></Field>
          </div>
          <Field id="add-about" label="What you do, in one or two lines"><textarea rows={3} maxLength={160} value={about} {...inp('about', setAbout)} /></Field>
          <Field id="add-services" label="Services, separated by commas"><input maxLength={120} value={services} {...inp('services', setServices)} /></Field>
          <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Submit my listing'}</button>
          <p className="msg" role="status">
            {state === 'sent' && 'Your listing is saved. We’ll check your details before it goes on the site.'}
            {state === 'failed' && 'We couldn’t save your listing. Your details are still here, so please try again.'}
          </p>
        </form>
        <aside aria-label="Preview of your listing">
          <div className="print">
            <div className={`biz-art ${tint(trade)}`}><Building name={name} seed="owner-preview-6" trade={trade} /></div>
            <strong>{name || 'Your name here'}</strong><p>{trade}</p>
            <p>{about || 'Your work, in your own words.'}</p>
            {list.length > 0 && <ul className="services">{list.map((s, i) => <li key={i}>{s}</li>)}</ul>}
            <p>{[area, toPlace(city)].filter(Boolean).join(', ') || 'Your area and city'}. {hourName(+open)} to {hourName(+close)}{closedDay !== '-1' && `, closed ${DAYS[+closedDay]}`}.</p>
            <p className="num">{digits || 'Your number'}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
