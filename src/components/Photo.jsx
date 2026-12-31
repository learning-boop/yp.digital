import { useState } from 'react';
import { Glyph } from './Bits.jsx';

/** A photo saved in two sizes: file.webp and file-small.webp. If it can't load, the trade's symbol shows instead. */
export default function Photo({ file, trade, sizes = '(max-width: 640px) 94vw, (max-width: 1000px) 47vw, 32vw', eager }) {
  const [failed, setFailed] = useState(false);
  if (!file || failed) return <span className="photo none"><Glyph trade={trade} /></span>;
  return <img className="photo" src={`${file}.webp`} srcSet={`${file}-small.webp 540w, ${file}.webp 1080w`} sizes={sizes} alt="" draggable="false" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />;
}
