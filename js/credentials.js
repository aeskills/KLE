/**
 * KLE X Adobe Express for Education — Dedicated Student & Teacher Credentials Portal
 * Non-navigable page (no back link or audience switcher) styled in KLE's heritage palette.
 */
import { SITE_CONFIG } from '../config/site.config.js';
import { ICONS, escapeHtml, renderBrandNameHtml } from './components/icons.js';
import { renderFooter } from './components/Footer.js';
import { showYoutubeTooltip } from './components/Header.js';
import { showToast } from './components/Toast.js';
import { buildXlsxBlob, triggerFileDownload } from './utils/xlsxBuilder.js';

const ALL_SCHOOLS_VALUE = '__ALL__';

const EXTRA_ICONS = {
  reset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
  key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`
};

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
}

function safeFilePart(name) {
  return String(name || 'KLE')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function renderNonNavigableHeader(config) {
  const shortParts = config.brand.shortName.split(' X ');
  const shortHtml =
    shortParts.length === 2
      ? `<span>${escapeHtml(shortParts[0])}</span><span class="brand-x">X</span><span>${escapeHtml(shortParts[1])}</span>`
      : escapeHtml(config.brand.shortName);

  const societyLine = config.brand.societyFullName
    ? `<span class="site-header__society">${escapeHtml(config.brand.societyFullName)}</span>`
    : '';

  const tooltipCfg = config.header.youtubeTooltip || {
    message: 'Subscribe on YouTube to explore Adobe Express independently.',
    durationMs: 4000
  };

  return `
    <header class="site-header">
      <div class="tricolour-bar" aria-hidden="true"></div>
      <div class="site-header__inner">
        <div class="cred-header__brand" aria-label="${escapeHtml(config.brand.appName)}">
          <img
            src="${escapeHtml(config.brand.emblemPath)}"
            alt="${escapeHtml(config.brand.emblemAlt)}"
            class="site-header__emblem"
            width="42"
            height="42"
          />
          <span class="site-header__brand-text">
            <span class="site-header__title">
              <span class="site-header__title-full">${renderBrandNameHtml(config.brand)}</span>
              <span class="site-header__title-short">${shortHtml}</span>
            </span>
            ${societyLine}
          </span>
        </div>

        <div class="site-header__actions">
          <div class="site-header__yt-wrap" data-yt-wrap>
            <a
              href="${escapeHtml(config.header.youtubeChannelUrl)}"
              class="btn btn--youtube"
              data-yt-btn
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="yt-channel-tooltip"
              title="${escapeHtml(config.header.youtubeChannelName || 'Create Joy Happiness')} — ${escapeHtml(tooltipCfg.message)}"
            >
              ${ICONS.youtubePlay}
              <span>${escapeHtml(config.header.youtubeButtonLabel)}</span>
            </a>

            <div
              id="yt-channel-tooltip"
              class="yt-tooltip"
              role="tooltip"
              aria-hidden="true"
              data-yt-tooltip
            >
              <span class="yt-tooltip__arrow" aria-hidden="true"></span>
              <div class="yt-tooltip__body">
                <span class="yt-tooltip__dot-wrap" aria-hidden="true">
                  <span class="yt-tooltip__dot"></span>
                </span>
                <p class="yt-tooltip__text">${escapeHtml(tooltipCfg.message)}</p>
                <button
                  type="button"
                  class="yt-tooltip__close"
                  data-yt-tooltip-close
                  aria-label="Dismiss tip"
                >
                  ${ICONS.close}
                </button>
              </div>
              <div class="yt-tooltip__timeline" aria-hidden="true">
                <span class="yt-tooltip__timeline-fill" data-yt-timeline></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderCredentialsLayout(indexData) {
  const studentSchools = indexData.schools.filter((s) => s.studentCount > 0);
  const teacherSchools = indexData.schools.filter((s) => s.teacherCount > 0);
  const totalStudents = studentSchools.reduce((sum, s) => sum + s.studentCount, 0);

  const studentSchoolOptions = studentSchools
    .map(
      (s) =>
        `<option value="${escapeHtml(s.slug)}">${escapeHtml(s.name)} (${s.studentCount.toLocaleString('en-IN')} students &bull; ${s.classes.length} classes)</option>`
    )
    .join('');

  const teacherSchoolOptions = teacherSchools
    .map(
      (s) =>
        `<option value="${escapeHtml(s.slug)}">${escapeHtml(s.name)} (${s.teacherCount} teachers)</option>`
    )
    .join('');

  return `
    <!-- Section 1: Student Credentials -->
    <section class="cred-section" aria-labelledby="student-cred-heading">
      <div class="cred-heading">
        <h1 id="student-cred-heading" class="cred-heading__title">
          Student <span class="cred-heading__accent">Credentials</span>
        </h1>
        <span class="cred-heading__rule" aria-hidden="true"></span>
      </div>

      <div class="cred-card" data-student-card>
        <div class="cred-card__top">
          <p class="cred-card__eyebrow">CHOOSE SCHOOL &amp; CLASSES</p>
          <button type="button" class="cred-reset-btn" data-student-reset>
            ${EXTRA_ICONS.reset}
            <span>Reset</span>
          </button>
        </div>

        <!-- Step 1: Select School -->
        <div class="cred-step">
          <label class="cred-step__label" for="student-school-select">
            <span class="cred-step__num" aria-hidden="true">1</span>
            <span>Select School <span class="form-field__required" aria-hidden="true">*</span></span>
          </label>
          <div class="cred-select-wrap">
            <select id="student-school-select" class="cred-select" data-student-school>
              <option value="">Choose a KLE School...</option>
              <option value="${ALL_SCHOOLS_VALUE}">All Schools — All KLE Schools (${totalStudents.toLocaleString('en-IN')} students)</option>
              ${studentSchoolOptions}
            </select>
            <span class="cred-select-wrap__chevron" aria-hidden="true">${ICONS.chevronDown}</span>
          </div>
        </div>

        <!-- Step 2: Multi-Select Classes & Download -->
        <div class="cred-step">
          <span class="cred-step__label" id="student-classes-label">
            <span class="cred-step__num" aria-hidden="true">2</span>
            <span>Select Classes (all, or pick one or more) <span class="form-field__required" aria-hidden="true">*</span></span>
          </span>

          <div class="cred-step__row">
            <div class="multiselect" data-class-multiselect>
              <button
                type="button"
                class="multiselect__trigger"
                data-ms-trigger
                aria-labelledby="student-classes-label"
                aria-haspopup="listbox"
                aria-expanded="false"
                disabled
              >
                <span class="multiselect__trigger-text is-placeholder" data-ms-text>Select a School first...</span>
                <span class="multiselect__chevron" aria-hidden="true">${ICONS.chevronDown}</span>
              </button>

              <div class="multiselect__menu" data-ms-menu role="listbox" aria-multiselectable="true">
                <div class="multiselect__search-wrap">
                  <input
                    type="search"
                    class="multiselect__search"
                    data-ms-search
                    placeholder="Filter classes (e.g., 5A, 8, 10B)..."
                    aria-label="Filter classes"
                  />
                </div>
                <div class="multiselect__list" data-ms-list></div>
              </div>
            </div>

            <button
              type="button"
              class="btn btn--gold cred-action-btn"
              data-download-students
              disabled
            >
              ${EXTRA_ICONS.download}
              <span>Download Student Credentials</span>
            </button>
          </div>

          <div class="cred-selected-chips" data-selected-chips></div>

          <p class="cred-step__hint">
            Select a KLE school to download student IDs and passwords for all classes (school &amp; class-wise tabs) or specific classes, or pick <strong>All Schools</strong> for school-wise tabs (2 columns only: Student ID &amp; Password).
          </p>
        </div>
      </div>
    </section>

    <!-- Section Divider Pill -->
    <div class="cred-divider">
      <span class="section-pill section-pill--gold">
        ${ICONS.presentation}
        <span>FOR EDUCATORS</span>
      </span>
    </div>

    <!-- Section 2: Teacher Credentials -->
    <section class="cred-section" aria-labelledby="teacher-cred-heading">
      <div class="cred-heading">
        <h2 id="teacher-cred-heading" class="cred-heading__title">
          Teacher <span class="cred-heading__accent">Credentials</span>
        </h2>
        <span class="cred-heading__rule" aria-hidden="true"></span>
      </div>

      <div class="cred-card" data-teacher-card>
        <div class="cred-card__top">
          <p class="cred-card__eyebrow">CHOOSE SCHOOL &amp; TEACHER</p>
          <button type="button" class="cred-reset-btn" data-teacher-reset>
            ${EXTRA_ICONS.reset}
            <span>Reset</span>
          </button>
        </div>

        <!-- Step 1: Select School -->
        <div class="cred-step">
          <label class="cred-step__label" for="teacher-school-select">
            <span class="cred-step__num" aria-hidden="true">1</span>
            <span>Select School <span class="form-field__required" aria-hidden="true">*</span></span>
          </label>
          <div class="cred-select-wrap">
            <select id="teacher-school-select" class="cred-select" data-teacher-school>
              <option value="">Choose a KLE School...</option>
              ${teacherSchoolOptions}
            </select>
            <span class="cred-select-wrap__chevron" aria-hidden="true">${ICONS.chevronDown}</span>
          </div>
        </div>

        <!-- Step 2: Select Teacher Name + Get Credentials -->
        <div class="cred-step">
          <label class="cred-step__label" for="teacher-name-input">
            <span class="cred-step__num" aria-hidden="true">2</span>
            <span>Select Teacher Name <span class="form-field__required" aria-hidden="true">*</span></span>
          </label>

          <div class="cred-step__row">
            <div class="teacher-picker is-disabled" data-teacher-picker>
              <span class="teacher-picker__tag">Teacher</span>
              <div class="teacher-picker__select-wrap">
                <input
                  id="teacher-name-input"
                  type="text"
                  class="teacher-picker__input"
                  data-teacher-input
                  placeholder="Select a School first..."
                  autocomplete="off"
                  disabled
                  aria-autocomplete="list"
                  aria-expanded="false"
                />
                <span class="cred-select-wrap__chevron" aria-hidden="true">${ICONS.chevronDown}</span>
                <div class="teacher-picker__menu" data-teacher-menu role="listbox"></div>
              </div>
            </div>

            <button
              type="button"
              class="btn btn--gold cred-action-btn"
              data-get-teacher-cred
              disabled
            >
              ${EXTRA_ICONS.key}
              <span>Get Credentials</span>
            </button>
          </div>

          <p class="cred-step__hint">
            Select your KLE school first, then select your name from the dropdown to view and copy your Adobe Express login credentials.
          </p>
        </div>

        <!-- Revealed Teacher Credentials Card -->
        <div class="cred-result" data-teacher-result hidden aria-live="polite"></div>
      </div>
    </section>
  `;
}

async function init() {
  const headerRoot = document.getElementById('cred-header-root');
  const appRoot = document.getElementById('cred-app-root');
  const footerRoot = document.getElementById('cred-footer-root');

  if (headerRoot) headerRoot.innerHTML = renderNonNavigableHeader(SITE_CONFIG);
  if (footerRoot) footerRoot.innerHTML = renderFooter(SITE_CONFIG);

  // Trigger the 4-second YouTube navbar timeline tooltip after brief settle
  const tooltipDuration = Number(SITE_CONFIG.header.youtubeTooltip?.durationMs) || 4000;
  window.setTimeout(() => showYoutubeTooltip(tooltipDuration), 450);

  let indexData;
  let teachersBySlug;
  try {
    const [idxRes, tchRes] = await Promise.all([
      fetch('./assets/data/credentials-index.json'),
      fetch('./assets/data/teachers.json')
    ]);
    if (!idxRes.ok || !tchRes.ok) throw new Error('Unable to load KLE credentials directory.');
    indexData = await idxRes.json();
    teachersBySlug = await tchRes.json();
  } catch (err) {
    if (appRoot) {
      appRoot.innerHTML = `
        <div class="cred-card">
          <h2 class="cred-heading__title" style="font-size:1.35rem;">Unable to load credentials directory</h2>
          <p class="cred-step__hint">${escapeHtml(err?.message || 'Please reload the page.')}</p>
        </div>
      `;
    }
    return;
  }

  if (!appRoot) return;
  appRoot.innerHTML = renderCredentialsLayout(indexData);

  const schoolBySlug = new Map(indexData.schools.map((s) => [s.slug, s]));
  const schoolDataCache = new Map();

  async function loadSchoolStudents(slug) {
    if (schoolDataCache.has(slug)) return schoolDataCache.get(slug);
    const res = await fetch(`./assets/data/schools/${encodeURIComponent(slug)}.json`);
    if (!res.ok) throw new Error(`Failed to load student data for ${slug}`);
    const data = await res.json();
    schoolDataCache.set(slug, data);
    return data;
  }

  /* ========================================================================
     SECTION 1: STUDENT CREDENTIALS CONTROLLER
     ======================================================================== */
  const studentSchoolEl = appRoot.querySelector('[data-student-school]');
  const studentResetBtn = appRoot.querySelector('[data-student-reset]');
  const msWrap = appRoot.querySelector('[data-class-multiselect]');
  const msTrigger = appRoot.querySelector('[data-ms-trigger]');
  const msText = appRoot.querySelector('[data-ms-text]');
  const msSearch = appRoot.querySelector('[data-ms-search]');
  const msList = appRoot.querySelector('[data-ms-list]');
  const chipsHost = appRoot.querySelector('[data-selected-chips]');
  const downloadBtn = appRoot.querySelector('[data-download-students]');

  let activeStudentSlug = '';
  let selectedClasses = new Set();

  function closeMultiSelect() {
    msWrap.classList.remove('is-open');
    msTrigger.setAttribute('aria-expanded', 'false');
  }

  function syncStudentSummary() {
    if (!activeStudentSlug) {
      msTrigger.disabled = true;
      msText.textContent = 'Select a School first...';
      msText.classList.add('is-placeholder');
      chipsHost.innerHTML = '';
      downloadBtn.disabled = true;
      return;
    }

    if (activeStudentSlug === ALL_SCHOOLS_VALUE) {
      msTrigger.disabled = true;
      closeMultiSelect();
      msText.textContent = 'All Schools — All Classes (School-wise tabs)';
      msText.classList.remove('is-placeholder');
      chipsHost.innerHTML = `<span class="chip chip--feature-gold">${ICONS.check}<span>All ${indexData.schools.filter((s) => s.studentCount > 0).length} KLE Schools selected (1 tab per school + All Schools tab)</span></span>`;
      downloadBtn.disabled = false;
      return;
    }

    const school = schoolBySlug.get(activeStudentSlug);
    if (!school) return;
    msTrigger.disabled = false;

    const totalCls = school.classes.length;
    const count = selectedClasses.size;

    if (count === 0) {
      msText.textContent = 'Choose one or more classes...';
      msText.classList.add('is-placeholder');
      chipsHost.innerHTML = '';
      downloadBtn.disabled = true;
    } else if (count === totalCls) {
      msText.textContent = `All Classes (${totalCls} classes — ${school.studentCount.toLocaleString('en-IN')} students)`;
      msText.classList.remove('is-placeholder');
      chipsHost.innerHTML = `<span class="chip chip--feature-green">${ICONS.check}<span>All ${totalCls} classes selected (downloads All Classes + class-wise tabs)</span></span>`;
      downloadBtn.disabled = false;
    } else {
      const picked = school.classes.filter((c) => selectedClasses.has(c));
      const pickedCount = picked.reduce((sum, c) => sum + (school.classCounts[c] || 0), 0);
      msText.textContent =
        picked.length === 1
          ? `Class ${picked[0]} (${pickedCount} students)`
          : `${picked.length} classes selected (${pickedCount} students)`;
      msText.classList.remove('is-placeholder');
      chipsHost.innerHTML = picked
        .slice(0, 12)
        .map((c) => `<span class="chip chip--skill">Class ${escapeHtml(c)} (${school.classCounts[c] || 0})</span>`)
        .join('') +
        (picked.length > 12 ? `<span class="chip chip--skill">+${picked.length - 12} more</span>` : '');
      downloadBtn.disabled = false;
    }
  }

  function renderClassOptions(filterTerm = '') {
    const school = schoolBySlug.get(activeStudentSlug);
    if (!school) {
      msList.innerHTML = '';
      return;
    }

    const q = filterTerm.trim().toLowerCase();
    const allChecked = selectedClasses.size === school.classes.length;
    const matching = school.classes.filter((c) => !q || c.toLowerCase().includes(q) || `class ${c}`.toLowerCase().includes(q));

    const allRow = !q
      ? `
        <label class="multiselect__option multiselect__option--all">
          <span class="multiselect__option-left">
            <input type="checkbox" class="multiselect__checkbox" data-ms-all ${allChecked ? 'checked' : ''} />
            <span>Select All Classes</span>
          </span>
          <span class="multiselect__count">${school.studentCount.toLocaleString('en-IN')}</span>
        </label>
      `
      : '';

    const classRows = matching
      .map((cls) => {
        const checked = selectedClasses.has(cls);
        const cnt = school.classCounts[cls] || 0;
        return `
          <label class="multiselect__option">
            <span class="multiselect__option-left">
              <input type="checkbox" class="multiselect__checkbox" value="${escapeHtml(cls)}" data-ms-class ${checked ? 'checked' : ''} />
              <span>Class ${escapeHtml(cls)}</span>
            </span>
            <span class="multiselect__count">${cnt}</span>
          </label>
        `;
      })
      .join('');

    msList.innerHTML =
      allRow + (classRows || '<div class="teacher-picker__empty">No matching classes found.</div>');

    msList.querySelector('[data-ms-all]')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        selectedClasses = new Set(school.classes);
      } else {
        selectedClasses.clear();
      }
      renderClassOptions(msSearch.value);
      syncStudentSummary();
    });

    msList.querySelectorAll('[data-ms-class]').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        const cls = e.target.value;
        if (e.target.checked) selectedClasses.add(cls);
        else selectedClasses.delete(cls);
        const allCb = msList.querySelector('[data-ms-all]');
        if (allCb) allCb.checked = selectedClasses.size === school.classes.length;
        syncStudentSummary();
      });
    });
  }

  studentSchoolEl.addEventListener('change', () => {
    activeStudentSlug = studentSchoolEl.value;
    selectedClasses.clear();
    msSearch.value = '';
    closeMultiSelect();

    if (activeStudentSlug && activeStudentSlug !== ALL_SCHOOLS_VALUE) {
      const school = schoolBySlug.get(activeStudentSlug);
      if (school) {
        // Default to All Classes selected so teacher can download right away or narrow down
        selectedClasses = new Set(school.classes);
        renderClassOptions('');
      }
    }
    syncStudentSummary();
  });

  msTrigger.addEventListener('click', () => {
    if (msTrigger.disabled) return;
    const isOpen = msWrap.classList.toggle('is-open');
    msTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen) {
      renderClassOptions(msSearch.value);
      msSearch.focus();
    }
  });

  msSearch.addEventListener('input', () => renderClassOptions(msSearch.value));

  studentResetBtn.addEventListener('click', () => {
    studentSchoolEl.value = '';
    activeStudentSlug = '';
    selectedClasses.clear();
    msSearch.value = '';
    closeMultiSelect();
    syncStudentSummary();
  });

  downloadBtn.addEventListener('click', async () => {
    if (!activeStudentSlug) return;
    const originalHtml = downloadBtn.innerHTML;
    downloadBtn.disabled = true;
    downloadBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Preparing Excel...</span>`;

    try {
      if (activeStudentSlug === ALL_SCHOOLS_VALUE) {
        const targets = indexData.schools.filter((s) => s.studentCount > 0);
        const allSchoolData = await Promise.all(targets.map((s) => loadSchoolStudents(s.slug)));

        const combinedRows = [];
        const perSchoolSheets = [];

        for (const sData of allSchoolData) {
          const rows = [];
          for (const clsRows of Object.values(sData.classes)) {
            for (const pair of clsRows) {
              rows.push([pair[0], pair[1]]);
              combinedRows.push([pair[0], pair[1]]);
            }
          }
          perSchoolSheets.push({ name: sData.school, rows });
        }

        const sheets = [{ name: 'All Schools', rows: combinedRows }, ...perSchoolSheets];
        const blob = buildXlsxBlob(sheets);
        triggerFileDownload(blob, 'KLE_All_Schools_Student_Credentials.xlsx');
        showToast(
          `Downloaded All Schools workbook (${targets.length} school tabs, ${combinedRows.length.toLocaleString('en-IN')} student IDs).`,
          { variant: 'success' }
        );
      } else {
        const schoolMeta = schoolBySlug.get(activeStudentSlug);
        const sData = await loadSchoolStudents(activeStudentSlug);
        const orderedPicked = schoolMeta.classes.filter((c) => selectedClasses.has(c));

        if (orderedPicked.length === 0) {
          showToast('Please select at least one class to download.', { variant: 'error' });
          return;
        }

        let sheets = [];
        let filename = '';
        let totalRows = 0;

        if (orderedPicked.length === 1) {
          const cls = orderedPicked[0];
          const rows = (sData.classes[cls] || []).map((p) => [p[0], p[1]]);
          totalRows = rows.length;
          sheets = [{ name: `Class ${cls}`, rows }];
          filename = `${safeFilePart(schoolMeta.name)}_Class_${safeFilePart(cls)}_Student_Credentials.xlsx`;
        } else {
          const combined = [];
          const classSheets = [];
          for (const cls of orderedPicked) {
            const rows = (sData.classes[cls] || []).map((p) => [p[0], p[1]]);
            for (const row of rows) combined.push(row);
            classSheets.push({ name: `Class ${cls}`, rows });
          }
          totalRows = combined.length;
          sheets = [{ name: 'All Classes', rows: combined }, ...classSheets];
          filename = `${safeFilePart(schoolMeta.name)}_Student_Credentials.xlsx`;
        }

        const blob = buildXlsxBlob(sheets);
        triggerFileDownload(blob, filename);
        showToast(
          `Downloaded ${schoolMeta.name} (${totalRows.toLocaleString('en-IN')} student IDs, 2 columns only: Student ID & Password).`,
          { variant: 'success' }
        );
      }
    } catch (err) {
      showToast(err?.message || 'Could not generate Excel file. Please try again.', { variant: 'error' });
    } finally {
      downloadBtn.innerHTML = originalHtml;
      syncStudentSummary();
    }
  });

  /* ========================================================================
     SECTION 2: TEACHER CREDENTIALS CONTROLLER
     ======================================================================== */
  const teacherSchoolEl = appRoot.querySelector('[data-teacher-school]');
  const teacherResetBtn = appRoot.querySelector('[data-teacher-reset]');
  const teacherPicker = appRoot.querySelector('[data-teacher-picker]');
  const teacherInput = appRoot.querySelector('[data-teacher-input]');
  const teacherMenu = appRoot.querySelector('[data-teacher-menu]');
  const getTeacherBtn = appRoot.querySelector('[data-get-teacher-cred]');
  const teacherResult = appRoot.querySelector('[data-teacher-result]');

  let activeTeacherSlug = '';
  let currentSchoolTeachers = [];
  let selectedTeacher = null;

  function closeTeacherMenu() {
    teacherPicker.classList.remove('is-open');
    teacherInput.setAttribute('aria-expanded', 'false');
  }

  function renderTeacherMenu(query = '') {
    const q = query.trim().toLowerCase();
    const matches = currentSchoolTeachers.filter(
      (t) => !q || t.n.toLowerCase().includes(q) || t.i.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      teacherMenu.innerHTML = '<div class="teacher-picker__empty">No matching teacher found in this school.</div>';
      return;
    }

    teacherMenu.innerHTML = matches
      .map((t, idx) => {
        const isSel = selectedTeacher && selectedTeacher.i === t.i;
        return `
          <button
            type="button"
            class="teacher-picker__item ${isSel ? 'is-selected' : ''}"
            data-teacher-idx="${idx}"
            data-teacher-id="${escapeHtml(t.i)}"
            role="option"
            aria-selected="${isSel ? 'true' : 'false'}"
          >
            <span>${escapeHtml(t.n)}</span>
          </button>
        `;
      })
      .join('');

    teacherMenu.querySelectorAll('[data-teacher-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-teacher-id');
        const found = currentSchoolTeachers.find((t) => t.i === id);
        if (!found) return;
        selectedTeacher = found;
        teacherInput.value = found.n;
        getTeacherBtn.disabled = false;
        closeTeacherMenu();
        showTeacherCredentials(found);
      });
    });
  }

  function showTeacherCredentials(teacher) {
    const school = schoolBySlug.get(activeTeacherSlug);
    const schoolName = school ? school.name : '';

    teacherResult.hidden = false;
    teacherResult.innerHTML = `
      <div class="cred-result__head">
        <div>
          <h3 class="cred-result__name">${escapeHtml(teacher.n)}</h3>
        </div>
        <span class="chip chip--feature-gold">${escapeHtml(schoolName)}</span>
      </div>

      <div class="cred-result__fields">
        <div class="cred-box">
          <span class="cred-box__label">Adobe Express Login ID</span>
          <div class="cred-box__value-row">
            <span class="cred-box__value">${escapeHtml(teacher.i)}</span>
            <button type="button" class="cred-box__copy" data-copy-val="${escapeHtml(teacher.i)}" data-copy-label="Login ID">
              ${ICONS.copy}
              <span>Copy</span>
            </button>
          </div>
        </div>

        <div class="cred-box">
          <span class="cred-box__label">Password</span>
          <div class="cred-box__value-row">
            <span class="cred-box__value">${escapeHtml(teacher.p)}</span>
            <button type="button" class="cred-box__copy" data-copy-val="${escapeHtml(teacher.p)}" data-copy-label="Password">
              ${ICONS.copy}
              <span>Copy</span>
            </button>
          </div>
        </div>
      </div>

      <div class="cred-result__actions">
        <button
          type="button"
          class="btn btn--outline btn--rounded"
          data-copy-val="Login ID: ${escapeHtml(teacher.i)}\nPassword: ${escapeHtml(teacher.p)}"
          data-copy-label="ID and Password"
        >
          ${ICONS.copy}
          <span>Copy ID &amp; Password</span>
        </button>

        <a
          href="${escapeHtml(SITE_CONFIG.links.adobeExpressLogin)}"
          class="btn btn--navy btn--rounded"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Login to Adobe Express</span>
          ${ICONS.arrowUpRight}
        </a>
      </div>
    `;

    teacherResult.querySelectorAll('[data-copy-val]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.getAttribute('data-copy-val') || '';
        const lbl = btn.getAttribute('data-copy-label') || 'Credentials';
        try {
          await copyText(val);
          const orig = btn.innerHTML;
          btn.classList.add('is-copied');
          btn.innerHTML = `${ICONS.check}<span>Copied</span>`;
          showToast(`${lbl} copied to clipboard!`, { variant: 'success' });
          window.setTimeout(() => {
            if (!btn.isConnected) return;
            btn.classList.remove('is-copied');
            btn.innerHTML = orig;
          }, 1800);
        } catch {
          showToast('Unable to copy automatically. Please highlight and copy.', { variant: 'error' });
        }
      });
    });
  }

  teacherSchoolEl.addEventListener('change', () => {
    activeTeacherSlug = teacherSchoolEl.value;
    selectedTeacher = null;
    teacherResult.hidden = true;
    teacherResult.innerHTML = '';
    teacherInput.value = '';
    closeTeacherMenu();

    if (!activeTeacherSlug) {
      currentSchoolTeachers = [];
      teacherPicker.classList.add('is-disabled');
      teacherInput.disabled = true;
      teacherInput.placeholder = 'Select a School first...';
      getTeacherBtn.disabled = true;
      return;
    }

    currentSchoolTeachers = teachersBySlug[activeTeacherSlug] || [];
    teacherPicker.classList.remove('is-disabled');
    teacherInput.disabled = false;
    teacherInput.placeholder = `Select or search teacher (${currentSchoolTeachers.length} teachers)...`;
    getTeacherBtn.disabled = true;
    renderTeacherMenu('');
  });

  teacherInput.addEventListener('focus', () => {
    if (teacherInput.disabled) return;
    teacherPicker.classList.add('is-open');
    teacherInput.setAttribute('aria-expanded', 'true');
    renderTeacherMenu(selectedTeacher && teacherInput.value === selectedTeacher.n ? '' : teacherInput.value);
  });

  teacherInput.addEventListener('input', () => {
    selectedTeacher = null;
    getTeacherBtn.disabled = true;
    teacherResult.hidden = true;
    teacherPicker.classList.add('is-open');
    teacherInput.setAttribute('aria-expanded', 'true');
    renderTeacherMenu(teacherInput.value);
  });

  getTeacherBtn.addEventListener('click', () => {
    if (!selectedTeacher) {
      showToast('Please select your name from the teacher dropdown first.', { variant: 'error' });
      return;
    }
    showTeacherCredentials(selectedTeacher);
    teacherResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  teacherResetBtn.addEventListener('click', () => {
    teacherSchoolEl.value = '';
    activeTeacherSlug = '';
    currentSchoolTeachers = [];
    selectedTeacher = null;
    teacherInput.value = '';
    teacherInput.disabled = true;
    teacherInput.placeholder = 'Select a School first...';
    teacherPicker.classList.add('is-disabled');
    getTeacherBtn.disabled = true;
    teacherResult.hidden = true;
    teacherResult.innerHTML = '';
    closeTeacherMenu();
  });

  // Dismiss open dropdown menus on outside click or Escape
  document.addEventListener('click', (event) => {
    if (!msWrap.contains(event.target)) closeMultiSelect();
    if (!teacherPicker.contains(event.target)) closeTeacherMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMultiSelect();
      closeTeacherMenu();
    }
  });
}

init();
