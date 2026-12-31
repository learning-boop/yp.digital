import { useRef, useState } from 'react';
import { MAX_PHOTOS } from '../lib/photoRules.js';
import { shrink } from '../lib/shrink.js';
import { Icon } from './Icons.jsx';

let made = 0;

/** Choose or drop photos. The first one is the main photo. photos: [{ id, src }] */
export default function PhotoPicker({ photos, setPhotos, onBusy }) {
  const input = useRef(null);
  const [problems, setProblems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [said, setSaid] = useState('');
  const left = MAX_PHOTOS - photos.length;

  const add = async (files) => {
    if (busy || !files.length) return;
    setBusy(true); onBusy(true); setProblems([]); setSaid('');
    const bad = [], good = [];
    for (const file of files) {
      if (good.length >= left) { bad.push(`You can add up to ${MAX_PHOTOS} photos. The rest were left out.`); break; }
      try {
        const src = await shrink(file); // one at a time, so a basic phone doesn't run out of memory
        if ([...photos, ...good].some((p) => p.src === src)) bad.push(`${file.name} is already added.`);
        else good.push({ id: ++made, src });
      } catch (err) { bad.push(err.message); }
    }
    setPhotos((now) => [...now, ...good].slice(0, MAX_PHOTOS));
    setProblems(bad);
    if (good.length) setSaid(good.length === 1 ? 'Photo added.' : `${good.length} photos added.`);
    setBusy(false); onBusy(false);
  };
  const remove = (id) => { setPhotos((now) => now.filter((p) => p.id !== id)); setProblems([]); setSaid('Photo removed.'); input.current?.focus(); };
  const lead = (p) => { setPhotos((now) => [p, ...now.filter((x) => x.id !== p.id)]); setSaid('Main photo changed.'); };

  return (
    <div className="shots">
      <label className={`shots-drop${over ? ' over' : ''}${left ? '' : ' full'}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (left) add([...e.dataTransfer.files]); }}>
        <input ref={input} type="file" accept="image/*" multiple aria-describedby="shots-help" aria-disabled={busy || !left}
          onClick={(e) => { if (busy || !left) e.preventDefault(); }}
          onChange={(e) => { add([...e.target.files]); e.target.value = ''; }} />
        <i><Icon name="camera" /></i>
        <strong>{busy ? 'Getting your photos ready' : left ? 'Add photos' : `All ${MAX_PHOTOS} photos added`}</strong>
        <span id="shots-help">{left ? `Your shop, your work or your products. Up to ${MAX_PHOTOS}.` : 'Remove one to add another.'}</span>
      </label>
      <div role="alert">{problems.map((t, i) => <p key={i} className="err">{t}</p>)}</div>
      <p className="sr" role="status">{said}</p>
      {photos.length > 0 && (
        <ul>{photos.map((p, i) => (
          <li key={p.id}>
            <img src={p.src} alt={`Your photo ${i + 1}`} />
            <button type="button" className="shots-x" aria-label={`Remove photo ${i + 1}`} onClick={() => remove(p.id)}><Icon name="close" /></button>
            {i === 0 ? <b>Main photo</b> : <button type="button" className="shots-main" aria-label={`Make photo ${i + 1} the main photo`} onClick={() => lead(p)}>Make main</button>}
          </li>
        ))}</ul>
      )}
      <p className="shots-note">Use only photos you took or have permission to use. We check them before they go on the site.</p>
    </div>
  );
}
