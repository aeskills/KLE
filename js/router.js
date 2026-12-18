/**
 * Hash Router for KLE X Adobe Express for Education.
 * Routes: #/student (default), #/educator, and NotFound fallback.
 */
import { closeModal } from './components/Modal.js';

export function parseHashRoute(hashStr, defaultRoute = '/student') {
  const cleaned = String(hashStr || '').replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return defaultRoute;
  }
  const [pathOnly] = cleaned.split('?');
  const normalized = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  return normalized.toLowerCase();
}

export function createRouter({ routes, notFoundHandler, onBeforeRoute, onAfterRoute, defaultRoute }) {
  let activeCleanup = null;

  const resolve = async () => {
    const route = parseHashRoute(window.location.hash, defaultRoute);

    // Ensure default route appears cleanly in URL hash
    if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
      window.history.replaceState(null, '', `#${defaultRoute}`);
    }

    closeModal();

    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }

    if (typeof onBeforeRoute === 'function') {
      onBeforeRoute(route);
    }

    const handler = routes[route] || notFoundHandler;
    const isKnown = Boolean(routes[route]);

    activeCleanup = (await handler(route)) || null;

    if (typeof onAfterRoute === 'function') {
      onAfterRoute(route, isKnown);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  window.addEventListener('hashchange', resolve);

  return {
    start: resolve,
    destroy: () => {
      window.removeEventListener('hashchange', resolve);
      if (typeof activeCleanup === 'function') {
        activeCleanup();
        activeCleanup = null;
      }
    }
  };
}
