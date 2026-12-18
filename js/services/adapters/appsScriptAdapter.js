/**
 * Google Apps Script Submission Adapter (Stubbed — Ready for Production Endpoint).
 *
 * TODO: Deploy a Google Apps Script Web App bound to your KLE Tracking Sheet and
 * set config.submission.appsScriptEndpoint + config.submission.SUBMISSION_SOURCE = "appsscript".
 *
 * Expected POST Payload (JSON sent as text/plain;charset=utf-8 to avoid CORS preflight):
 * {
 *   "submissionId": "KLE-...",
 *   "timestamp": "2026-01-15T10:30:00.000Z",
 *   "community": "KLE",
 *   "student": "Student Full Name",
 *   "school": "KLE School, City",
 *   "class": "Class 8",
 *   "section": "A",
 *   "consent": true,
 *   "activityId": "activity-1",
 *   "activityTitle": "Make a Comic Strip",
 *   "link": "https://new.express.adobe.com/...",
 *   "userAgent": "Mozilla/5.0 ..."
 * }
 *
 * Recommended Google Sheet Columns (Row 1 headers):
 * A: Timestamp
 * B: Submission ID
 * C: Community
 * D: Student Name
 * E: School Name
 * F: Class
 * G: Section
 * H: Certificate Consent
 * I: Activity ID
 * J: Activity Title
 * K: Adobe Express Link
 * L: Client User Agent
 * M: Certificate Issued At (optional, updated by certificate workflow)
 */

import { createMockAdapter } from './mockAdapter.js';

export function createAppsScriptAdapter(config) {
  const localCache = createMockAdapter(config);
  const endpoint = (config.submission.appsScriptEndpoint || '').trim();

  return {
    async getProgress() {
      // Progress is mirrored in browser storage for instant restore across refreshes
      return localCache.getProgress();
    },

    async saveDetails(details) {
      return localCache.saveDetails(details);
    },

    async submitActivity(record) {
      if (!endpoint) {
        throw new Error(
          'Apps Script endpoint is not configured yet. Set config.submission.appsScriptEndpoint or switch SUBMISSION_SOURCE to "mock".'
        );
      }

      const submissionId = `KLE-${Date.now().toString(36).toUpperCase()}`;
      const payload = {
        submissionId,
        timestamp: new Date().toISOString(),
        community: config.brand.communityName,
        student: record.student,
        school: record.school,
        class: record.class,
        section: record.section || '',
        consent: Boolean(record.consent),
        activityId: record.activityId,
        activityTitle: record.activityTitle || record.activityId,
        link: record.link,
        userAgent: navigator.userAgent
      };

      // TODO: Confirm response schema returned by your Apps Script doPost(e) handler.
      // Expected response: { "ok": true, "submissionId": "..." }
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
        // Some Apps Script deployments return plain text OK
        body = { ok: true };
      }

      if (body && body.ok === false) {
        throw new Error(body.error || 'Submission was rejected by the server.');
      }

      // Mirror verified submission into browser storage so UI locks cleanly across reloads
      const cached = await localCache.submitActivity({
        ...record,
        submissionId: body?.submissionId || submissionId,
        adapter: 'appsscript'
      });

      return cached;
    }
  };
}
