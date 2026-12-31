import { useEffect } from 'react';

/** Sets the browser tab title and the page description. */
export function useMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
