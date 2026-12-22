import { useEffect } from 'react';
import { clearAlternates, setCanonical } from '@/lib/routeMeta';
import { SHEET_META } from '@/lib/sheetMeta';

/**
 * Sets the document title and meta description for the current page,
 * points the canonical URL at the page's own path, then restores the
 * previous values on unmount.
 */
export default function usePageMeta(fallback) {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const title = SHEET_META[path]?.title || fallback.title;
  const description = SHEET_META[path]?.description || fallback.description;

  useEffect(() => {
    if (!title) return undefined;

    setCanonical(path);
    clearAlternates();

    const previousTitle = document.title;
    const tag = document.querySelector('meta[name="description"]');
    const previousDescription = tag ? tag.getAttribute('content') : null;

    document.title = title;
    if (tag && description) {
      tag.setAttribute('content', description);
    }

    return () => {
      document.title = previousTitle;
      if (tag && previousDescription !== null) {
        tag.setAttribute('content', previousDescription);
      }
    };
  }, [path, title, description]);
}