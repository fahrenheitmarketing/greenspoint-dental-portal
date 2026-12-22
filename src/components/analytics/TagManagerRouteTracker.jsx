import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Container loaded in index.html. Kept here so the SPA page views and the
// container snippet can never drift apart.
export const GTM_CONTAINER_ID = 'GTM-N9VBTSJ';

/**
 * Google Tag Manager only records the first page on its own. Every later
 * navigation in this single-page app has to be pushed to the dataLayer so the
 * container can fire page_view tags for it.
 */
export default function TagManagerRouteTracker() {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // The container's own page-load trigger already covers the landing page.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const pagePath = `${location.pathname}${location.search}`;

    // Let the page's own title/meta effects settle before reading document.title.
    const timer = window.setTimeout(() => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'page_view',
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
        page_language: location.pathname.startsWith('/es') ? 'es' : 'en',
        gtm_container_id: GTM_CONTAINER_ID,
      });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
}