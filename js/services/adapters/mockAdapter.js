/**
 * Offline Mock Submission Adapter (localStorage backed).
 * Allows the entire KLE student activity & progress flow to work offline.
 */

let memoryStore = null;

function defaultState() {
  return {
    details: {
      student: '',
      school: '',
      class: '',
      section: '',
      consent: true
    },
    submissions: {}
  };
}

function readRaw(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return memoryStore || defaultState();
    const parsed = JSON.parse(raw);
    return {
      details: { ...defaultState().details, ...(parsed.details || {}) },
      submissions: parsed.submissions && typeof parsed.submissions === 'object' ? parsed.submissions : {}
    };
  } catch {
    return memoryStore || defaultState();
  }
}

function writeRaw(storageKey, data) {
  memoryStore = data;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // Storage quota or restricted mode; retain in-memory progress for session
  }
}

export function createMockAdapter(config) {
  const storageKey = config.submission.storageKey;

  return {
    async getProgress() {
      return readRaw(storageKey);
    },

    async saveDetails(details) {
      const current = readRaw(storageKey);
      const next = {
        ...current,
        details: {
          student: details.student || '',
          school: details.school || '',
          class: details.class || '',
          section: details.section || '',
          consent: Boolean(details.consent)
        }
      };
      writeRaw(storageKey, next);
      return next;
    },

    async submitActivity(record) {
      // Brief simulated latency so loading states and aria-live announcements feel natural
      await new Promise((resolve) => window.setTimeout(resolve, 260));

      const current = readRaw(storageKey);
      const savedRecord = {
        ...record,
        adapter: 'mock',
        submittedAt: new Date().toISOString(),
        submissionId: `KLE-${Date.now().toString(36).toUpperCase()}`
      };

      const next = {
        details: {
          student: record.student,
          school: record.school,
          class: record.class,
          section: record.section || '',
          consent: Boolean(record.consent)
        },
        submissions: {
          ...current.submissions,
          [record.activityId]: savedRecord
        }
      };

      writeRaw(storageKey, next);
      return {
        ok: true,
        record: savedRecord,
        progress: next
      };
    }
  };
}
