/**
 * Student Portal View (#/student)
 * Sections in exact order:
 * 1. Hero (HeroCarousel)
 * 2. How to Login (VideoSlot + Guide card)
 * 3. Student Activities (Details Form + 3 Activity Cards + Progress Footer + AIM Banner)
 * 4. Download the App (Student variant)
 */
import { ICONS, escapeHtml } from '../components/icons.js';
import { renderHeroCarousel, mountHeroCarousel } from '../components/HeroCarousel.js';
import { renderSectionHeading } from '../components/SectionHeading.js';
import { renderVideoSlot, mountVideoSlots } from '../components/VideoSlot.js';
import { renderChip } from '../components/Chip.js';
import { renderStudentDetailsForm, mountStudentDetailsForm } from '../components/StudentDetailsForm.js';
import { renderActivityCard } from '../components/ActivityCard.js';
import { mountIdeasLists } from '../components/IdeasList.js';
import { renderProgressBar } from '../components/ProgressBar.js';
import { renderAppDownload, mountAppDownload } from '../components/AppDownload.js';
import { openModal } from '../components/Modal.js';
import { showToast } from '../components/Toast.js';
import {
  getProgress,
  saveStudentDetails,
  submitActivity,
  validateActivityLink,
  generateCertificate,
  markCertificateDownloaded,
  resetProgress
} from '../services/submissionService.js';
import { renderCertificatePng, downloadPngBlob } from '../utils/certificatePng.js';

export async function renderStudentView(rootEl, config) {
  const progress = await getProgress(config);
  const loginCfg = config.student.howToLogin;
  const actCfg = config.student.activitiesSection;
  const aimCfg = actCfg.aimBanner;

  const completedCount = config.activities.filter(
    (act) => Boolean(progress.submissions?.[act.id]?.link)
  ).length;

  const activitiesHtml = config.activities
    .map((activity) =>
      renderActivityCard({
        activity,
        submission: progress.submissions?.[activity.id] || null
      })
    )
    .join('');

  rootEl.innerHTML = `
    <div class="route-view">
      <!-- 1. Hero Section -->
      ${renderHeroCarousel({ config, audience: 'student' })}

      <!-- 2. How to Login Section -->
      <section class="section" id="how-to-login" aria-labelledby="how-to-login-heading">
        <div class="container">
          ${renderSectionHeading({
            pill: loginCfg.pill,
            title: loginCfg.title
          })}

          <div class="card guide-card">
            ${renderVideoSlot({
              url: config.videos[loginCfg.videoKey] || '',
              badge: loginCfg.videoBadge,
              poster: loginCfg.poster || '',
              posterAlt: loginCfg.posterAlt || '',
              durationBadge: loginCfg.durationBadge || '',
              overlayTitle: loginCfg.overlayTitle || '',
              overlaySubtext: loginCfg.overlaySubtext || '',
              overlayTags: loginCfg.overlayTags || [],
              title: loginCfg.placeholderTitle,
              subtext: loginCfg.placeholderSubtext,
              iframeTitle: 'KLE Student Login Tutorial Video'
            })}

            <div class="guide-card__body">
              <h3 id="how-to-login-heading" class="guide-card__heading">${escapeHtml(loginCfg.cardHeading)}</h3>
              <p class="guide-card__text">${escapeHtml(loginCfg.cardParagraph)}</p>
              <div class="guide-card__actions">
                <a
                  href="${escapeHtml(config.links[loginCfg.buttonHrefKey])}"
                  class="btn btn--navy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>${escapeHtml(loginCfg.buttonLabel)}</span>
                  ${ICONS.arrowUpRight}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Student Activities Section -->
      <section class="section section--surface" id="student-activities" aria-labelledby="student-activities-heading">
        <div class="container">
          <div class="section-heading">
            <span class="section-pill">${escapeHtml(actCfg.pill)}</span>
            <h2 id="student-activities-heading" class="section-heading__title">
              ${escapeHtml(actCfg.titlePrefix)}
              <span class="text-gold">${escapeHtml(actCfg.titleHighlight)}</span>
              ${escapeHtml(actCfg.titleSuffix)}
            </h2>
            <p class="section-heading__subtitle">${escapeHtml(actCfg.intro)}</p>
            <div class="section-intro-chip">
              ${renderChip({ text: actCfg.infoChip, variant: 'info', icon: ICONS.info })}
            </div>
          </div>

          <!-- 3a. Student Details Form Card -->
          <div data-details-host>
            ${renderStudentDetailsForm({ config, savedDetails: progress.details })}
          </div>

          <!-- 3b. Three Activity Cards -->
          <div class="activities-list" data-activities-list>
            ${activitiesHtml}
          </div>

          <!-- 3c. Progress Footer & Certificate Button -->
          <div data-progress-host>
            ${renderProgressBar({
              config,
              completedCount,
              totalCount: config.activities.length
            })}
          </div>

          <!-- 3d. AIM Portal Banner -->
          <aside class="aim-banner" aria-label="Explore more activities on AIM">
            <div class="aim-banner__body">
              <p class="aim-banner__eyebrow">${escapeHtml(aimCfg.eyebrow)}</p>
              <span class="section-pill section-pill--gold">${escapeHtml(aimCfg.pill)}</span>
              <h3 class="aim-banner__title">${escapeHtml(aimCfg.title)}</h3>
              <p class="aim-banner__desc">${escapeHtml(aimCfg.description)}</p>
            </div>
            <a
              href="${escapeHtml(config.links[aimCfg.hrefKey])}"
              class="btn btn--navy"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${escapeHtml(aimCfg.buttonLabel)}</span>
              ${ICONS.arrowUpRight}
            </a>
          </aside>
        </div>
      </section>

      <!-- 4. Download the App (Student variant) -->
      ${renderAppDownload({ config, audience: 'student' })}
    </div>
  `;

  // Mount interactive subcomponents
  const destroyHero = mountHeroCarousel(rootEl, config);
  mountVideoSlots(rootEl);
  mountAppDownload(rootEl, config);
  mountIdeasLists(rootEl);

  let currentProgress = progress;

  const bindDetailsForm = () =>
    mountStudentDetailsForm(rootEl, {
      onChange: (details) => {
        currentProgress = { ...currentProgress, details };
        saveStudentDetails(details, config);
      }
    });

  let detailsApi = bindDetailsForm();

  const resetFormAndActivitiesUi = async () => {
    currentProgress = await resetProgress(config);

    const detailsHost = rootEl.querySelector('[data-details-host]');
    if (detailsHost) {
      detailsHost.innerHTML = renderStudentDetailsForm({
        config,
        savedDetails: currentProgress.details
      });
      detailsApi = bindDetailsForm();
    }

    const activitiesHost = rootEl.querySelector('[data-activities-list]');
    if (activitiesHost) {
      activitiesHost.innerHTML = config.activities
        .map((activity) => renderActivityCard({ activity, submission: null }))
        .join('');
      mountIdeasLists(activitiesHost);
      wireActivityCardInteractions(activitiesHost);
    }

    refreshProgressFooter();
  };

  const refreshProgressFooter = () => {
    const host = rootEl.querySelector('[data-progress-host]');
    if (!host) return;
    const count = config.activities.filter(
      (act) => Boolean(currentProgress.submissions?.[act.id]?.link)
    ).length;

    host.innerHTML = renderProgressBar({
      config,
      completedCount: count,
      totalCount: config.activities.length
    });
    wireCertificateButton();
  };

  const openDemoModal = (activityId, triggerEl) => {
    const activity = config.activities.find((a) => a.id === activityId);
    if (!activity) return;

    openModal({
      title: `Activity ${activity.number}: ${activity.title} — Demo Preview`,
      triggerEl,
      bodyHtml: `
        <div class="modal-image-wrap">
          <img
            src="${escapeHtml(activity.demoImage)}"
            alt="${escapeHtml(activity.demoAlt)}"
            class="modal-image-wrap__img"
          />
          <p class="modal-image-wrap__caption">${escapeHtml(activity.demoCaption)}</p>
        </div>
      `
    });
  };

  const openVideoGuideModal = (activityId, triggerEl) => {
    const activity = config.activities.find((a) => a.id === activityId);
    if (!activity) return;

    const videoUrl = config.videos[activity.videoKey] || '';
    openModal({
      title: activity.videoModalTitle,
      triggerEl,
      bodyHtml: renderVideoSlot({
        url: videoUrl,
        title: 'Tutorial video coming soon',
        subtext: activity.videoPlaceholderSubtext,
        iframeTitle: activity.videoModalTitle
      })
    });
  };

  const wireActivityCardInteractions = (scopeEl) => {
    // Enlarge Demo Image
    scopeEl.querySelectorAll('[data-enlarge-demo]').forEach((el) => {
      const actId = el.getAttribute('data-enlarge-demo');
      el.addEventListener('click', () => openDemoModal(actId, el));
      if (el.getAttribute('role') === 'button') {
        el.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openDemoModal(actId, el);
          }
        });
      }
    });

    // Watch Video Guide
    scopeEl.querySelectorAll('[data-watch-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openVideoGuideModal(btn.getAttribute('data-watch-video'), btn);
      });
    });

    // Submission Form with live paste / input / blur prefix validation
    scopeEl.querySelectorAll('[data-activity-form]').forEach((form) => {
      const activityId = form.getAttribute('data-activity-form');
      const input = form.querySelector('input[name="submissionLink"]');
      const errorEl = form.querySelector(`#error-${activityId}`);
      const submitBtn = form.querySelector('[data-submit-btn]');

      const runLiveLinkCheck = () => {
        if (!input) return;
        const val = input.value.trim();
        if (!val) {
          input.classList.remove('is-invalid', 'is-valid');
          input.setAttribute('aria-invalid', 'false');
          if (errorEl) errorEl.textContent = '';
          return;
        }
        const check = validateActivityLink(activityId, val, config);
        if (check.valid) {
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
          input.setAttribute('aria-invalid', 'false');
          if (errorEl) errorEl.textContent = '';
        } else {
          input.classList.remove('is-valid');
          input.classList.add('is-invalid');
          input.setAttribute('aria-invalid', 'true');
          if (errorEl) errorEl.textContent = check.message;
        }
      };

      input?.addEventListener('paste', () => {
        window.setTimeout(runLiveLinkCheck, 0);
      });
      input?.addEventListener('input', runLiveLinkCheck);
      input?.addEventListener('blur', runLiveLinkCheck);

      form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // 1. Validate student details card first
        const detailsValidation = detailsApi.validate({ focusFirstError: true });
        if (!detailsValidation.valid) {
          showToast('Please complete your required Student Details before submitting an activity.', {
            variant: 'error'
          });
          return;
        }

        // 2. Validate Adobe Express link pattern
        const linkValue = input?.value?.trim() || '';
        const linkValidation = validateActivityLink(activityId, linkValue, config);
        if (!linkValidation.valid) {
          input?.classList.add('is-invalid');
          if (errorEl) errorEl.textContent = linkValidation.message;
          input?.focus();
          showToast(linkValidation.message, { variant: 'error' });
          return;
        }

        input?.classList.remove('is-invalid');
        if (errorEl) errorEl.textContent = '';

        // 3. Submit via service layer
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Submitting...</span>`;
        }

        try {
          const result = await submitActivity(
            {
              ...detailsValidation.values,
              activityId,
              link: linkValue
            },
            config
          );

          currentProgress = result.progress;
          const activity = config.activities.find((a) => a.id === activityId);
          const cardEl = rootEl.querySelector(`[data-activity-card="${activityId}"]`);

          if (cardEl && activity) {
            const tempWrap = document.createElement('div');
            tempWrap.innerHTML = renderActivityCard({
              activity,
              submission: result.record
            });
            const replacement = tempWrap.firstElementChild;
            if (replacement) {
              cardEl.replaceWith(replacement);
              mountIdeasLists(replacement);
              wireActivityCardInteractions(replacement);
            }
          }

          refreshProgressFooter();

          const doneCount = config.activities.filter(
            (a) => Boolean(currentProgress.submissions?.[a.id]?.link)
          ).length;

          if (doneCount === config.activities.length) {
            showToast('All 3 activities submitted! Your Participation Certificate is now unlocked.', {
              variant: 'success',
              duration: 5000
            });
          } else {
            showToast(`Activity ${activity?.number || ''} submitted successfully!`, {
              variant: 'success'
            });
          }
        } catch (err) {
          const msg = err?.message || 'Unable to submit right now. Please try again.';
          input?.classList.add('is-invalid');
          if (errorEl) errorEl.textContent = msg;
          showToast(msg, { variant: 'error' });
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Submit</span>';
          }
        }
      });
    });
  };

  const wireCertificateButton = () => {
    const certBtn = rootEl.querySelector('[data-get-certificate]');
    if (!certBtn) return;

    certBtn.addEventListener('click', async () => {
      const detailsValidation = detailsApi.validate({ focusFirstError: true });
      if (!detailsValidation.valid) {
        showToast('Please verify your Student Details before generating your certificate.', {
          variant: 'error'
        });
        return;
      }

      // Capture completed details & submitted links BEFORE resetting the form
      const capturedDetails = { ...detailsValidation.values };
      const capturedSubmissions = { ...currentProgress.submissions };

      certBtn.disabled = true;
      const originalHtml = certBtn.innerHTML;
      certBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Preparing Certificate...</span>`;

      try {
        const cert = await generateCertificate(capturedDetails, capturedSubmissions, config);
        const pngResult = await renderCertificatePng({
          student: cert.student,
          school: cert.school,
          studentClass: cert.studentClass,
          section: cert.section,
          issuedAt: cert.issuedAt,
          certificateId: cert.certificateId,
          emblemPath: config.brand.emblemPath,
          societyFullName: cert.societyFullName
        });

        // Immediately reset form & activities so portal is ready for a new student response
        // regardless of whether the user downloads the certificate PNG or closes the modal.
        await resetFormAndActivitiesUi();

        const safeName = String(cert.student || 'Student')
          .replace(/[^a-zA-Z0-9]+/g, '_')
          .replace(/^_+|_+$/g, '');
        const pngFilename = `Creative_Activity_Certificate_${safeName || 'Student'}.png`;

        let markedDownloaded = false;

        openModal({
          title: 'KLE Participation Certificate',
          bodyHtml: `
            <div class="cert-preview cert-preview--png">
              <img
                src="${pngResult.dataUrl}"
                alt="KLE X Adobe Express for Education Participation Certificate for ${escapeHtml(cert.student)}"
                class="cert-preview__img"
              />
              <p class="cert-preview__meta">
                Congratulations, <strong>${escapeHtml(cert.student)}</strong>! Download your official certificate in PNG format below.
              </p>
              <div class="cert-preview__actions">
                <button type="button" class="btn btn--navy" data-download-cert-png>
                  ${ICONS.download}
                  <span>Download Certificate (PNG)</span>
                </button>
              </div>
            </div>
          `,
          onMount: (dialog) => {
            const dlBtn = dialog.querySelector('[data-download-cert-png]');
            dlBtn?.addEventListener('click', async () => {
              downloadPngBlob(pngResult.blob, pngResult.dataUrl, pngFilename);

              if (!markedDownloaded) {
                markedDownloaded = true;
                dlBtn.disabled = true;
                dlBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Saving Download Status...</span>`;
                try {
                  await markCertificateDownloaded(capturedDetails, capturedSubmissions, config);
                  dlBtn.innerHTML = `${ICONS.check}<span>Downloaded (PNG) — Download Again</span>`;
                  showToast('Certificate downloaded as PNG!', { variant: 'success' });
                } catch {
                  markedDownloaded = false;
                  dlBtn.innerHTML = `${ICONS.download}<span>Download Certificate (PNG)</span>`;
                  showToast('PNG downloaded! Could not sync download status to sheet right now.', {
                    variant: 'warning'
                  });
                } finally {
                  dlBtn.disabled = false;
                }
              } else {
                showToast('Certificate PNG downloaded again!', { variant: 'success' });
              }
            });
          }
        });

        showToast('Certificate ready! The form has been reset for the next student.', {
          variant: 'success'
        });
      } catch (err) {
        showToast(err?.message || 'Unable to generate certificate yet.', { variant: 'error' });
        certBtn.disabled = false;
        certBtn.innerHTML = originalHtml;
      }
    });
  };

  wireActivityCardInteractions(rootEl);
  wireCertificateButton();

  return () => {
    destroyHero();
  };
}
