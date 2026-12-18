/**
 * Student Details Form card with inline validation, required fields,
 * Class 1-12 dropdown driven by config, and consent checkbox box.
 */
import { ICONS, escapeHtml } from './icons.js';

export function renderStudentDetailsForm({ config, savedDetails = {} }) {
  const formCfg = config.student.activitiesSection.detailsForm;
  const f = formCfg.fields;

  const studentName = savedDetails.student || '';
  const schoolName = savedDetails.school || '';
  const selectedClass = savedDetails.class || '';
  const sectionVal = savedDetails.section || '';
  // Default checked style on first visit unless user explicitly unchecked it
  const consentChecked = savedDetails.consent !== false;

  const classOptions = config.classes
    .map(
      (cls) =>
        `<option value="${escapeHtml(cls)}" ${selectedClass === cls ? 'selected' : ''}>${escapeHtml(cls)}</option>`
    )
    .join('');

  return `
    <section class="card details-card" aria-labelledby="student-details-heading">
      <div class="details-card__header">
        <h3 id="student-details-heading" class="details-card__title">${escapeHtml(formCfg.title)}</h3>
        <p class="details-card__subtitle">${escapeHtml(formCfg.subtitle)}</p>
      </div>

      <form id="student-details-form" novalidate>
        <div class="form-grid">
          <div class="form-field" data-field-wrap="student">
            <label class="form-field__label" for="student-name">
              ${escapeHtml(f.studentName.label)}
              <span class="form-field__required" aria-hidden="true">*</span>
            </label>
            <div class="input-wrap">
              <span class="input-wrap__icon" aria-hidden="true">${ICONS.user}</span>
              <input
                id="student-name"
                name="student"
                type="text"
                class="form-input"
                placeholder="${escapeHtml(f.studentName.placeholder)}"
                value="${escapeHtml(studentName)}"
                autocomplete="name"
                maxlength="100"
                required
                aria-describedby="err-student"
              />
            </div>
            <p id="err-student" class="form-field__error" role="alert" aria-live="polite"></p>
          </div>

          <div class="form-field" data-field-wrap="school">
            <label class="form-field__label" for="student-school">
              ${escapeHtml(f.schoolName.label)}
              <span class="form-field__required" aria-hidden="true">*</span>
            </label>
            <div class="input-wrap">
              <span class="input-wrap__icon" aria-hidden="true">${ICONS.school}</span>
              <input
                id="student-school"
                name="school"
                type="text"
                class="form-input"
                placeholder="${escapeHtml(f.schoolName.placeholder)}"
                value="${escapeHtml(schoolName)}"
                autocomplete="organization"
                maxlength="140"
                required
                aria-describedby="err-school"
              />
            </div>
            <p id="err-school" class="form-field__error" role="alert" aria-live="polite"></p>
          </div>

          <div class="form-field" data-field-wrap="class">
            <label class="form-field__label" for="student-class">
              ${escapeHtml(f.studentClass.label)}
              <span class="form-field__required" aria-hidden="true">*</span>
            </label>
            <div class="input-wrap">
              <span class="input-wrap__icon" aria-hidden="true">${ICONS.graduationCap}</span>
              <select
                id="student-class"
                name="class"
                class="form-select"
                required
                aria-describedby="err-class"
              >
                <option value="">${escapeHtml(f.studentClass.placeholder)}</option>
                ${classOptions}
              </select>
              <span class="input-wrap__chevron" aria-hidden="true">${ICONS.chevronDown}</span>
            </div>
            <p id="err-class" class="form-field__error" role="alert" aria-live="polite"></p>
          </div>

          <div class="form-field" data-field-wrap="section">
            <label class="form-field__label" for="student-section">
              ${escapeHtml(f.section.label)}
              <span class="form-field__optional">${escapeHtml(f.section.optionalTag)}</span>
            </label>
            <div class="input-wrap">
              <span class="input-wrap__icon" aria-hidden="true">${ICONS.layers}</span>
              <input
                id="student-section"
                name="section"
                type="text"
                class="form-input"
                placeholder="${escapeHtml(f.section.placeholder)}"
                value="${escapeHtml(sectionVal)}"
                maxlength="24"
              />
            </div>
          </div>
        </div>

        <div class="consent-box" data-field-wrap="consent">
          <label class="consent-box__label" for="student-consent">
            <input
              id="student-consent"
              name="consent"
              type="checkbox"
              class="consent-box__input"
              ${consentChecked ? 'checked' : ''}
              required
              aria-describedby="err-consent"
            />
            <span>
              ${escapeHtml(f.consent.label)}<span class="form-field__required" aria-hidden="true">*</span>
            </span>
          </label>
          <p id="err-consent" class="consent-box__error" role="alert" aria-live="polite"></p>
        </div>
      </form>
    </section>
  `;
}

export function mountStudentDetailsForm(container, { onChange }) {
  const form = container.querySelector('#student-details-form');
  if (!form) {
    return {
      getValues: () => ({ student: '', school: '', class: '', section: '', consent: false }),
      validate: () => ({ valid: false, values: {} })
    };
  }

  const fields = {
    student: form.querySelector('#student-name'),
    school: form.querySelector('#student-school'),
    class: form.querySelector('#student-class'),
    section: form.querySelector('#student-section'),
    consent: form.querySelector('#student-consent')
  };

  const getValues = () => ({
    student: fields.student.value.trim(),
    school: fields.school.value.trim(),
    class: fields.class.value.trim(),
    section: fields.section.value.trim(),
    consent: Boolean(fields.consent.checked)
  });

  const setFieldError = (name, message) => {
    const wrap = form.querySelector(`[data-field-wrap="${name}"]`);
    const errEl = form.querySelector(`#err-${name}`);
    if (wrap) wrap.classList.toggle('has-error', Boolean(message));
    if (errEl) errEl.textContent = message || '';
  };

  const validateSingle = (name) => {
    const v = getValues();
    if (name === 'student') {
      if (!v.student) {
        setFieldError('student', 'Please enter the student name.');
        return false;
      }
      if (v.student.length < 2) {
        setFieldError('student', 'Please enter at least 2 characters for the student name.');
        return false;
      }
      setFieldError('student', '');
      return true;
    }

    if (name === 'school') {
      if (!v.school) {
        setFieldError('school', 'Please enter your KLE school name and location.');
        return false;
      }
      if (v.school.length < 3) {
        setFieldError('school', 'Please enter a valid school name and location.');
        return false;
      }
      setFieldError('school', '');
      return true;
    }

    if (name === 'class') {
      if (!v.class) {
        setFieldError('class', 'Please select your class.');
        return false;
      }
      setFieldError('class', '');
      return true;
    }

    if (name === 'consent') {
      if (!v.consent) {
        setFieldError('consent', 'Consent is required so your name can appear on the certificate.');
        return false;
      }
      setFieldError('consent', '');
      return true;
    }

    return true;
  };

  const validate = ({ focusFirstError = true } = {}) => {
    const order = ['student', 'school', 'class', 'consent'];
    let firstInvalid = null;

    order.forEach((name) => {
      const ok = validateSingle(name);
      if (!ok && !firstInvalid) {
        firstInvalid = fields[name];
      }
    });

    if (firstInvalid && focusFirstError) {
      firstInvalid.focus();
      firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    return {
      valid: !firstInvalid,
      values: getValues()
    };
  };

  ['student', 'school', 'class', 'section', 'consent'].forEach((name) => {
    const el = fields[name];
    if (!el) return;
    const eventName = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
    el.addEventListener(eventName, () => {
      if (name !== 'section') {
        const wrap = form.querySelector(`[data-field-wrap="${name}"]`);
        if (wrap?.classList.contains('has-error') || name === 'consent') {
          validateSingle(name);
        }
      }
      if (typeof onChange === 'function') {
        onChange(getValues());
      }
    });

    if (name !== 'section' && name !== 'consent') {
      el.addEventListener('blur', () => validateSingle(name));
    }
  });

  return { getValues, validate };
}
