/**
 * Audience segmented toggle (Student | Educator).
 */
import { escapeHtml } from './icons.js';

export function renderToggle({ items, activeId }) {
  const buttons = items
    .map((item) => {
      const isActive = item.id === activeId;
      return `
        <a
          href="${escapeHtml(item.route)}"
          class="audience-toggle__btn ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          data-audience="${escapeHtml(item.id)}"
        >
          ${escapeHtml(item.label)}
        </a>
      `;
    })
    .join('');

  return `
    <nav class="audience-toggle" role="tablist" aria-label="Switch portal view">
      ${buttons}
    </nav>
  `;
}
