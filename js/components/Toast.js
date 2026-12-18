/**
 * Toast notification manager (aria-live polite announcements).
 */
import { ICONS, escapeHtml } from './icons.js';

const DEFAULT_DURATION_MS = 3800;

export function showToast(message, { variant = 'info', duration = DEFAULT_DURATION_MS } = {}) {
  const root = document.getElementById('toast-root');
  if (!root) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${variant}`;
  toast.setAttribute('role', variant === 'error' ? 'alert' : 'status');

  const icon =
    variant === 'success'
      ? ICONS.checkCircle
      : variant === 'error'
        ? ICONS.info
        : ICONS.sparkle;

  toast.innerHTML = `
    <span class="toast__icon">${icon}</span>
    <span class="toast__message">${escapeHtml(message)}</span>
    <button type="button" class="toast__close" aria-label="Dismiss notification">
      ${ICONS.close}
    </button>
  `;

  const dismiss = () => {
    if (!toast.isConnected) return;
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
    window.setTimeout(() => toast.remove(), 190);
  };

  toast.querySelector('.toast__close')?.addEventListener('click', dismiss);
  root.appendChild(toast);

  if (duration > 0) {
    window.setTimeout(dismiss, duration);
  }
}
