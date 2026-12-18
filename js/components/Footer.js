/**
 * Deep navy site footer band with centred brand name and gold "X".
 */
import { escapeHtml, renderBrandNameHtml } from './icons.js';

export function renderFooter(config) {
  const emblemHtml = config.footer.showEmblem
    ? `<img src="${escapeHtml(config.brand.emblemPath)}" alt="${escapeHtml(config.brand.emblemAlt)}" class="site-footer__emblem" width="34" height="34" loading="lazy" />`
    : '';

  const noteHtml = config.footer.note
    ? `<p class="site-footer__note">${escapeHtml(config.footer.note)}</p>`
    : '';

  return `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          ${emblemHtml}
          <p class="site-footer__title">${renderBrandNameHtml(config.brand)}</p>
        </div>
        ${noteHtml}
      </div>
    </footer>
  `;
}
