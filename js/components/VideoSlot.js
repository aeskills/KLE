/**
 * Responsive 16:9 Video Slot component.
 * Automatically renders a lazy-loaded YouTube, Google Drive, or MP4 player
 * whenever a URL is supplied in config/site.config.js; otherwise renders the
 * "Tutorial video coming soon" placeholder.
 */
import { ICONS, escapeHtml } from './icons.js';
import { renderChip } from './Chip.js';

export function resolveVideoSource(rawUrl) {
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
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`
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
  title = 'Tutorial video coming soon',
  subtext = 'A step-by-step video walkthrough will be available here shortly.',
  iframeTitle = 'Tutorial video player'
}) {
  const resolved = resolveVideoSource(url);
  const badgeHtml = badge
    ? `<div class="video-slot__badge">${renderChip({ text: badge, variant: 'must-watch', icon: ICONS.play })}</div>`
    : '';

  if (resolved?.type === 'mp4') {
    return `
      <div class="video-slot">
        ${badgeHtml}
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
        ${badgeHtml}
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
      ${badgeHtml}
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
