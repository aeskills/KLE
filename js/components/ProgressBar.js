/**
 * Progress footer & Gold "Get Certificate" button component.
 */
import { ICONS, escapeHtml } from './icons.js';

export function renderProgressBar({ config, completedCount, totalCount }) {
  const progressCfg = config.student.activitiesSection.progress;
  const pct = totalCount > 0 ? Math.min(100, Math.round((completedCount / totalCount) * 100)) : 0;
  const isComplete = completedCount >= totalCount && totalCount > 0;

  const counterText = progressCfg.counterTemplate
    .replace('{completed}', String(completedCount))
    .replace('{total}', String(totalCount));

  const hintText = isComplete ? progressCfg.unlockedHint : progressCfg.disabledHint;

  return `
    <div class="progress-footer" data-progress-footer aria-live="polite">
      <div class="progress-footer__status">
        <p class="progress-footer__count">
          ${ICONS.award}
          <span>${escapeHtml(counterText)}</span>
        </p>
        <div
          class="progress-track"
          role="progressbar"
          aria-valuenow="${completedCount}"
          aria-valuemin="0"
          aria-valuemax="${totalCount}"
          aria-label="Activity submission progress"
        >
          <div class="progress-track__fill" style="width: ${pct}%;"></div>
        </div>
        <p class="progress-footer__hint">${escapeHtml(hintText)}</p>
      </div>

      <div class="progress-footer__cta">
        <button
          type="button"
          class="btn btn--gold"
          data-get-certificate
          ${isComplete ? '' : 'disabled aria-disabled="true"'}
          title="${escapeHtml(hintText)}"
        >
          ${ICONS.award}
          <span>${escapeHtml(progressCfg.certificateButtonLabel)}</span>
        </button>
      </div>
    </div>
  `;
}
