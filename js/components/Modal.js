/**
 * Accessible Modal component with focus trap, Escape dismissal,
 * backdrop click dismissal, body scroll lock, and trigger focus return.
 */
import { ICONS, escapeHtml } from './icons.js';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let activeModalState = null;

export function openModal({ title, bodyHtml, size = 'default', triggerEl = null, onMount = null }) {
  closeModal();

  const root = document.getElementById('modal-root');
  if (!root) return;

  const previousActive = triggerEl || document.activeElement;

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div
      class="modal-dialog ${size === 'sm' ? 'modal-dialog--sm' : ''}"
      role="dialog"
      aria-modal="true"
      aria-labelledby="active-modal-title"
    >
      <div class="modal-dialog__header">
        <h2 id="active-modal-title" class="modal-dialog__title">${escapeHtml(title)}</h2>
        <button type="button" class="modal-dialog__close" aria-label="Close dialog">
          ${ICONS.close}
        </button>
      </div>
      <div class="modal-dialog__body">${bodyHtml}</div>
    </div>
  `;

  const dialog = backdrop.querySelector('.modal-dialog');
  const closeBtn = backdrop.querySelector('.modal-dialog__close');

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key === 'Tab' && dialog) {
      const focusable = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  };

  closeBtn?.addEventListener('click', closeModal);
  backdrop.addEventListener('click', handleBackdropClick);
  document.addEventListener('keydown', handleKeyDown);

  document.body.classList.add('modal-open');
  root.appendChild(backdrop);

  activeModalState = {
    backdrop,
    handleKeyDown,
    previousActive
  };

  if (typeof onMount === 'function') {
    onMount(dialog);
  }

  window.requestAnimationFrame(() => {
    closeBtn?.focus();
  });
}

export function closeModal() {
  if (!activeModalState) return;
  const { backdrop, handleKeyDown, previousActive } = activeModalState;

  document.removeEventListener('keydown', handleKeyDown);
  backdrop.remove();
  document.body.classList.remove('modal-open');
  activeModalState = null;

  if (previousActive && typeof previousActive.focus === 'function' && previousActive.isConnected) {
    previousActive.focus();
  }
}
