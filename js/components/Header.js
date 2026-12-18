/**
 * Sticky site header with KLE Karnataka heritage ribbon bar, brand identity,
 * YouTube Tutorials pill button, and Student | Educator segmented toggle.
 */
import { ICONS, escapeHtml, renderBrandNameHtml } from './icons.js';
import { renderToggle } from './Toggle.js';

export function renderHeader(config, activeRoute) {
  const activeAudience = activeRoute === '/educator' ? 'educator' : 'student';
  const shortParts = config.brand.shortName.split(' X ');
  const shortHtml =
    shortParts.length === 2
      ? `<span>${escapeHtml(shortParts[0])}</span><span class="brand-x">X</span><span>${escapeHtml(shortParts[1])}</span>`
      : escapeHtml(config.brand.shortName);

  const societyLine = config.brand.societyFullName
    ? `<span class="site-header__society">${escapeHtml(config.brand.societyFullName)}</span>`
    : '';

  return `
    <header class="site-header">
      <div class="tricolour-bar" aria-hidden="true"></div>
      <div class="site-header__inner">
        <a class="site-header__brand" href="#/student" aria-label="${escapeHtml(config.brand.appName)} — ${escapeHtml(config.brand.societyFullName || '')}">
          <img
            src="${escapeHtml(config.brand.emblemPath)}"
            alt="${escapeHtml(config.brand.emblemAlt)}"
            class="site-header__emblem"
            width="42"
            height="42"
          />
          <span class="site-header__brand-text">
            <span class="site-header__title">
              <span class="site-header__title-full">${renderBrandNameHtml(config.brand)}</span>
              <span class="site-header__title-short">${shortHtml}</span>
            </span>
            ${societyLine}
          </span>
        </a>

        <div class="site-header__actions">
          <a
            href="${escapeHtml(config.header.youtubeChannelUrl)}"
            class="btn btn--youtube"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${ICONS.youtubePlay}
            <span>${escapeHtml(config.header.youtubeButtonLabel)}</span>
          </a>

          ${renderToggle({
            items: config.header.audienceToggle,
            activeId: activeAudience
          })}
        </div>
      </div>
    </header>
  `;
}
