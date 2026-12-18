/**
 * Sticky site header with KLE Karnataka heritage ribbon bar, brand identity,
 * YouTube Tutorials pill button (Create Joy Happiness) with 4-second timeline tooltip,
 * and Student | Educator segmented toggle.
 */
import { ICONS, escapeHtml, renderBrandNameHtml } from './icons.js';
import { renderToggle } from './Toggle.js';

let tooltipTimerId = null;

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

  const tooltipCfg = config.header.youtubeTooltip || {
    eyebrow: 'Create Joy Happiness',
    message: 'Follow the channel and use Adobe Express independently.',
    durationMs: 4000
  };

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
          <div class="site-header__yt-wrap" data-yt-wrap>
            <a
              href="${escapeHtml(config.header.youtubeChannelUrl)}"
              class="btn btn--youtube"
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="yt-channel-tooltip"
              title="${escapeHtml(config.header.youtubeChannelName || 'Create Joy Happiness')} — ${escapeHtml(tooltipCfg.message)}"
            >
              ${ICONS.youtubePlay}
              <span>${escapeHtml(config.header.youtubeButtonLabel)}</span>
            </a>

            <div
              id="yt-channel-tooltip"
              class="yt-tooltip"
              role="tooltip"
              aria-hidden="true"
              data-yt-tooltip
            >
              <span class="yt-tooltip__arrow" aria-hidden="true"></span>
              <div class="yt-tooltip__body">
                <span class="yt-tooltip__icon" aria-hidden="true">${ICONS.youtubePlay}</span>
                <div class="yt-tooltip__copy">
                  <strong class="yt-tooltip__eyebrow">${escapeHtml(tooltipCfg.eyebrow)}</strong>
                  <p class="yt-tooltip__text">${escapeHtml(tooltipCfg.message)}</p>
                </div>
                <button
                  type="button"
                  class="yt-tooltip__close"
                  data-yt-tooltip-close
                  aria-label="Dismiss tip"
                >
                  ${ICONS.close}
                </button>
              </div>
              <div class="yt-tooltip__timeline" aria-hidden="true">
                <span class="yt-tooltip__timeline-fill" data-yt-timeline></span>
              </div>
            </div>
          </div>

          ${renderToggle({
            items: config.header.audienceToggle,
            activeId: activeAudience
          })}
        </div>
      </div>
    </header>
  `;
}

export function hideYoutubeTooltip() {
  if (tooltipTimerId) {
    window.clearTimeout(tooltipTimerId);
    tooltipTimerId = null;
  }
  const tooltip = document.querySelector('[data-yt-tooltip]');
  if (!tooltip) return;
  tooltip.classList.remove('is-visible', 'is-timed');
  tooltip.setAttribute('aria-hidden', 'true');
}

export function showYoutubeTooltip(durationMs = 4000) {
  const tooltip = document.querySelector('[data-yt-tooltip]');
  const fill = document.querySelector('[data-yt-timeline]');
  const closeBtn = document.querySelector('[data-yt-tooltip-close]');
  if (!tooltip) return;

  hideYoutubeTooltip();

  const ms = Number(durationMs) || 4000;
  tooltip.style.setProperty('--yt-tooltip-duration', `${ms}ms`);

  // Force animation restart cleanly
  if (fill) {
    fill.style.animation = 'none';
    void fill.offsetWidth;
    fill.style.animation = '';
  }

  tooltip.classList.add('is-visible', 'is-timed');
  tooltip.setAttribute('aria-hidden', 'false');

  closeBtn?.addEventListener('click', hideYoutubeTooltip, { once: true });

  tooltipTimerId = window.setTimeout(() => {
    hideYoutubeTooltip();
  }, ms);
}
