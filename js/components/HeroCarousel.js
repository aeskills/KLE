/**
 * Hero Carousel component with 4 indicator dots (active = elongated gold pill),
 * auto-rotation (pauses on hover/focus/reduced-motion), keyboard & touch swipe support,
 * responsive campus artwork (<picture>), and bottom tricolour bar.
 */
import { ICONS, escapeHtml, renderBrandNameHtml } from './icons.js';

export function renderHeroCarousel({ config, audience }) {
  const isStudent = audience === 'student';
  const heroCopy = isStudent ? config.student.hero : config.educator.hero;
  const badgeIcon = isStudent ? ICONS.graduationCap : ICONS.presentation;
  const slides = config.hero.slides || [];

  const slidesHtml = slides
    .map(
      (slide, index) => `
        <div
          class="hero__slide ${index === 0 ? 'is-active' : ''}"
          data-slide-index="${index}"
          aria-hidden="${index === 0 ? 'false' : 'true'}"
        >
          <picture>
            <source media="(max-width: 767px)" srcset="${escapeHtml(slide.mobileImage)}" />
            <img
              src="${escapeHtml(slide.desktopImage)}"
              alt="${escapeHtml(slide.alt)}"
              style="object-position: ${escapeHtml(slide.objectPosition || 'center center')};"
              loading="${index === 0 ? 'eager' : 'lazy'}"
              fetchpriority="${index === 0 ? 'high' : 'auto'}"
              decoding="${index === 0 ? 'sync' : 'async'}"
            />
          </picture>
        </div>
      `
    )
    .join('');

  const dotsHtml = slides
    .map(
      (_, index) => `
        <button
          type="button"
          class="hero__dot ${index === 0 ? 'is-active' : ''}"
          data-dot-index="${index}"
          aria-label="Show hero slide ${index + 1} of ${slides.length}"
          aria-pressed="${index === 0 ? 'true' : 'false'}"
        ></button>
      `
    )
    .join('');

  const actionsHtml = isStudent
    ? `
      <a
        href="#${escapeHtml(heroCopy.primaryCta.targetId)}"
        class="btn btn--navy"
        data-scroll-target="${escapeHtml(heroCopy.primaryCta.targetId)}"
      >
        ${ICONS.sparkle}
        <span>${escapeHtml(heroCopy.primaryCta.label)}</span>
        ${ICONS.arrowRight}
      </a>
      <a
        href="${escapeHtml(config.links[heroCopy.secondaryLink.hrefKey])}"
        class="text-link-gold"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>${escapeHtml(heroCopy.secondaryLink.label)}</span>
        ${ICONS.arrowRight}
      </a>
    `
    : `
      <a
        href="#${escapeHtml(heroCopy.primaryCta.targetId)}"
        class="btn btn--navy"
        data-scroll-target="${escapeHtml(heroCopy.primaryCta.targetId)}"
      >
        ${ICONS.user}
        <span>${escapeHtml(heroCopy.primaryCta.label)}</span>
        ${ICONS.arrowRight}
      </a>
      <a
        href="${escapeHtml(config.links[heroCopy.secondaryCta.hrefKey])}"
        class="btn btn--hero-white"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${ICONS.signIn}
        <span>${escapeHtml(heroCopy.secondaryCta.label)}</span>
      </a>
    `;

  return `
    <section class="hero" aria-label="Portal introduction" data-hero-carousel>
      <div class="hero__slides" aria-hidden="true">
        ${slidesHtml}
      </div>
      <div class="hero__scrim" aria-hidden="true"></div>

      <div class="hero__inner">
        <div class="hero__content">
          <span class="section-pill section-pill--dark">
            ${badgeIcon}
            <span>${escapeHtml(heroCopy.badge)}</span>
          </span>

          <h1 class="hero__title">${renderBrandNameHtml(config.brand)}</h1>

          <p class="hero__subtitle">${escapeHtml(heroCopy.subtitle)}</p>

          <div class="hero__actions">
            ${actionsHtml}
          </div>
        </div>
      </div>

      <div class="hero__dots-wrap">
        <div class="hero__dots" role="group" aria-label="Hero showcase slides">
          ${dotsHtml}
        </div>
      </div>

      <div class="tricolour-bar hero__tricolour" aria-hidden="true"></div>
    </section>
  `;
}

export function mountHeroCarousel(rootEl, config) {
  const heroEl = rootEl.querySelector('[data-hero-carousel]');
  if (!heroEl) return () => {};

  const slideEls = Array.from(heroEl.querySelectorAll('.hero__slide'));
  const dotEls = Array.from(heroEl.querySelectorAll('.hero__dot'));
  const total = slideEls.length;
  if (total <= 1) return () => {};

  let current = 0;
  let timerId = null;
  let touchStartX = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intervalMs = Number(config.hero.autoRotateMs) || 5500;

  const goTo = (nextIndex) => {
    current = (nextIndex + total) % total;
    slideEls.forEach((slide, idx) => {
      const active = idx === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    dotEls.forEach((dot, idx) => {
      const active = idx === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  const startAuto = () => {
    if (prefersReducedMotion || timerId) return;
    timerId = window.setInterval(() => goTo(current + 1), intervalMs);
  };

  const stopAuto = () => {
    if (!timerId) return;
    window.clearInterval(timerId);
    timerId = null;
  };

  dotEls.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.dotIndex);
      goTo(idx);
      stopAuto();
      startAuto();
    });
  });

  heroEl.addEventListener('mouseenter', stopAuto);
  heroEl.addEventListener('mouseleave', startAuto);
  heroEl.addEventListener('focusin', stopAuto);
  heroEl.addEventListener('focusout', startAuto);

  heroEl.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      goTo(current + 1);
    } else if (event.key === 'ArrowLeft') {
      goTo(current - 1);
    }
  });

  heroEl.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? null;
    },
    { passive: true }
  );

  heroEl.addEventListener(
    'touchend',
    (event) => {
      if (touchStartX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX;
      const delta = endX - touchStartX;
      touchStartX = null;
      if (Math.abs(delta) > 40) {
        goTo(delta < 0 ? current + 1 : current - 1);
      }
    },
    { passive: true }
  );

  // Smooth-scroll CTA handler (preserves hash route cleanly)
  heroEl.querySelectorAll('[data-scroll-target]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('data-scroll-target');
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  startAuto();

  return () => {
    stopAuto();
  };
}
