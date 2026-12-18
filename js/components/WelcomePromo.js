/**
 * Welcome Screen YouTube Promotion Pop-up for "Create Joy Happiness" (@createjoyhappiness).
 * Styled in KLE Society's Royal Maroon, Vibrant Saffron, Karnataka Gold & Warm Alabaster
 * look and feel, matching the exact copy and card format.
 * Displays on every page load/reload; clicking anywhere outside the pop-up card,
 * clicking "Continue to Portal", clicking X, or pressing Escape dismisses it cleanly.
 */
import { ICONS, escapeHtml } from './icons.js';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function showWelcomePromo(config, { onDismiss } = {}) {
  const promo = config.welcomePromo;
  if (!promo || !promo.enabled) {
    if (typeof onDismiss === 'function') onDismiss();
    return false;
  }

  const root = document.getElementById('modal-root') || document.body;
  const previousActive = document.activeElement;

  const chipsHtml = (promo.highlights || [])
    .map((item) => {
      const icon = typeof item === 'object' ? item.icon : '';
      const label = typeof item === 'object' ? item.label : item;
      return `
        <span class="welcome-promo__chip">
          ${icon ? `<span class="welcome-promo__chip-emoji" aria-hidden="true">${escapeHtml(icon)}</span>` : ''}
          <span>${escapeHtml(label)}</span>
        </span>
      `;
    })
    .join('');

  const overlay = document.createElement('div');
  overlay.className = 'welcome-promo';
  overlay.setAttribute('data-welcome-promo', '');
  overlay.innerHTML = `
    <div
      class="welcome-promo__card"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-promo-heading"
      aria-describedby="welcome-promo-desc"
    >
      <div class="welcome-promo__banner">
        <div class="welcome-promo__banner-top">
          <span class="welcome-promo__live-pill">
            <span class="welcome-promo__live-dot" aria-hidden="true"></span>
            <span>${escapeHtml(promo.badge)}</span>
          </span>

          <button
            type="button"
            class="welcome-promo__close"
            data-promo-dismiss
            aria-label="Close promotion and continue to portal"
          >
            ${ICONS.close}
          </button>
        </div>

        <div class="welcome-promo__channel-row">
          <span class="welcome-promo__yt-tile" aria-hidden="true">
            ${ICONS.play}
          </span>
          <div class="welcome-promo__channel-info">
            <p class="welcome-promo__channel-name">${escapeHtml(promo.channelName)}</p>
            <p class="welcome-promo__channel-handle">${escapeHtml(promo.channelHandle)}</p>
          </div>
        </div>
      </div>

      <div class="welcome-promo__body">
        <h2 id="welcome-promo-heading" class="welcome-promo__title">
          ${escapeHtml(promo.headline)}
        </h2>

        <p id="welcome-promo-desc" class="welcome-promo__desc">
          ${escapeHtml(promo.description)}
        </p>

        <div class="welcome-promo__chips">
          ${chipsHtml}
        </div>

        <a
          href="${escapeHtml(promo.channelUrl)}"
          class="welcome-promo__cta"
          target="_blank"
          rel="noopener noreferrer"
          data-promo-subscribe
        >
          <span class="welcome-promo__cta-play" aria-hidden="true">${ICONS.play}</span>
          <span>${escapeHtml(promo.primaryCtaLabel)}</span>
          ${ICONS.arrowUpRight}
        </a>

        <button
          type="button"
          class="welcome-promo__continue"
          data-promo-dismiss
        >
          <span>${escapeHtml(promo.continueCtaLabel)}</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  `;

  const card = overlay.querySelector('.welcome-promo__card');
  let closed = false;

  const dismiss = () => {
    if (closed) return;
    closed = true;
    document.removeEventListener('keydown', handleKeyDown);
    document.body.classList.remove('modal-open');

    overlay.classList.add('is-closing');
    window.setTimeout(() => {
      overlay.remove();
      if (previousActive && typeof previousActive.focus === 'function' && previousActive.isConnected) {
        previousActive.focus();
      }
      if (typeof onDismiss === 'function') {
        onDismiss();
      }
    }, 180);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dismiss();
      return;
    }

    if (event.key === 'Tab' && card) {
      const focusable = Array.from(card.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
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

  // Click anywhere outside the pop-up card to dismiss and reach the home page
  overlay.addEventListener('click', (event) => {
    if (card && !card.contains(event.target)) {
      dismiss();
    }
  });

  overlay.querySelectorAll('[data-promo-dismiss]').forEach((btn) => {
    btn.addEventListener('click', dismiss);
  });

  // Also dismiss when user opens YouTube so returning to this tab lands cleanly on the portal
  overlay.querySelector('[data-promo-subscribe]')?.addEventListener('click', () => {
    window.setTimeout(dismiss, 150);
  });

  document.addEventListener('keydown', handleKeyDown);
  document.body.classList.add('modal-open');
  root.appendChild(overlay);

  window.requestAnimationFrame(() => {
    overlay.querySelector('[data-promo-subscribe]')?.focus();
  });

  return true;
}
