import { glyphOf } from './Bits.jsx';

const N = '#0b0b0b', Y = '#fdbd00';
// Parts that stand against the card behind them take their colour from the card (see --out, --side in styles.css)
const OUT = 'var(--out)', SIDE = 'var(--side)', SIDEWIN = 'var(--sidewin)';
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

/** A shop with homes above it, drawn from the business name: the same name always gives the same building. */
export default function Building({ name, trade, seed = name }) {
  const h = hash(seed), pick = (shift, n) => (h >>> shift) % n;
  const kind = pick(3, 3), floors = 3 + pick(7, 3), bays = 3 + pick(11, 2), tree = pick(14, 3), roof = pick(17, 3), stripes = pick(20, 2);
  const w = 190 + pick(23, 3) * 10, x = 150 - w / 2, FH = 58, SH = 104, G = 430;
  const shopTop = G - SH, top = shopTop - floors * FH, side = 34, r = x + w;
  const bw = (w - 16) / bays;
  const sign = name.trim() || 'Your name here';
  const size = Math.min(17, ((w - 52) / sign.length) * 1.850);

  const win = (i, f) => {
    const wx = x + 8 + i * bw + 6, ww = bw - 12, y = shopTop - (f + 1) * FH + 11, hh = 34;
    const lit = (h >>> ((i * 5 + f * 3) % 27)) % 5 === 0;
    const shape = kind === 1 ? `M${wx} ${y + hh}V${y + 9}a${ww / 2} 11 0 0 1 ${ww} 0V${y + hh}z` : `M${wx} ${y}h${ww}v${hh}h${-ww}z`;
    return (
      <g key={`${i}-${f}`}>
        <path d={shape} fill={N} stroke="#fff" strokeWidth="2.500" />
        {lit && <path d={shape} fill={Y} />}
        <path d={`M${wx + ww * 0.500} ${y + (kind === 1 ? -1 : 0)}V${y + hh}M${wx} ${y + 13}h${ww}`} stroke="#fff" strokeWidth="1.300" />
        {(i + f + pick(5, 3)) % 4 === 0 && <g><rect x={wx + ww - 17} y={y + hh + 3} width="17" height="10" rx="1.500" fill="#fff" stroke={N} /><circle cx={wx + ww - 11} cy={y + hh + 8} r="3.200" fill="none" stroke={N} /></g>}
      </g>
    );
  };
  const balcony = (f) => {
    const y = shopTop - f * FH - 6, from = kind === 2 ? x + 8 : x - 7, len = kind === 2 ? bw * (bays - 1) : w + 11;
    return (
      <g key={f}>
        <rect x={from} y={y + 4} width={len} height="9" fill={N} />
        <rect x={from} y={y} width={len} height="5" fill="#fff" />
        <path d={Array.from({ length: Math.floor(len / 6) }, (_, i) => `M${from + 3 + i * 6} ${y - 15}v15`).join('')} stroke={N} strokeWidth="1" />
        <path d={`M${from} ${y - 15}h${len}`} stroke={N} strokeWidth="2" />
        {(f + pick(9, 2)) % 2 === 0 && <path d={`M${from + 13} ${y - 13}c-7-5-6-13 0-14 0-6 9-7 10-1 7 0 8 9 2 15z`} fill={N} />}
      </g>
    );
  };
  const scallops = 9, sw = (w + 10) / scallops, ay = shopTop + 27;
  return (
    <svg className="building" viewBox={`0 0 320 ${G}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {roof === 0 && <g><path d={`M${x + 34} ${top - 8}v-20M${x + 66} ${top - 8}v-20`} stroke={OUT} strokeWidth="3" /><rect x={x + 26} y={top - 60} width="48" height="36" rx="6" fill={OUT} /><path d={`M${x + 26} ${top - 49}h48M${x + 26} ${top - 37}h48`} stroke={SIDEWIN} /></g>}
      {roof === 1 && <g><rect x={x + w - 82} y={top - 46} width="58" height="42" fill="#fff" stroke={N} /><path d={`M${x + w - 24} ${top - 46}l14 6v36h-14z`} fill={SIDE} /><rect x={x + w - 66} y={top - 33} width="17" height="29" fill={N} /><rect x={x + w - 87} y={top - 50} width="68" height="6" fill={N} /></g>}
      {roof === 2 && <g>{[0, 1, 2].map((i) => <path key={i} d={`M${x + 22 + i * 45} ${top - 8}l12-22h32l-12 22z`} fill={OUT} stroke="#fff" strokeWidth="1.500" />)}</g>}
      <path d={`M${r} ${top}l${side} 15V${G - 7}L${r} ${G}z`} fill={SIDE} />
      {Array.from({ length: floors }, (_, f) => <path key={f} d={`M${r + 10} ${shopTop - (f + 1) * FH + 18}l14 4v28l-14-2z`} fill={SIDEWIN} />)}
      <rect x={x} y={top} width={w} height={G - top} fill="#fff" stroke={N} strokeWidth="1.500" />
      {Array.from({ length: floors }, (_, f) => Array.from({ length: bays }, (_, i) => win(i, f)))}
      {Array.from({ length: floors - 1 }, (_, f) => balcony(f + 1))}
      <path d={`M${x - 5} ${top - 9}h${w + 10}v11h${-w - 10}z`} fill="#fff" /><path d={`M${r + 5} ${top - 9}l${side} 15v9l${-side} -13z`} fill={SIDE} /><rect x={x} y={top + 2} width={w} height="6" fill={N} />

      <rect x={x} y={shopTop} width={w} height={SH} fill={N} />
      <rect x={x + 10} y={shopTop + 36} width={w * 0.560} height={SH - 48} fill="#fff" /><rect x={x + 10} y={G - 12} width={w * 0.560} height="12" fill={Y} />
      <g transform={`translate(${x + 10 + w * 0.280 - 21} ${shopTop + 47})scale(.880)`} fill={N} dangerouslySetInnerHTML={{ __html: glyphOf(trade) }} />
      <rect x={x + w * 0.560 + 20} y={shopTop + 36} width={w * 0.440 - 30} height={SH - 36} fill={Y} /><path d={`M${x + w * 0.780 + 5} ${shopTop + 36}V${G}`} stroke={N} strokeWidth="3" /><path d={`M${x + w * 0.780} ${shopTop + 66}v14M${x + w * 0.780 + 10} ${shopTop + 66}v14`} stroke="#fff" strokeWidth="2" />
      {Array.from({ length: scallops }, (_, i) => <path key={i} d={`M${x - 5 + i * sw} ${ay - 5}h${sw}v13a${sw / 2} 7 0 0 1 ${-sw} 0z`} fill={(i + stripes) % 2 ? '#fff' : Y} />)}
      <rect x={x - 7} y={shopTop - 6} width={w + 14} height="31" rx="3" fill={N} />
      <text x={x + w / 2} y={shopTop + 9.500} textAnchor="middle" dominantBaseline="central" fill={Y} fontFamily="Inter,sans-serif" fontWeight="600" fontSize={size}>{sign}</text>

      {tree === 0 && <g><path d="M291 430c-3-60 2-120-3-176" stroke={OUT} strokeWidth="6" fill="none" /><g fill={OUT}>{[-165, -130, -90, -50, -15, 20, 195].map((a) => <path key={a} transform={`translate(288 254)rotate(${a})`} d="M0 0C14-15 36-13 47 4 33-3 17-2 0 4z" />)}</g></g>}
      {tree === 1 && <g><path d="M20 430v-62" stroke={OUT} strokeWidth="6" /><path d="M20 384c-28 2-34-26-18-38-6-22 16-34 28-22 20-6 32 16 20 30 8 18-10 34-30 30z" fill={OUT} /></g>}
      <g fill={OUT}><path d={`M${x - 14} 430l-3-17h20l-3 17z`} /><path d={`M${x - 8} 414c-13-7-11-22-4-24 3 5 5 9 5 14 2-8 7-13 12-13 3 9-2 19-9 23z`} /></g>
    </svg>
  );
}
