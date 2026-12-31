import { useEffect, useState } from 'react';

/** useState that survives a page reload in this tab. */
export function useDraft(key, initial) {
  const [v, set] = useState(() => { try { return sessionStorage.getItem(`yp-${key}`) ?? initial; } catch { return initial; } });
  useEffect(() => { try { sessionStorage.setItem(`yp-${key}`, v); } catch { /* storage blocked */ } }, [key, v]);
  return [v, set];
}
