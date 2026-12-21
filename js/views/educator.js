/**
 * Educator Portal View (#/educator)
 * Sections in exact order:
 * 1. Hero (HeroCarousel — Educator variant)
 * 2. How to Sign Up (VideoSlot + Sign Up Document & Sign In CTAs)
 * 3. CPD Quick Certificate Guide (Clickable ContentCard)
 * 4. Teacher Training / CPD (Clickable ContentCard)
 * 5. Download the App / QR Section (Educator variant)
 */
import { ICONS, escapeHtml } from '../components/icons.js';
import { renderHeroCarousel, mountHeroCarousel } from '../components/HeroCarousel.js';
import { renderSectionHeading } from '../components/SectionHeading.js';
import { renderVideoSlot } from '../components/VideoSlot.js';
import { renderContentCard } from '../components/ContentCard.js';
import { renderAppDownload, mountAppDownload } from '../components/AppDownload.js';

export async function renderEducatorView(rootEl, config) {
  const signupCfg = config.educator.howToSignUp;
  const cpdCfg = config.educator.cpdTraining;
  const quickCfg = config.educator.cpdCertificate;

  rootEl.innerHTML = `
    <div class="route-view">
      <!-- 1. Educator Hero Section -->
      ${renderHeroCarousel({ config, audience: 'educator' })}

      <!-- 2. How to Sign Up Section -->
      <section class="section" id="how-to-sign-up" aria-labelledby="how-to-sign-up-heading">
        <div class="container">
          ${renderSectionHeading({
            pill: signupCfg.pill,
            title: signupCfg.title
          })}

          <div class="card guide-card">
            ${renderVideoSlot({
              url: config.videos[signupCfg.videoKey] || '',
              badge: signupCfg.videoBadge,
              title: signupCfg.placeholderTitle,
              subtext: signupCfg.placeholderSubtext,
              iframeTitle: 'KLE Educator Sign Up Walkthrough Video'
            })}

            <div class="guide-card__body">
              <h3 id="how-to-sign-up-heading" class="guide-card__heading">${escapeHtml(signupCfg.cardHeading)}</h3>
              <p class="guide-card__text">${escapeHtml(signupCfg.cardParagraph)}</p>
              <div class="guide-card__actions">
                <a
                  href="${escapeHtml(config.links[signupCfg.primaryButtonHrefKey])}"
                  class="btn btn--navy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>${escapeHtml(signupCfg.primaryButtonLabel)}</span>
                  ${ICONS.arrowUpRight}
                </a>

                <a
                  href="${escapeHtml(config.links[signupCfg.secondaryButtonHrefKey])}"
                  class="btn btn--outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>${escapeHtml(signupCfg.secondaryButtonLabel)}</span>
                  ${ICONS.arrowUpRight}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. CPD Quick Certificate Guide Section -->
      <section class="section section--surface" id="cpd-quick-certificate" aria-labelledby="cpd-quick-cert-heading">
        <div class="container">
          <div class="section-heading">
            <span class="section-pill section-pill--gold">${escapeHtml(quickCfg.pill)}</span>
            <h2 id="cpd-quick-cert-heading" class="section-heading__title">${escapeHtml(quickCfg.title)}</h2>
            <p class="section-heading__subtitle">${escapeHtml(quickCfg.subtitle)}</p>
          </div>

          ${renderContentCard({
            href: config.links[quickCfg.hrefKey],
            thumbnail: quickCfg.thumbnail,
            thumbnailAlt: quickCfg.thumbnailAlt,
            cardBadge: quickCfg.cardBadge,
            cardBadgeVariant: 'gold',
            heading: quickCfg.cardHeading,
            paragraph: quickCfg.cardParagraph,
            chips: quickCfg.chips,
            chipVariant: 'feature-gold',
            buttonLabel: quickCfg.buttonLabel,
            buttonVariant: quickCfg.buttonVariant
          })}
        </div>
      </section>

      <!-- 4. Teacher Training / CPD Section -->
      <section class="section" id="teacher-training" aria-labelledby="teacher-training-heading">
        <div class="container">
          <div class="section-heading">
            <span class="section-pill">${escapeHtml(cpdCfg.pill)}</span>
            <h2 id="teacher-training-heading" class="section-heading__title">${escapeHtml(cpdCfg.title)}</h2>
            <p class="section-heading__subtitle">${escapeHtml(cpdCfg.subtitle)}</p>
          </div>

          ${renderContentCard({
            href: config.links[cpdCfg.hrefKey],
            thumbnail: cpdCfg.thumbnail,
            thumbnailAlt: cpdCfg.thumbnailAlt,
            thumbnailBadge: cpdCfg.thumbnailBadge || '',
            cardBadge: cpdCfg.cardBadge || '',
            cardBadgeVariant: 'green',
            heading: cpdCfg.cardHeading,
            paragraph: cpdCfg.cardParagraph,
            chips: cpdCfg.chips,
            chipVariant: 'feature-green',
            buttonLabel: cpdCfg.buttonLabel,
            buttonVariant: cpdCfg.buttonVariant
          })}
        </div>
      </section>

      <!-- 5. Download the App (Educator variant) -->
      ${renderAppDownload({ config, audience: 'educator' })}
    </div>
  `;

  const destroyHero = mountHeroCarousel(rootEl, config);
  mountAppDownload(rootEl, config);

  return () => {
    destroyHero();
  };
}
