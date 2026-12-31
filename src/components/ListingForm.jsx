import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { submitListing } from '../lib/api.js';
import { CATS } from '../lib/data.js';
import { DAYS, clock } from '../lib/hours.js';
import { checkListing, mobile } from '../lib/listingRules.js';
import { tradePhoto } from '../lib/photos.js';
import { toPlace } from '../lib/search.js';
import { useDraft } from '../lib/useDraft.js';
import { Icon } from './Icons.jsx';
import Photo from './Photo.jsx';
import PhotoPicker from './PhotoPicker.jsx';
import { PlaceList } from './SearchBar.jsx';

const HOURS = Array.from({ length: 25 }, (_, h) => h);
const hourName = (h) => (h === 0 || h === 24 ? 'Midnight' : clock(h));
// [question, short name, the fields it asks for]
const STEPS = [
  ['What is your business?', 'Business', ['name', 'trade']],
  ['How do customers reach you?', 'Contact', ['phone', 'city', 'area']],
  ['When are you open, and what do you do?', 'Details', ['open', 'close', 'closed', 'about', 'services']],
  ['Add photos of your business', 'Photos', []],
];

function Field({ id, label, hint, error, children }) {
  return <div className="fld"><label htmlFor={id}>{label}</label>{hint && <small id={`${id}-hint`}>{hint}</small>}{children}{error && <p className="err" id={`${id}-err`}>{error}</p>}</div>;
}

/** Four short steps, with the finished listing building up beside them */
export default function ListingForm() {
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
  const [photos, setPhotos] = useState([]);
  const [shrinking, setShrinking] = useState(false);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle, sending, failed
  const [reason, setReason] = useState(''); // why it failed, when we know
  const [sent, setSent] = useState(''); // the name of the shop that was just saved
  const title = useRef(null);
  const focus = useRef(''); // what to focus once the next step is on screen
  const list = services.split(',').map((s) => s.trim()).filter(Boolean);

  useEffect(() => {
    if (!focus.current) return;
    (document.getElementById(`add-${focus.current}`) || title.current)?.focus();
    focus.current = '';
  });
  const goTo = (n) => { focus.current = 'title'; setState('idle'); setStep(n); };
  const showErrors = (bad) => {
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (!first) return false;
    focus.current = first;
    setState('idle');
    setStep(Math.max(0, STEPS.findIndex(([, , keys]) => keys.includes(first))));
    return true;
  };
  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending' || shrinking) return;
    const { listing, errors: all } = checkListing({ name, trade, phone, city, area, open, close, closedDay, about, services: list });
    const last = step === STEPS.length - 1;
    const bad = last ? all : Object.fromEntries(Object.entries(all).filter(([k]) => STEPS[step][2].includes(k)));
    if (showErrors(bad)) return;
    if (!last) { goTo(step + 1); return; }
    setState('sending');
    try {
      await submitListing(listing, photos.map((p) => p.src));
      for (const clear of [setName, setPhone, setArea, setAbout, setServices]) clear('');
      setPhotos([]);
      focus.current = 'title';
      setState('idle'); setStep(0); setSent(listing.name);
    } catch (err) { if (!showErrors(err.errors || {})) { setReason(err.reason || ''); setState('failed'); } }
  };
  const inp = (key, set) => ({ id: `add-${key}`, 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `add-${key}-err` : undefined, onChange: (e) => { set(e.target.value); setErrors(({ [key]: _, ...rest }) => rest); setState('idle'); } });

  if (sent) return (
    <motion.div className="lp-done" initial={{ scale: 0.900, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 130, damping: 15 }}>
      <i><Icon name="check" /></i>
      <h3 ref={title} tabIndex={-1}>{sent} is saved</h3>
      <p>Next, we check your details. Your listing goes on the site once it is approved.</p>
      <div><Link className="btn" to="/">Go to the home page</Link><button type="button" className="btn line" onClick={() => { focus.current = 'title'; setSent(''); }}>Add another business</button></div>
    </motion.div>
  );
  return (
    <div className="lp-make">
      <form onSubmit={submit} noValidate>
        <ol className="lp-steps">{STEPS.map(([, short], i) => <li key={short} className={i < step ? 'done' : i === step ? 'on' : ''} aria-current={i === step ? 'step' : undefined}><b>{i < step ? <Icon name="check" /> : i + 1}</b>{short}</li>)}</ol>
          <motion.div key={step} className="lp-fields" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.350, ease: [0.16, 1, 0.3, 1] }}>
            <h3 ref={title} tabIndex={-1}><span className="sr">Step {step + 1} of {STEPS.length}: </span>{STEPS[step][0]}</h3>
            {step === 0 && <>
              <Field id="add-name" label="Business name" error={errors.name}><input maxLength={30} autoComplete="organization" placeholder="Sri Lakshmi Tailors" value={name} {...inp('name', setName)} /></Field>
              <Field id="add-trade" label="Trade" error={errors.trade}><select value={trade} {...inp('trade', setTrade)}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></Field>
            </>}
            {step === 1 && <>
              <Field id="add-phone" label="Mobile number customers will call" error={errors.phone}><input type="tel" autoComplete="tel" value={phone} {...inp('phone', setPhone)} /></Field>
              <div className="two">
                <Field id="add-city" label="City" error={errors.city}><input list="add-places" autoComplete="off" value={city} {...inp('city', setCity)} /></Field>
                <Field id="add-area" label="Area" error={errors.area}><input maxLength={40} value={area} {...inp('area', setArea)} /></Field>
              </div>
              <PlaceList id="add-places" />
            </>}
            {step === 2 && <>
              <div className="three">
                <Field id="add-open" label="Opens" error={errors.open}><select value={open} {...inp('open', setOpen)}>{HOURS.slice(0, 24).map((h) => <option key={h} value={h}>{hourName(h)}</option>)}</select></Field>
                <Field id="add-close" label="Closes" error={errors.close}><select value={close} {...inp('close', setClose)}>{HOURS.slice(1).map((h) => <option key={h} value={h}>{hourName(h)}</option>)}</select></Field>
                <Field id="add-closed" label="Weekly off" error={errors.closed}><select value={closedDay} {...inp('closed', setClosedDay)}><option value="-1">None</option>{DAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}</select></Field>
              </div>
              <Field id="add-about" label="What you do, in one or two lines"><textarea rows={3} maxLength={160} value={about} {...inp('about', setAbout)} /></Field>
              <Field id="add-services" label="Services, separated by commas"><input maxLength={120} value={services} {...inp('services', setServices)} /></Field>
            </>}
            {step === 3 && <PhotoPicker photos={photos} setPhotos={(next) => { setPhotos(next); setState('idle'); }} onBusy={setShrinking} />}
          </motion.div>
        <div className="lp-go">
          {step > 0 && <button type="button" className="btn line" onClick={() => goTo(step - 1)}>Back</button>}
          <button className="btn" disabled={state === 'sending' || shrinking}>{step < STEPS.length - 1 ? 'Next' : state === 'sending' ? 'Sending' : 'Submit my listing'}<Icon name="next" /></button>
        </div>
        <p className="msg" role="status">{state === 'failed' && (reason || 'We couldn’t save your listing. Your details are still here, so please try again.')}</p>
      </form>
      <aside aria-label="Preview of your listing">
        <p className="lp-note">How customers will see you</p>
        <div className="lp-card">
          <div className="lp-photo"><Photo key={photos[0]?.id ?? trade} file={photos[0]?.src ?? tradePhoto(trade)} trade={trade} sizes="420px" /></div>
          <div>
            {photos.length > 1 && <ul className="lp-more" aria-hidden="true">{photos.slice(1).map((p) => <li key={p.id}><img src={p.src} alt="" /></li>)}</ul>}
            <p className="tagline">{trade}</p>
            <strong>{name || 'Your business name'}</strong>
            <p className="pick-place"><Icon name="marker" />{[area, toPlace(city)].filter(Boolean).join(', ') || 'Your area and city'}</p>
            <p className="lp-hours">{hourName(+open)} to {hourName(+close)}{closedDay !== '-1' && `, closed ${DAYS[+closedDay]}`}</p>
            {about && <p className="lp-about">{about}</p>}
            {list.length > 0 && <ul className="lp-tags">{list.map((s, i) => <li key={i}>{s}</li>)}</ul>}
            <div className="lp-call"><span><Icon name="phone" fill />{mobile(phone) || 'Your number'}</span><span><Icon name="chat" />WhatsApp</span></div>
          </div>
        </div>
      </aside>
    </div>
  );
}
