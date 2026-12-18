/**
 * Submission & Certificate Service.
 * Orchestrates validation, duplicate/abuse protection, adapter selection
 * ("mock" vs "appsscript"), progress tracking, and stubbed certificate generation.
 */
import { SITE_CONFIG } from '../../config/site.config.js';
import { createMockAdapter } from './adapters/mockAdapter.js';
import { createAppsScriptAdapter } from './adapters/appsScriptAdapter.js';

const inFlightActivities = new Set();
let lastSubmitTimestamp = 0;

function getAdapter(config = SITE_CONFIG) {
  const source = String(config.submission.SUBMISSION_SOURCE || 'mock').toLowerCase();
  if (source === 'appsscript') {
    return createAppsScriptAdapter(config);
  }
  return createMockAdapter(config);
}

function normalizeUrl(raw) {
  return String(raw || '').trim().replace(/\/+$/, '');
}

export function validateActivityLink(activityId, rawLink, config = SITE_CONFIG) {
  const link = String(rawLink || '').trim();
  if (!link) {
    return { valid: false, message: 'Please paste your Adobe Express project link before submitting.' };
  }

  if (link.length > 500) {
    return { valid: false, message: 'The submitted URL is unusually long. Please check and paste the share link again.' };
  }

  const activity = config.activities.find((item) => item.id === activityId);
  const pattern = activity?.linkRegex
    ? new RegExp(activity.linkRegex, 'i')
    : /^https:\/\/(go\.adobe\.com|new\.express\.adobe\.com|express\.adobe\.com)\/\S+$/i;

  if (!pattern.test(link)) {
    return {
      valid: false,
      message:
        'Invalid link format. Use a link starting with https://go.adobe.com/, https://new.express.adobe.com/, or https://express.adobe.com/.'
    };
  }

  return { valid: true, normalized: normalizeUrl(link) };
}

export async function getProgress(config = SITE_CONFIG) {
  const adapter = getAdapter(config);
  return adapter.getProgress();
}

export async function saveStudentDetails(details, config = SITE_CONFIG) {
  const adapter = getAdapter(config);
  return adapter.saveDetails(details);
}

export async function submitActivity(
  { student, school, class: studentClass, section = '', consent = true, activityId, link },
  config = SITE_CONFIG
) {
  const trimmedStudent = String(student || '').trim();
  const trimmedSchool = String(school || '').trim();
  const trimmedClass = String(studentClass || '').trim();
  const trimmedSection = String(section || '').trim();
  const trimmedLink = String(link || '').trim();

  if (trimmedStudent.length < 2 || trimmedSchool.length < 3 || !trimmedClass || !consent) {
    throw new Error('Please complete all required Student Details and confirm certificate consent first.');
  }

  const linkCheck = validateActivityLink(activityId, trimmedLink, config);
  if (!linkCheck.valid) {
    throw new Error(linkCheck.message);
  }

  // Client-side abuse / double-click cooldown guard
  const now = Date.now();
  const minCooldown = Number(config.submission.minCooldownMs) || 1200;
  if (inFlightActivities.has(activityId)) {
    throw new Error('Submission is already in progress for this activity.');
  }
  if (now - lastSubmitTimestamp < minCooldown) {
    throw new Error('Please wait a moment before submitting again.');
  }

  const adapter = getAdapter(config);
  const existing = await adapter.getProgress();

  // Prevent re-submitting a locked activity
  if (existing.submissions?.[activityId]?.link) {
    throw new Error('This activity has already been submitted.');
  }

  // Duplicate URL check across different activities
  const normalizedTarget = linkCheck.normalized.toLowerCase();
  const duplicateEntry = Object.values(existing.submissions || {}).find(
    (entry) => entry?.link && normalizeUrl(entry.link).toLowerCase() === normalizedTarget
  );
  if (duplicateEntry) {
    throw new Error(
      'This exact Adobe Express link was already submitted for another activity. Please submit a unique creation for each activity.'
    );
  }

  const activityMeta = config.activities.find((item) => item.id === activityId);

  inFlightActivities.add(activityId);
  lastSubmitTimestamp = now;

  try {
    return await adapter.submitActivity({
      student: trimmedStudent,
      school: trimmedSchool,
      class: trimmedClass,
      section: trimmedSection,
      consent: Boolean(consent),
      activityId,
      activityTitle: activityMeta ? activityMeta.title : activityId,
      link: trimmedLink
    });
  } finally {
    inFlightActivities.delete(activityId);
  }
}

/**
 * Participation Certificate Generator (Stubbed).
 *
 * TODO: Connect this function to your real KLE Certificate Generator backend
 * (e.g., Google Apps Script PDF generator, Slides template merge, or Cloud Function)
 * using config.submission.certificateEndpoint.
 */
export async function generateCertificate(details, submissions, config = SITE_CONFIG) {
  const totalRequired = config.activities.length;
  const submittedIds = Object.keys(submissions || {}).filter((id) => Boolean(submissions[id]?.link));

  if (submittedIds.length < totalRequired) {
    throw new Error(`Please submit all ${totalRequired} activities before generating your certificate.`);
  }

  if (!details?.student || !details?.school || !details?.class || !details?.consent) {
    throw new Error('Please ensure your student name, school, class, and consent are completed.');
  }

  // Simulate async verification
  await new Promise((resolve) => window.setTimeout(resolve, 260));

  const issuedAt = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  // TODO: Replace stubbed object with real signed PDF download URL from certificateEndpoint
  return {
    status: 'stub_preview',
    certificateId: `KLE-CERT-${Date.now().toString(36).toUpperCase()}`,
    student: details.student,
    school: details.school,
    studentClass: details.class,
    section: details.section || '',
    community: config.brand.communityName,
    programName: config.brand.appName,
    issuedAt,
    activitiesCompleted: submittedIds.length,
    downloadUrl: config.submission.certificateEndpoint || ''
  };
}
