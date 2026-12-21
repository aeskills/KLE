/**
 * Responsive 16:9 Video Slot component.
 * - When a URL + poster thumbnail are provided, renders a high-craft KLE click-to-play
 *   thumbnail facade with inline info overlay, switching seamlessly to an autoplaying
 *   responsive embed on click.
 * - When a URL is provided without a poster (e.g., modal video guides), renders the
 *   lazy-loaded responsive YouTube, Google Drive, or MP4 player directly.
 * - When empty, renders the "Tutorial video coming soon" placeholder.
 */
import { ICONS, escapeHtml } from './icons.js';
import { renderChip } from './Chip.js';

export function resolveVideoSource(rawUrl, { autoplay = false } = {}) {
  const url = String(rawUrl || '').trim();
  if (!url) return null;

  // Direct HTML5 Video (.mp4 / .webm / .ogg)
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { type: 'mp4', src: url };
  }

  // YouTube (watch, short, share, embed)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
  );
  if (ytMatch) {
    const query = autoplay ? 'autoplay=1&rel=0&modestbranding=1' : 'rel=0&modestbranding=1';
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?${query}`
    };
  }

  // Google Drive share link
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (driveMatch) {
    return {
      type: 'iframe',
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`
    };
  }

  // Generic embeddable HTTPS URL fallback
  if (/^https:\/\//i.test(url)) {
    return { type: 'iframe', src: url };
  }

  return null;
}

export function renderVideoSlot({
  url = '',
  badge = '',
  poster = '',
  posterAlt = '',
  durationBadge = '',
  overlayTitle = '',
  overlaySubtext = '',
  overlayTags = [],
  title = 'Tutorial video coming soon',
  subtext = 'A step-by-step video walkthrough will be available here shortly.',
  iframeTitle = 'Tutorial video player'
}) {
  const resolved = resolveVideoSource(url);
  const resolvedAutoplay = resolveVideoSource(url, { autoplay: true });

  const badgeHtml = badge
    ? renderChip({ text: badge, variant: 'must-watch', icon: ICONS.play })
    : '';

  // Rich Click-to-Play Thumbnail Facade with Info Overlay inside the Video Box
  if (resolved && poster) {
    const tagsHtml = (overlayTags || [])
      .map((tag) => `<span class="video-slot__tag">${escapeHtml(tag)}</span>`)
      .join('');

    return `
      <div class="video-slot video-slot--has-facade" data-video-slot>
        <button
          type="button"
          class="video-slot__facade"
          data-video-facade
          data-embed-type="${escapeHtml(resolvedAutoplay.type)}"
          data-embed-src="${escapeHtml(resolvedAutoplay.src)}"
          data-embed-title="${escapeHtml(iframeTitle)}"
          aria-label="Play video: ${escapeHtml(overlayTitle || iframeTitle)}"
        >
          <img
            src="${escapeHtml(poster)}"
            alt="${escapeHtml(posterAlt || overlayTitle || iframeTitle)}"
            class="video-slot__poster"
            loading="eager"
            decoding="sync"
          />
          <span class="video-slot__scrim" aria-hidden="true"></span>

          <span class="video-slot__top-bar">
            <span class="video-slot__top-left">${badgeHtml}</span>
            ${
              durationBadge
                ? `<span class="video-slot__duration">${escapeHtml(durationBadge)}</span>`
                : ''
            }
          </span>

          <span class="video-slot__center-play" aria-hidden="true">
            <span class="video-slot__center-play-btn">${ICONS.play}</span>
          </span>

          <span class="video-slot__info">
            ${overlayTitle ? `<span class="video-slot__info-title">${escapeHtml(overlayTitle)}</span>` : ''}
            ${overlaySubtext ? `<span class="video-slot__info-text">${escapeHtml(overlaySubtext)}</span>` : ''}
            ${tagsHtml ? `<span class="video-slot__tags">${tagsHtml}</span>` : ''}
          </span>
        </button>
      </div>
    `;
  }

  const floatingBadgeHtml = badge ? `<div class="video-slot__badge">${badgeHtml}</div>` : '';

  if (resolved?.type === 'mp4') {
    return `
      <div class="video-slot">
        ${floatingBadgeHtml}
        <video
          class="video-slot__video"
          controls
          preload="metadata"
          playsinline
        >
          <source src="${escapeHtml(resolved.src)}" />
          Your browser does not support embedded video playback.
        </video>
      </div>
    `;
  }

  if (resolved?.type === 'iframe') {
    return `
      <div class="video-slot">
        ${floatingBadgeHtml}
        <iframe
          class="video-slot__frame"
          src="${escapeHtml(resolved.src)}"
          title="${escapeHtml(iframeTitle)}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    `;
  }

  return `
    <div class="video-slot" role="region" aria-label="${escapeHtml(iframeTitle)}">
      ${floatingBadgeHtml}
      <div class="video-slot__placeholder">
        <div class="video-slot__play-circle" aria-hidden="true">
          ${ICONS.play}
        </div>
        <p class="video-slot__title">${escapeHtml(title)}</p>
        <p class="video-slot__subtext">${escapeHtml(subtext)}</p>
      </div>
    </div>
  `;
}

export function mountVideoSlots(container) {
  container.querySelectorAll('[data-video-facade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.closest('[data-video-slot]');
      if (!slot) return;
      const type = btn.getAttribute('data-embed-type');
      const src = btn.getAttribute('data-embed-src') || '';
      const title = btn.getAttribute('data-embed-title') || 'Tutorial video player';

      if (type === 'mp4') {
        slot.innerHTML = `
          <video class="video-slot__video" controls autoplay playsinline>
            <source src="${escapeHtml(src)}" />
            Your browser does not support embedded video playback.
          </video>
        `;
      } else {
        slot.innerHTML = `
          <iframe
            class="video-slot__frame"
            src="${escapeHtml(src)}"
            title="${escapeHtml(title)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        `;
      }
    });
  });
}
