/**
 * Full-card clickable Content Card component for Educator CPD sections.
 */
import { ICONS, escapeHtml } from './icons.js';
import { renderChip } from './Chip.js';

export function renderContentCard({
  href,
  thumbnail,
  thumbnailAlt,
  thumbnailBadge = '',
  cardBadge = '',
  cardBadgeVariant = 'gold',
  heading,
  paragraph,
  chips = [],
  chipVariant = 'feature',
  buttonLabel,
  buttonVariant = 'green'
}) {
  const thumbBadgeHtml = thumbnailBadge
    ? `<div class="content-card__thumb-badge">${renderChip({ text: thumbnailBadge, variant: 'demo' })}</div>`
    : '';

  const badgeIconHtml = cardBadgeVariant === 'gold' ? ICONS.sparkle : '';
  const cardBadgeHtml = cardBadge
    ? `<span class="section-pill section-pill--${escapeHtml(cardBadgeVariant)}">${badgeIconHtml}<span>${escapeHtml(cardBadge)}</span></span>`
    : '';

  const chipsHtml = chips
    .map((label) => renderChip({ text: label, variant: chipVariant, icon: ICONS.check }))
    .join('');

  return `
    <a
      href="${escapeHtml(href)}"
      class="card content-card"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div class="content-card__media">
        ${thumbBadgeHtml}
        <img
          src="${escapeHtml(thumbnail)}"
          alt="${escapeHtml(thumbnailAlt)}"
          class="content-card__img"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div class="content-card__body">
        ${cardBadgeHtml}
        <h3 class="content-card__heading">${escapeHtml(heading)}</h3>
        <p class="content-card__text">${escapeHtml(paragraph)}</p>
        <div class="content-card__chips">
          ${chipsHtml}
        </div>
        <span class="btn btn--${escapeHtml(buttonVariant)}">
          <span>${escapeHtml(buttonLabel)}</span>
          ${ICONS.arrowUpRight}
        </span>
      </div>
    </a>
  `;
}
