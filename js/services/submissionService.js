/**
 * Submission & Certificate Service.
 * Orchestrates strict A1/A2/A3 Adobe Express prefix validation, duplicate/abuse guards,
 * adapter selection ("mock" vs "appsscript" 10-column Google Sheet), progress tracking,
 * and certificate download status syncing.
 */
import { SITE_CONFIG } from '../../config/site.config.js';
import { createMockAdapter } from './adapters/mockAdapter.js';
import { createAppsScriptAdapter } from './adapters/appsScriptAdapter.js';

export const ALLOWED_LINK_PREFIXES = [
  'https://express.adobe.com/',
  'https://new.express.adobe.com/',
  'https://go.adobe.com/'
];

const STRICT_ADOBE_LINK_REGEX =
  /^https:\/\/(express\.adobe\.com|new\.express\.adobe\.com|go\.adobe\.com)\/\S+$/i;

const inFlightActivities = new Set();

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
    return {
      valid: false,
      message: 'Please paste your Adobe Express project link before submitting.'
    };
  }

  if (/\s/.test(link)) {
    return {
      valid: false,
      message: 'Link cannot contain spaces. Paste only your Adobe Express project URL.'
    };
  }

  const lower = link.toLowerCase();
  const hasAllowedPrefix = ALLOWED_LINK_PREFIXES.some((prefix) => lower.startsWith(prefix));
  const activity = config.activities.find((item) => item.id === activityId);
  const pattern = activity?.linkRegex ? new RegExp(activity.linkRegex, 'i') : STRICT_ADOBE_LINK_REGEX;

  if (!hasAllowedPrefix || !pattern.test(link)) {
    return {
      valid: false,
      message:
        'Invalid link. Link must start with https://new.express.adobe.com/, https://express.adobe.com/, or https://go.adobe.com/.'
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

  if (inFlightActivities.has(activityId)) {
    throw new Error('Submission is already in progress for this activity.');
  }

  const adapter = getAdapter(config);
  const activityMeta = config.activities.find((item) => item.id === activityId);

  inFlightActivities.add(activityId);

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
 * Participation Certificate Builder.
 * Prepares certificate data WITHOUT marking "Certificate Downloaded" = "Yes" yet;
 * Sheet Column J stays "No" until markCertificateDownloaded() runs upon actual PNG download.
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

  const issuedAt = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return {
    status: 'ready_png',
    certificateId: `KLE-CERT-${Date.now().toString(36).toUpperCase()}`,
    student: details.student,
    school: details.school,
    studentClass: details.class,
    section: details.section || '',
    community: config.brand.communityName,
    societyFullName: config.brand.societyFullName || 'Karnatak Lingayat Education Society',
    programName: config.brand.appName,
    issuedAt,
    activitiesCompleted: submittedIds.length,
    downloadUrl: config.submission.certificateEndpoint || ''
  };
}

/**
 * Records "Certificate Downloaded" = "Yes" in Google Sheets (Column J) once the
 * student clicks the PNG download button.
 */
export async function markCertificateDownloaded(details, submissions, config = SITE_CONFIG) {
  const adapter = getAdapter(config);
  if (typeof adapter.markCertificateDownloaded === 'function') {
    return adapter.markCertificateDownloaded(details, submissions);
  }
  return { ok: true };
}

/**
 * Resets local student details and submitted activity cards so the form is
 * immediately ready for the next student response.
 */
export async function resetProgress(config = SITE_CONFIG) {
  const adapter = getAdapter(config);
  if (typeof adapter.resetProgress === 'function') {
    return adapter.resetProgress();
  }
  return {
    details: { student: '', school: '', class: '', section: '', consent: true },
    submissions: {},
    certificateDownloaded: false
  };
}
