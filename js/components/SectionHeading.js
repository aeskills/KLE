/**
 * Section Heading component (eyebrow pill + H2 with optional gold highlight + optional subtitle).
 */
import { escapeHtml } from './icons.js';

export function renderSectionHeading({
  pill,
  pillVariant = '',
  title = '',
  titlePrefix = '',
  titleHighlight = '',
  titleSuffix = '',
  subtitle = '',
  centered = false,
  extraHtml = ''
}) {
  const headingContent = titleHighlight
    ? `${escapeHtml(titlePrefix)} <span class="text-gold">${escapeHtml(titleHighlight)}</span> ${escapeHtml(titleSuffix)}`
    : escapeHtml(title);

  const pillClass = pillVariant ? `section-pill section-pill--${pillVariant}` : 'section-pill';

  return `
    <div class="section-heading ${centered ? 'section-heading--center' : ''}">
      ${pill ? `<span class="${pillClass}">${escapeHtml(pill)}</span>` : ''}
      <h2 class="section-heading__title">${headingContent}</h2>
      ${subtitle ? `<p class="section-heading__subtitle">${escapeHtml(subtitle)}</p>` : ''}
      ${extraHtml}
    </div>
  `;
}
