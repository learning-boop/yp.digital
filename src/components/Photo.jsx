import { useState } from 'react';
import { Glyph } from './Bits.jsx';

/** A photo saved in two sizes: file.webp and file-small.webp. An owner's own photo comes as one file. If it can't load, the trade's symbol shows instead. */
export default function Photo({ file, trade, sizes = '(max-width: 640px) 94vw, (max-width: 1000px) 47vw, 32vw', eager }) {
  const [failed, setFailed] = useState(false);
  if (!file || failed) return <span className="photo none"><Glyph trade={trade} /></span>;
  const own = /^(data:|\/api\/)/.test(file);
  return <img className="photo" {...(own ? { src: file } : { src: `${file}.webp`, srcSet: `${file}-small.webp 540w, ${file}.webp 1080w`, sizes })} alt="" draggable="false" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />;
}
