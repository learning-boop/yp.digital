import { Link } from 'react-router';
import { GLYPHS } from '../lib/data.js';

const SHOP = '<path d="M6 6h36l3 13a6 6 0 0 1-5 5v19H8V24a6 6 0 0 1-5-5zm8 20v11h9V26zm14 0v17h7V26z" fill-rule="evenodd"/>';
export const glyphOf = (trade) => GLYPHS[trade] || SHOP;
export const Glyph = ({ trade }) => <svg className="glyph" viewBox="0 0 48 48" aria-hidden="true" dangerouslySetInnerHTML={{ __html: glyphOf(trade) }} />;

/** Yellow, black or white card, always the same for the same name */
export const tint = (name) => `t${[...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % 3}`;

export const Logo = () => (
  <Link className="logo" to="/" aria-label="yp.digital home">
    <img src="/images/logo.webp" width="840" height="303" alt="" />
  </Link>
);
