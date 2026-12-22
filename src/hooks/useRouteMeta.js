import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyRouteMeta, clearAlternates } from '@/lib/routeMeta';

/**
 * Applies the central title, meta description, canonical URL and hreflang
 * alternates for the current static route.
 *
 * Routes without an entry (blog posts, neighborhood pages) keep their own
 * metadata; for those we only drop stale alternates left by the previous page.
 */
export default function useRouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const applied = applyRouteMeta(path);
    if (!applied) clearAlternates();
  }, [pathname]);
}