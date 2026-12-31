import { useEffect, useState } from 'react';
import Band from '../components/Band.jsx';
import { Icon } from '../components/Icons.jsx';
import { CHECKS } from '../components/Listings.jsx';
import { admin } from '../lib/api.js';
import { DAYS, clock } from '../lib/hours.js';
import { businessUrl, callUrl } from '../lib/links.js';
import { useMeta } from '../lib/useMeta.js';

const TABS = [['new', 'Waiting', 'Nothing is waiting. New shops from the Add business form appear here.'], ['approved', 'On the website', 'No shop is approved yet.'], ['rejected', 'Rejected', 'Nothing is rejected.']];
const HELP = ['I called and the owner answered', 'I checked the address', 'I saw a registration paper'];
const when = (t) => new Date(t).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

function SignIn({ onDone }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try { await admin('login', { password }); await onDone(); } catch (err) { setError(err.message); setBusy(false); }
  };
  return (
    <form className="gate" onSubmit={submit}>
      <div className="fld">
        <label htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" autoComplete="current-password" required value={password} aria-invalid={!!error} aria-describedby="admin-error" onChange={(e) => { setPassword(e.target.value); setError(''); }} />
        <p id="admin-error" role="alert">{error && <span className="err">{error}</span>}</p>
      </div>
      <button className="btn" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button>
    </form>
  );
}

function Card({ b, twins, busy, onDecide }) {
  const [checks, setChecks] = useState(b.checks.map(Boolean));
  const [shown, setShown] = useState(b.photos.filter((p) => p.shown).map((p) => p.id));
  const [popular, setPopular] = useState(b.popular);
  const live = b.status === 'approved';
  const changed = checks.some((c, i) => c !== !!b.checks[i]) || b.photos.some((p) => p.shown !== shown.includes(p.id)) || popular !== b.popular;
  return (
    <li className="ask">
      <div>
        <h3>{b.name}</h3>
        <p>{b.trade} in {b.area}, {b.city}, {b.state}</p>
        <a className="btn" href={callUrl(b)} aria-label={`Call ${b.name} on ${b.phone}`}><Icon name="phone" />{b.phone}</a>
        {twins.length > 0 && <p className="twin">Same number as {twins.map((t) => t.name).join(', ')}. It may be a repeat.</p>}
      </div>
      <dl>
        <div><dt>Hours</dt><dd>{clock(b.open)} to {b.close === 24 ? 'midnight' : clock(b.close)}{b.closedDay >= 0 && `, closed ${DAYS[b.closedDay]}`}</dd></div>
        <div><dt>About</dt><dd>{b.about || 'Not given'}</dd></div>
        <div><dt>Services</dt><dd>{b.services.join(', ') || 'Not given'}</dd></div>
        <div><dt>Sent</dt><dd>{when(b.receivedAt)}</dd></div>
      </dl>
      {b.photos.length > 0 && (
        <fieldset className="ask-photos">
          <legend>Photos from the owner</legend>
          <ul>{b.photos.map((p, i) => (
            <li key={p.id}>
              <a href={`/api/admin/photo/${p.id}.jpg`} target="_blank" rel="noreferrer"><img src={`/api/admin/photo/${p.id}.jpg`} alt={`Photo ${i + 1} from ${b.name}. Opens full size`} loading="lazy" /></a>
              <label><input type="checkbox" checked={shown.includes(p.id)} disabled={b.status === 'rejected'} onChange={(e) => setShown(e.target.checked ? [...shown, p.id] : shown.filter((x) => x !== p.id))} /><span>Show<span className="sr"> photo {i + 1}</span></span></label>
            </li>
          ))}</ul>
        </fieldset>
      )}
      {b.status === 'rejected' ? (
        <div className="ask-do"><button type="button" className="btn line" disabled={busy} onClick={() => onDecide(b, 'wait')}>Move back to waiting</button></div>
      ) : (
        <div className="ask-do">
          <fieldset>
            <legend>What did you check?</legend>
            {CHECKS.map((c, i) => (
              <label key={c}><input type="checkbox" checked={checks[i]} onChange={(e) => setChecks(checks.map((x, j) => (j === i ? e.target.checked : x)))} /><span><b>{c}</b>{HELP[i]}</span></label>
            ))}
          </fieldset>
          <fieldset>
            <legend>On the home page</legend>
            <label><input type="checkbox" checked={popular} onChange={(e) => setPopular(e.target.checked)} /><span><b>Popular</b>Show it in the Popular shops box</span></label>
          </fieldset>
          {live && <a className="btn line" href={businessUrl({ id: b.slug })}>See its page</a>}
          {(!live || changed) && <button type="button" className="btn" disabled={busy || !checks[0]} onClick={() => onDecide(b, 'approve', checks, shown, popular)}>{live ? 'Save changes' : 'Approve'}</button>}
          <button type="button" className="btn line" disabled={busy} onClick={() => onDecide(b, live ? 'wait' : 'reject')}>{live ? 'Take off the website' : 'Reject'}</button>
          {!checks[0] && <p className="hint">Call the number and tick Phone to approve.</p>}
        </div>
      )}
    </li>
  );
}

export default function Admin() {
  useMeta('Approve shops | yp.digital', '');
  const [list, setList] = useState(null); // null until signed in
  const [state, setState] = useState('loading'); // loading, gate, ready, failed
  const [tab, setTab] = useState('new');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try { setList((await admin('listings')).listings); setState('ready'); } catch (err) { setNote(err.message); setState(err.status === 401 ? 'gate' : 'failed'); }
  };
  useEffect(() => {
    load();
    const tag = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
    document.head.append(tag);
    return () => tag.remove();
  }, []);

  const decide = async (b, action, checks, photos, popular) => {
    setBusy(true);
    try {
      setList((await admin('decide', { id: b.id, action, checks, photos, popular })).listings);
      setNote(action === 'approve' ? `${b.name} is on the website.` : action === 'reject' ? `${b.name} is rejected.` : `${b.name} is back in Waiting.`);
    } catch (err) { setNote(err.message); if (err.status === 401) setState('gate'); }
    setBusy(false);
  };
  const signOut = async () => { try { await admin('logout', {}); } catch { /* signed out already */ } setList(null); setState('gate'); };

  const shown = list?.filter((b) => b.status === tab) || [];
  return (
    <>
      <Band title="Approve shops" lead="Call each new shop, look at the photos, tick what you checked, then approve it." />
      <div className="wrap body">
        {state === 'gate' && <SignIn onDone={async () => { setNote(''); await load(); }} />}
        {state === 'failed' && <div className="empty"><p role="alert">{note}</p><button type="button" className="btn" onClick={load}>Try again</button></div>}
        {state === 'ready' && (
          <>
            <div className="ask-tabs">
              {TABS.map(([key, name]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => { setTab(key); setNote(''); }}>{name} <b>{list.filter((b) => b.status === key).length}</b></button>)}
              <button type="button" className="out" onClick={signOut}>Sign out</button>
            </div>
            <p className="msg" role="status">{note}</p>
            {shown.length ? (
              <ul className="asks">{shown.map((b) => <Card key={`${b.id} ${b.checks} ${b.photos.map((p) => +p.shown)} ${b.popular}`} b={b} busy={busy} onDecide={decide} twins={list.filter((x) => x.id !== b.id && x.phone === b.phone && x.status !== 'rejected')} />)}</ul>
            ) : <div className="empty"><p>{TABS.find(([key]) => key === tab)[2]}</p></div>}
          </>
        )}
      </div>
    </>
  );
}
