import { useEffect } from 'react';

/**
 * Adds a robots noindex meta tag while the page has nothing to index
 * (the 404 page and posts that are not live yet), and removes it on unmount.
 */
export default function useNoIndex(enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);

    return () => {
      document.head.removeChild(meta);
    };
  }, [enabled]);
}