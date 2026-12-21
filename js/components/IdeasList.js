/**
 * Scrollable Ideas Panel with numbered items, bold idea titles, Copy buttons,
 * and custom up/down scroll arrow controls.
 */
import { ICONS, escapeHtml } from './icons.js';
import { showToast } from './Toast.js';

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for non-secure or older browser contexts
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
}

export function renderIdeasList({ id, heading, ideas }) {
  const listItems = ideas
    .map((idea, index) => {
      const isObj = idea && typeof idea === 'object';
      const title = isObj ? idea.title : '';
      const text = isObj ? idea.text : String(idea || '');
      const copyPayload = text;
      const bodyHtml = title
        ? `<strong class="ideas-panel__item-title">${escapeHtml(title)}:</strong> ${escapeHtml(text)}`
        : escapeHtml(text);

      return `
        <li class="ideas-panel__item">
          <div class="ideas-panel__item-left">
            <span class="ideas-panel__num" aria-hidden="true">${index + 1}</span>
            <p class="ideas-panel__text">${bodyHtml}</p>
          </div>
          <button
            type="button"
            class="ideas-panel__copy"
            data-copy-idea="${escapeHtml(copyPayload)}"
            aria-label="Copy idea ${index + 1}${title ? `: ${escapeHtml(title)}` : ''}"
          >
            ${ICONS.copy}
            <span>Copy</span>
          </button>
        </li>
      `;
    })
    .join('');

  return `
    <div class="ideas-panel" data-ideas-panel="${escapeHtml(id)}">
      <div class="ideas-panel__header">
        <h4 class="ideas-panel__title">
          ${ICONS.lightbulb}
          <span>${escapeHtml(heading)}</span>
        </h4>
        <div class="ideas-panel__controls">
          <button
            type="button"
            class="ideas-panel__arrow"
            data-scroll-dir="up"
            aria-label="Scroll ${escapeHtml(heading)} up"
            disabled
          >
            ${ICONS.chevronUp}
          </button>
          <button
            type="button"
            class="ideas-panel__arrow"
            data-scroll-dir="down"
            aria-label="Scroll ${escapeHtml(heading)} down"
          >
            ${ICONS.chevronDown}
          </button>
        </div>
      </div>
      <ol class="ideas-panel__list" data-ideas-scroll tabindex="0" aria-label="${escapeHtml(heading)} list">
        ${listItems}
      </ol>
    </div>
  `;
}

export function mountIdeasLists(container) {
  container.querySelectorAll('[data-ideas-panel]').forEach((panel) => {
    const listEl = panel.querySelector('[data-ideas-scroll]');
    const upBtn = panel.querySelector('[data-scroll-dir="up"]');
    const downBtn = panel.querySelector('[data-scroll-dir="down"]');

    if (!listEl || !upBtn || !downBtn) return;

    const syncArrows = () => {
      const atTop = listEl.scrollTop <= 2;
      const atBottom = listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 2;
      upBtn.disabled = atTop;
      downBtn.disabled = atBottom;
    };

    upBtn.addEventListener('click', () => {
      listEl.scrollBy({ top: -120, behavior: 'smooth' });
    });

    downBtn.addEventListener('click', () => {
      listEl.scrollBy({ top: 120, behavior: 'smooth' });
    });

    listEl.addEventListener('scroll', syncArrows, { passive: true });
    window.requestAnimationFrame(syncArrows);

    panel.querySelectorAll('[data-copy-idea]').forEach((copyBtn) => {
      copyBtn.addEventListener('click', async () => {
        const text = copyBtn.getAttribute('data-copy-idea') || '';
        try {
          await copyTextToClipboard(text);
          copyBtn.classList.add('is-copied');
          copyBtn.innerHTML = `${ICONS.check}<span>Copied</span>`;
          showToast('Idea copied! Paste it into Adobe Express to begin.', { variant: 'success' });

          window.setTimeout(() => {
            if (!copyBtn.isConnected) return;
            copyBtn.classList.remove('is-copied');
            copyBtn.innerHTML = `${ICONS.copy}<span>Copy</span>`;
          }, 1800);
        } catch {
          showToast('Could not copy automatically. Please highlight and copy the text manually.', {
            variant: 'error'
          });
        }
      });
    });
  });
}
