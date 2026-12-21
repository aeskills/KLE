/**
 * Google Apps Script Submission Adapter (aligned to KLE's exact 10-column Google Sheet).
 *
 * Deploy apps-script/Code.gs in your Google Sheet (Extensions -> Apps Script -> Deploy -> Web app),
 * then set config.submission.appsScriptEndpoint and config.submission.SUBMISSION_SOURCE = "appsscript".
 *
 * Exact Google Sheet Columns (Row 1 headers):
 * A: Timestamp
 * B: Name of the Student
 * C: Name of the School
 * D: Grade / Class
 * E: Section
 * F: Activity 1: Comic Strip Link
 * G: Activity 2: Generated Image Link
 * H: Activity 3: Animated Character Link
 * I: Agreed for Certificate
 * J: Certificate Downloaded
 */

import { createMockAdapter } from './mockAdapter.js';

export function createAppsScriptAdapter(config) {
  const localCache = createMockAdapter(config);
  const endpoint = (config.submission.appsScriptEndpoint || '').trim();

  async function postPayload(payload) {
    if (!endpoint) {
      throw new Error(
        'Apps Script endpoint is not configured yet. Set config.submission.appsScriptEndpoint or switch SUBMISSION_SOURCE to "mock".'
      );
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Submission server returned HTTP ${response.status}. Please try again.`);
    }

    let body = null;
    try {
      body = await response.json();
    } catch {
      body = { ok: true };
    }

    if (body && body.ok === false) {
      throw new Error(body.error || 'Submission was rejected by the server.');
    }

    return body || { ok: true };
  }

  return {
    async getProgress() {
      return localCache.getProgress();
    },

    async saveDetails(details) {
      return localCache.saveDetails(details);
    },

    async submitActivity(record) {
      const existing = await localCache.getProgress();
      const submissionId = `KLE-${Date.now().toString(36).toUpperCase()}`;

      const payload = {
        action: 'submit_activity',
        submissionId,
        timestamp: new Date().toISOString(),
        studentName: record.student,
        schoolName: record.school,
        gradeClass: record.class,
        section: record.section || '',
        activityId: record.activityId,
        link: record.link,
        activity1Link:
          record.activityId === 'activity-1'
            ? record.link
            : existing.submissions?.['activity-1']?.link || '',
        activity2Link:
          record.activityId === 'activity-2'
            ? record.link
            : existing.submissions?.['activity-2']?.link || '',
        activity3Link:
          record.activityId === 'activity-3'
            ? record.link
            : existing.submissions?.['activity-3']?.link || '',
        agreedForCertificate: record.consent ? 'Yes' : 'No',
        certificateDownloaded: existing.certificateDownloaded ? 'Yes' : 'No'
      };

      const body = await postPayload(payload);

      return localCache.submitActivity({
        ...record,
        submissionId: body?.submissionId || submissionId,
        adapter: 'appsscript'
      });
    },

    async markCertificateDownloaded(details, submissions) {
      const payload = {
        action: 'certificate_downloaded',
        timestamp: new Date().toISOString(),
        studentName: details.student,
        schoolName: details.school,
        gradeClass: details.class,
        section: details.section || '',
        activity1Link: submissions?.['activity-1']?.link || '',
        activity2Link: submissions?.['activity-2']?.link || '',
        activity3Link: submissions?.['activity-3']?.link || '',
        agreedForCertificate: details.consent ? 'Yes' : 'No',
        certificateDownloaded: 'Yes'
      };

      await postPayload(payload);
      return { ok: true };
    },

    async resetProgress() {
      return localCache.resetProgress();
    }
  };
}
