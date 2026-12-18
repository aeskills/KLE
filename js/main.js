/**
 * Application Bootstrap for KLE X Adobe Express for Education.
 */
import { SITE_CONFIG } from '../config/site.config.js';
import { createRouter } from './router.js';
import { renderHeader, showYoutubeTooltip } from './components/Header.js';
import { renderFooter } from './components/Footer.js';
import { hideAppLoader } from './components/Skeleton.js';
import { showWelcomePromo } from './components/WelcomePromo.js';
import { renderStudentView } from './views/student.js';
import { renderEducatorView } from './views/educator.js';
import { renderNotFoundView } from './views/notFound.js';

function applyBrandColorOverrides(colors) {
  if (!colors || typeof colors !== 'object') return;
  const rootStyle = document.documentElement.style;
  const tokenBindings = [
    ['navy900', '--color-navy-900'],
    ['navy800', '--color-navy-800'],
    ['gold500', '--color-gold-500'],
    ['gold600', '--color-gold-600'],
    ['cream100', '--color-cream-100'],
    ['green600', '--color-green-600']
  ];

  tokenBindings.forEach(([key, cssVar]) => {
    const value = String(colors[key] || '').trim();
    if (value) {
      rootStyle.setProperty(cssVar, value);
    }
  });
}

function initOptionalAnalytics(measurementId) {
  const id = String(measurementId || '').trim();
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
  if (typeof window.gtag === 'function') return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id, { send_page_view: false });
}

function trackPageView(route, title) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_title: title,
    page_location: window.location.href,
    page_path: `${window.location.pathname}#${route}`
  });
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (
    window.location.protocol !== 'https:' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
  ) {
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Service worker registration is non-blocking
    });
  });
}

async function bootstrap() {
  applyBrandColorOverrides(SITE_CONFIG.brand.colors);
  initOptionalAnalytics(SITE_CONFIG.analytics?.ga4MeasurementId);

  const headerRoot = document.getElementById('header-root');
  const mainRoot = document.getElementById('main-content');
  const footerRoot = document.getElementById('footer-root');

  if (!headerRoot || !mainRoot || !footerRoot) return;

  footerRoot.innerHTML = renderFooter(SITE_CONFIG);

  const router = createRouter({
    defaultRoute: SITE_CONFIG.routes.defaultRoute,
    routes: {
      '/student': () => renderStudentView(mainRoot, SITE_CONFIG),
      '/educator': () => renderEducatorView(mainRoot, SITE_CONFIG)
    },
    notFoundHandler: () => renderNotFoundView(mainRoot, SITE_CONFIG),
    onBeforeRoute: (route) => {
      headerRoot.innerHTML = renderHeader(SITE_CONFIG, route);
    },
    onAfterRoute: (route, isKnown) => {
      const title = isKnown
        ? SITE_CONFIG.routes.titles[route] || SITE_CONFIG.brand.appName
        : SITE_CONFIG.routes.titles.notFound;
      document.title = title;
      trackPageView(route, title);
    }
  });

  await router.start();
  registerServiceWorker();

  const tooltipDuration = Number(SITE_CONFIG.header.youtubeTooltip?.durationMs) || 4000;

  // Reveal portal, then present the Welcome YouTube Promotion; once user continues
  // (or clicks anywhere outside), trigger the 4-second navbar YouTube timeline tooltip.
  window.requestAnimationFrame(() => {
    hideAppLoader();
    window.setTimeout(() => {
      showWelcomePromo(SITE_CONFIG, {
        onDismiss: () => {
          window.setTimeout(() => {
            showYoutubeTooltip(tooltipDuration);
          }, 180);
        }
      });
    }, 260);
  });
}

bootstrap();
