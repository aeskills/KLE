/**
 * Activity Card component (Activities 1, 2, 3):
 * Number badge, title, skills chips, description, scrollable IdeasList,
 * Demo preview card with Enlarge modal, dark-green Adobe Express CTA,
 * Watch Video Guide modal button, and validated link submission bar.
 */
import { ICONS, escapeHtml } from './icons.js';
import { renderChip } from './Chip.js';
import { renderIdeasList } from './IdeasList.js';

export function renderActivityCard({ activity, submission = null }) {
  const isSubmitted = Boolean(submission && submission.link);

  const skillsHtml = activity.skills
    .map((skill) => renderChip({ text: skill, variant: 'skill' }))
    .join('');

  const statusBadge = isSubmitted
    ? renderChip({ text: 'Submitted', variant: 'submitted', icon: ICONS.check })
    : '';

  const playOverlay = activity.demoHasPlayOverlay
    ? `<span class="demo-card__play" aria-hidden="true">${ICONS.play}</span>`
    : '';

  const submitSectionHtml = isSubmitted
    ? `
      <div class="activity-submit" data-submit-box>
        <div class="activity-submit__locked">
          <div class="activity-submit__locked-info">
            <span class="activity-submit__locked-icon" aria-hidden="true">${ICONS.check}</span>
            <div>
              <p class="activity-submit__locked-title">Activity ${activity.number} Submitted &amp; Verified</p>
              <a
                href="${escapeHtml(submission.link)}"
                class="activity-submit__locked-url"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${escapeHtml(submission.link)}
              </a>
            </div>
          </div>
          ${renderChip({ text: 'Completed', variant: 'submitted', icon: ICONS.checkCircle })}
        </div>
      </div>
    `
    : `
      <form class="activity-submit" data-activity-form="${escapeHtml(activity.id)}" novalidate>
        <label class="activity-submit__label" for="input-${escapeHtml(activity.id)}">
          ${escapeHtml(activity.inputLabel)} <span class="form-field__required" aria-hidden="true">*</span>
        </label>
        <div class="activity-submit__row">
          <input
            id="input-${escapeHtml(activity.id)}"
            type="url"
            name="submissionLink"
            class="form-input form-input--plain activity-submit__input"
            placeholder="${escapeHtml(activity.inputPlaceholder)}"
            autocomplete="off"
            spellcheck="false"
            required
            aria-describedby="hint-${escapeHtml(activity.id)} error-${escapeHtml(activity.id)}"
          />
          <button type="submit" class="btn btn--navy btn--rounded" data-submit-btn>
            <span>Submit</span>
          </button>
        </div>
        <p id="error-${escapeHtml(activity.id)}" class="activity-submit__error" role="alert" aria-live="polite"></p>
        <p id="hint-${escapeHtml(activity.id)}" class="activity-submit__hint">${escapeHtml(activity.acceptedLinksHint)}</p>
      </form>
    `;

  return `
    <article
      class="card activity-card ${isSubmitted ? 'is-submitted' : ''}"
      data-activity-card="${escapeHtml(activity.id)}"
      aria-labelledby="activity-title-${escapeHtml(activity.id)}"
    >
      <div class="activity-card__header">
        <div class="activity-card__title-group">
          <span class="activity-card__number" aria-hidden="true">
            ${isSubmitted ? ICONS.check : activity.number}
          </span>
          <div>
            <h3 id="activity-title-${escapeHtml(activity.id)}" class="activity-card__title">
              Activity ${activity.number}: ${escapeHtml(activity.title)}
            </h3>
            <div class="activity-card__skills">
              <span class="activity-card__skills-label">Skills in focus:</span>
              ${skillsHtml}
            </div>
          </div>
        </div>
        ${statusBadge}
      </div>

      <div class="activity-card__grid">
        <div>
          <p class="activity-card__desc">${escapeHtml(activity.description)}</p>
          ${renderIdeasList({
            id: activity.id,
            heading: activity.ideasHeading,
            ideas: activity.ideas
          })}
        </div>

        <div class="demo-card">
          <div
            class="demo-card__media"
            role="button"
            tabindex="0"
            data-enlarge-demo="${escapeHtml(activity.id)}"
            aria-label="Enlarge demo preview for Activity ${activity.number}: ${escapeHtml(activity.title)}"
          >
            <div class="demo-card__pill">
              ${renderChip({ text: 'Demo:', variant: 'demo' })}
            </div>
            <img
              src="${escapeHtml(activity.demoImage)}"
              alt="${escapeHtml(activity.demoAlt)}"
              class="demo-card__img"
              loading="lazy"
              decoding="async"
            />
            ${playOverlay}
          </div>
          <div class="demo-card__footer">
            <p class="demo-card__caption">${escapeHtml(activity.demoCaption)}</p>
            <button
              type="button"
              class="btn btn--outline btn--sm btn--rounded"
              data-enlarge-demo="${escapeHtml(activity.id)}"
            >
              ${ICONS.enlarge}
              <span>Enlarge</span>
            </button>
          </div>
        </div>
      </div>

      <div class="activity-card__actions">
        <a
          href="${escapeHtml(activity.ctaUrl)}"
          class="btn btn--green btn--rounded"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>${escapeHtml(activity.ctaLabel)}</span>
          ${ICONS.arrowUpRight}
        </a>

        <button
          type="button"
          class="btn btn--outline btn--rounded"
          data-watch-video="${escapeHtml(activity.id)}"
        >
          ${ICONS.playCircle}
          <span>${escapeHtml(activity.videoButtonLabel)}</span>
        </button>
      </div>

      ${submitSectionHtml}
    </article>
  `;
}
