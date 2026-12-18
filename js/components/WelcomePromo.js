/**
 * Welcome Screen YouTube Promotion Pop-up for "Create Joy Happiness" (@createjoyhappiness).
 * Users can open the YouTube channel, click "Continue to Portal", press Escape,
 * or click anywhere outside the pop-up card to reach the portal home page.
 */
import { ICONS, escapeHtml } from './icons.js';
import { renderChip } from './Chip.js';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function hasSeenPromo(storageKey) {
  try {
    return window.sessionStorage.getItem(storageKey) === '1';
  } catch {
    return false;
  }
}

function markPromoSeen(storageKey) {
  try {
    window.sessionStorage.setItem(storageKey, '1');
  } catch {
    // Ignore storage restriction
  }
}

export function showWelcomePromo(config, { onDismiss } = {}) {
  const promo = config.welcomePromo;
  if (!promo || !promo.enabled || hasSeenPromo(promo.storageKey)) {
    if (typeof onDismiss === 'function') onDismiss();
    return false;
  }

  const root = document.getElementById('modal-root') || document.body;
  const previousActive = document.activeElement;

  const chipsHtml = (promo.highlights || [])
    .map((item) => renderChip({ text: item, variant: 'feature-gold', icon: ICONS.check }))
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
      <div class="tricolour-bar welcome-promo__ribbon" aria-hidden="true"></div>

      <button
        type="button"
        class="welcome-promo__close"
        data-promo-dismiss
        aria-label="Close promotion and continue to portal"
      >
        ${ICONS.close}
      </button>

      <div class="welcome-promo__content">
        <div class="welcome-promo__yt-badge">
          <span class="welcome-promo__yt-icon" aria-hidden="true">${ICONS.youtubePlay}</span>
          <div class="welcome-promo__yt-meta">
            <span class="welcome-promo__eyebrow">${escapeHtml(promo.badge)}</span>
            <span class="welcome-promo__handle">${escapeHtml(promo.channelName)} &bull; ${escapeHtml(promo.channelHandle)}</span>
          </div>
        </div>

        <h2 id="welcome-promo-heading" class="welcome-promo__title">
          ${escapeHtml(promo.headline)}
        </h2>

        <p id="welcome-promo-desc" class="welcome-promo__desc">
          ${escapeHtml(promo.description)}
        </p>

        <div class="welcome-promo__chips">
          ${chipsHtml}
        </div>

        <div class="welcome-promo__actions">
          <a
            href="${escapeHtml(promo.channelUrl)}"
            class="btn btn--youtube-solid"
            target="_blank"
            rel="noopener noreferrer"
            data-promo-subscribe
          >
            ${ICONS.youtubePlay}
            <span>${escapeHtml(promo.primaryCtaLabel)}</span>
            ${ICONS.arrowUpRight}
          </a>

          <button
            type="button"
            class="btn btn--navy"
            data-promo-dismiss
          >
            <span>${escapeHtml(promo.continueCtaLabel)}</span>
            ${ICONS.arrowRight}
          </button>
        </div>

        <p class="welcome-promo__hint">${escapeHtml(promo.dismissHint)}</p>
      </div>
    </div>
  `;

  const card = overlay.querySelector('.welcome-promo__card');
  let closed = false;

  const dismiss = () => {
    if (closed) return;
    closed = true;
    markPromoSeen(promo.storageKey);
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
