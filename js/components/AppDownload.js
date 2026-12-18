/**
 * Shared "Download the App" section for both Student and Educator pages.
 * Renders audience-specific wording, official store links, and interactive
 * Android & iOS QR tiles that open an enlarged image modal.
 */
import { ICONS, escapeHtml } from './icons.js';
import { openModal } from './Modal.js';

export function renderAppDownload({ config, audience }) {
  const appCfg = config.appDownload;
  const copy = appCfg.audiences[audience] || appCfg.audiences.student;
  const playUrl = config.links[appCfg.googlePlay.hrefKey];
  const iosUrl = config.links[appCfg.appStore.hrefKey];

  return `
    <section class="section section--tinted" aria-labelledby="download-app-heading">
      <div class="container">
        <div class="app-download" data-app-download>
          <div class="app-download__copy">
            <span class="section-pill section-pill--gold">${escapeHtml(copy.badge)}</span>
            <h2 id="download-app-heading" class="app-download__heading">${escapeHtml(copy.heading)}</h2>
            <p class="app-download__text">${escapeHtml(copy.paragraph)}</p>

            <div class="store-buttons">
              <a
                href="${escapeHtml(playUrl)}"
                class="store-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="store-btn__icon" aria-hidden="true">${ICONS.googlePlay}</span>
                <span class="store-btn__text">
                  <span class="store-btn__top">${escapeHtml(appCfg.googlePlay.topText)}</span>
                  <span class="store-btn__main">${escapeHtml(appCfg.googlePlay.mainText)}</span>
                </span>
              </a>

              <a
                href="${escapeHtml(iosUrl)}"
                class="store-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="store-btn__icon" aria-hidden="true">${ICONS.apple}</span>
                <span class="store-btn__text">
                  <span class="store-btn__top">${escapeHtml(appCfg.appStore.topText)}</span>
                  <span class="store-btn__main">${escapeHtml(appCfg.appStore.mainText)}</span>
                </span>
              </a>
            </div>
          </div>

          <div class="card qr-card">
            <h3 class="qr-card__title">${escapeHtml(appCfg.qrCardTitle)}</h3>
            <p class="qr-card__sub">${escapeHtml(appCfg.qrCardSubtitle)}</p>

            <div class="qr-tiles">
              <button
                type="button"
                class="qr-tile"
                data-qr-modal="android"
                aria-label="Enlarge Android Google Play QR code"
              >
                <span class="qr-tile__zoom" aria-hidden="true">${ICONS.enlarge}</span>
                <span class="qr-tile__frame">
                  <img
                    src="${escapeHtml(appCfg.googlePlay.qrPath)}"
                    alt="${escapeHtml(appCfg.googlePlay.qrAlt)}"
                    class="qr-tile__img"
                    width="160"
                    height="160"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span class="qr-tile__label">${escapeHtml(appCfg.googlePlay.qrLabel)}</span>
              </button>

              <button
                type="button"
                class="qr-tile"
                data-qr-modal="ios"
                aria-label="Enlarge iOS App Store QR code"
              >
                <span class="qr-tile__zoom" aria-hidden="true">${ICONS.enlarge}</span>
                <span class="qr-tile__frame">
                  <img
                    src="${escapeHtml(appCfg.appStore.qrPath)}"
                    alt="${escapeHtml(appCfg.appStore.qrAlt)}"
                    class="qr-tile__img"
                    width="160"
                    height="160"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span class="qr-tile__label">${escapeHtml(appCfg.appStore.qrLabel)}</span>
              </button>
            </div>

            <p class="qr-card__caption">${escapeHtml(appCfg.qrCaption)}</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function mountAppDownload(container, config) {
  const root = container.querySelector('[data-app-download]');
  if (!root) return;

  const appCfg = config.appDownload;

  root.querySelectorAll('[data-qr-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-qr-modal');
      const isAndroid = target === 'android';
      const item = isAndroid ? appCfg.googlePlay : appCfg.appStore;
      const storeUrl = config.links[item.hrefKey];

      openModal({
        title: `${item.qrLabel} — Adobe Express`,
        size: 'sm',
        triggerEl: btn,
        bodyHtml: `
          <div class="modal-image-wrap">
            <img
              src="${escapeHtml(item.qrPath)}"
              alt="${escapeHtml(item.qrAlt)}"
              class="modal-image-wrap__img modal-image-wrap__img--qr"
            />
            <p class="modal-image-wrap__caption">
              Scan this code with your phone camera to install Adobe Express from ${escapeHtml(item.mainText)}.
            </p>
            <a
              href="${escapeHtml(storeUrl)}"
              class="btn btn--navy"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Open ${escapeHtml(item.mainText)}</span>
              ${ICONS.arrowUpRight}
            </a>
          </div>
        `
      });
    });
  });
}
