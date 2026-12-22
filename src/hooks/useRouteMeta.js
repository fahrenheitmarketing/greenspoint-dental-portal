import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyRouteMeta, serviceAreaAlternates, setAlternates } from '@/lib/routeMeta';

/**
 * Applies the central title, meta description, canonical URL and hreflang
 * alternates for the current static route.
 *
 * Routes without an entry (blog posts, neighborhood pages) keep their own
 * title and description; here we only reset the alternates, rebuilding them for
 * neighborhood pages. Also keeps <html lang> in step with the page language.
 */
export default function useRouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    // index.html ships lang="en", so Spanish pages have to override it.
    document.documentElement.lang = path === '/es' || path.startsWith('/es/') ? 'es' : 'en';
    const applied = applyRouteMeta(path);
    if (!applied) setAlternates(serviceAreaAlternates(path));
  }, [pathname]);
}