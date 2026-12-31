import { useSyncExternalStore } from 'react';

/* Businesses the visitor has circled. Kept in this browser only. */
const KEY = 'yp-circled';
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
let ids = read();
const listeners = new Set();
const tell = () => listeners.forEach((f) => f());
if (typeof window !== 'undefined') window.addEventListener('storage', (e) => { if (e.key === KEY) { ids = read(); tell(); } });

export function toggleCircle(id) {
  ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* storage blocked */ }
  tell();
}
export const useCircled = () => useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, () => ids);
