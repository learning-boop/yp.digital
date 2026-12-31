/** A drawn street map with a pin. It is only a picture: the link around it opens the real map. */
export default function MapArt() {
  return (
    <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path fill="#f3f3f5" d="M0 0h400v210H0z" />
      <path fill="#fee9a8" d="M24 128h92v62H24zM282 18h96v54h-96z" />
      <g fill="none" stroke="#fff"><path strokeWidth="17" d="M-10 104 410 62M146-10l34 230" /><path strokeWidth="9" d="M-10 38 410 4M-10 178l420-46M58-10l30 230M262-10l30 230M352-10l26 230" /></g>
      <path fill="none" stroke="#fdbd00" strokeWidth="6" d="M-10 104 410 62" />
      <ellipse cx="200" cy="140" rx="17" ry="5" fill="#0b0b0b" opacity=".18" />
      <path fill="#0b0b0b" d="M200 138s-32-28-32-54a32 32 0 0 1 64 0c0 26-32 54-32 54z" /><circle cx="200" cy="84" r="12" fill="#fdbd00" />
    </svg>
  );
}
