/**
 * KLE X Adobe Express for Education — Service Worker
 * Caches app shell assets only. Never caches submission requests or third-party API calls.
 */

const CACHE_NAME = 'kle-adobe-express-shell-v16';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './config/site.config.js',
  './css/theme.css',
  './css/components.css',
  './css/app.css',
  './js/main.js',
  './js/router.js',
  './js/views/student.js',
  './js/views/educator.js',
  './js/views/notFound.js',
  './js/components/Header.js',
  './js/components/Toggle.js',
  './js/components/HeroCarousel.js',
  './js/components/SectionHeading.js',
  './js/components/VideoSlot.js',
  './js/components/Modal.js',
  './js/components/Toast.js',
  './js/components/Chip.js',
  './js/components/IdeasList.js',
  './js/components/ActivityCard.js',
  './js/components/StudentDetailsForm.js',
  './js/components/ProgressBar.js',
  './js/components/ContentCard.js',
  './js/components/AppDownload.js',
  './js/components/Footer.js',
  './js/components/Skeleton.js',
  './js/components/WelcomePromo.js',
  './js/services/submissionService.js',
  './js/services/adapters/mockAdapter.js',
  './js/services/adapters/appsScriptAdapter.js',
  './js/utils/certificatePng.js',
  './assets/img/emblem.svg',
  './assets/img/doodle-pattern.svg',
  './assets/img/certificate-template.png',
  './assets/img/how-to-login-thumb.jpg',
  './assets/img/cpd-portal-thumb.png',
  './assets/img/cpd-certificate-thumb.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Never intercept non-GET requests (such as form/activity submissions)
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never cache Apps Script or third-party endpoints
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/exec') || url.searchParams.has('submission')) return;

  // Network-first for HTML & config so brand/content updates propagate swiftly
  if (
    request.mode === 'navigate' ||
    url.pathname.endsWith('index.html') ||
    url.pathname.endsWith('site.config.js')
  ) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((res) => res || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate for static app shell assets
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })
  );
});
