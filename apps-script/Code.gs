/**
 * KLE X Adobe Express for Education — Google Apps Script Web App Backend
 *
 * Quick Setup to Start Storing Live Responses:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and click Save (Ctrl+S).
 * 3. In the top toolbar function dropdown, select "setupSheet" and click Run.
 *    (Approve permissions when prompted — this creates & formats all 10 columns.)
 * 4. Click Deploy -> New deployment -> Select type: Web app:
 *    - Description: KLE Student Activities Backend
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (ending in /exec) into config/site.config.js:
 *    submission.appsScriptEndpoint = '<YOUR_EXEC_URL>'
 *    submission.SUBMISSION_SOURCE = 'appsscript'
 *
 * Exact Sheet Columns (Row 1 — 10 columns):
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

const SHEET_NAME = 'Student Submissions';

const HEADERS = [
  'Timestamp',
  'Name of the Student',
  'Name of the School',
  'Grade / Class',
  'Section',
  'Activity 1: Comic Strip Link',
  'Activity 2: Generated Image Link',
  'Activity 3: Animated Character Link',
  'Agreed for Certificate',
  'Certificate Downloaded'
];

const COLUMN_WIDTHS = [175, 220, 260, 140, 110, 320, 320, 320, 175, 185];

const ALLOWED_LINK_REGEX =
  /^https:\/\/(express\.adobe\.com|new\.express\.adobe\.com|go\.adobe\.com)\/\S+$/i;

/**
 * Adds a "KLE Portal" menu directly inside the Google Sheet toolbar.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('KLE Portal')
    .addItem('Setup Sheet (Create 10 Columns)', 'setupSheet')
    .addToUi();
}

/**
 * Select "setupSheet" in the Apps Script Run dropdown and click Run
 * to initialize the "Student Submissions" sheet with all 10 formatted columns.
 */
function setupSheet() {
  const sheet = ensureSubmissionSheet_();
  Logger.log('KLE Student Submissions sheet is ready: ' + sheet.getName());
  try {
    SpreadsheetApp.getActiveSpreadsheet().toast(
      '10 columns initialized on "' + sheet.getName() + '". Ready to deploy Web App!',
      'KLE Portal Sheet Ready',
      6
    );
  } catch (err) {
    // Running headless from Apps Script editor without active UI toast context
  }
  return 'Ready: ' + sheet.getName();
}

/**
 * Optional: Select "testSubmission" and click Run to verify a sample row writes cleanly.
 */
function testSubmission() {
  const sampleEvent = {
    postData: {
      contents: JSON.stringify({
        action: 'submit_activity',
        submissionId: 'KLE-TEST-001',
        studentName: 'Sample KLE Student',
        schoolName: 'KLE School, Belagavi',
        gradeClass: 'Class 8',
        section: 'A',
        activityId: 'activity-1',
        link: 'https://new.express.adobe.com/published/sample-test-link',
        agreedForCertificate: 'Yes',
        certificateDownloaded: 'No'
      })
    }
  };
  const result = doPost(sampleEvent);
  Logger.log(result.getContent());
}

function ensureSubmissionSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    const first = ss.getSheets()[0];
    if (first && first.getLastRow() === 0) {
      first.setName(SHEET_NAME);
      sheet = first;
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }

  const existingHeader =
    sheet.getLastRow() >= 1
      ? sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]
      : [];

  const headerMatches = HEADERS.every(function (h, idx) {
    return String(existingHeader[idx] || '').trim() === h;
  });

  if (!headerMatches) {
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    } else {
      sheet.insertRowBefore(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }
  }

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange
    .setFontWeight('bold')
    .setBackground('#7C192E')
    .setFontColor('#FFFFFF')
    .setHorizontalAlignment('left')
    .setVerticalAlignment('middle');

  sheet.setRowHeight(1, 34);
  sheet.setFrozenRows(1);

  for (let c = 0; c < COLUMN_WIDTHS.length; c++) {
    sheet.setColumnWidth(c + 1, COLUMN_WIDTHS[c]);
  }

  return sheet;
}

function normalizeKey_(val) {
  return String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function findStudentRow_(sheet, studentName, schoolName, gradeClass, section) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;

  const targetKey = [
    normalizeKey_(studentName),
    normalizeKey_(schoolName),
    normalizeKey_(gradeClass),
    normalizeKey_(section)
  ].join('|');

  const values = sheet.getRange(2, 2, lastRow - 1, 4).getValues();
  for (let i = values.length - 1; i >= 0; i--) {
    const rowKey = [
      normalizeKey_(values[i][0]),
      normalizeKey_(values[i][1]),
      normalizeKey_(values[i][2]),
      normalizeKey_(values[i][3])
    ].join('|');
    if (rowKey === targetKey) {
      return i + 2;
    }
  }
  return -1;
}

function validateLink_(link) {
  const trimmed = String(link || '').trim();
  return ALLOWED_LINK_REGEX.test(trimmed);
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse_({
    ok: true,
    service: 'KLE X Adobe Express Student Submissions',
    sheetName: SHEET_NAME,
    columns: HEADERS
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const action = String(data.action || 'submit_activity').trim();
    const studentName = String(data.studentName || data.student || '').trim();
    const schoolName = String(data.schoolName || data.school || '').trim();
    const gradeClass = String(data.gradeClass || data.class || '').trim();
    const section = String(data.section || '').trim();
    const agreed = data.agreedForCertificate === 'Yes' || data.consent === true ? 'Yes' : 'No';
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

    if (!studentName || !schoolName || !gradeClass) {
      return jsonResponse_({
        ok: false,
        error: 'Missing required student details (Name, School, and Grade / Class).'
      });
    }

    const sheet = ensureSubmissionSheet_();
    let rowIndex = findStudentRow_(sheet, studentName, schoolName, gradeClass, section);

    if (action === 'certificate_downloaded') {
      if (rowIndex === -1) {
        sheet.appendRow([
          timestamp,
          studentName,
          schoolName,
          gradeClass,
          section,
          String(data.activity1Link || '').trim(),
          String(data.activity2Link || '').trim(),
          String(data.activity3Link || '').trim(),
          agreed,
          'Yes'
        ]);
        rowIndex = sheet.getLastRow();
      } else {
        sheet.getRange(rowIndex, 1).setValue(timestamp);
        sheet.getRange(rowIndex, 9).setValue(agreed);
        sheet.getRange(rowIndex, 10).setValue('Yes');
      }

      return jsonResponse_({
        ok: true,
        action: 'certificate_downloaded',
        row: rowIndex
      });
    }

    // Standard activity submission (activity-1, activity-2, or activity-3)
    const activityId = String(data.activityId || '').trim();
    const link = String(data.link || '').trim();

    if (!validateLink_(link)) {
      return jsonResponse_({
        ok: false,
        error:
          'Invalid link prefix. Link must start with https://express.adobe.com/, https://new.express.adobe.com/, or https://go.adobe.com/.'
      });
    }

    let colIndex = -1;
    if (activityId === 'activity-1') colIndex = 6;      // Col F
    else if (activityId === 'activity-2') colIndex = 7; // Col G
    else if (activityId === 'activity-3') colIndex = 8; // Col H
    else {
      return jsonResponse_({ ok: false, error: 'Invalid activityId.' });
    }

    if (rowIndex === -1) {
      const rowData = [
        timestamp,
        studentName,
        schoolName,
        gradeClass,
        section,
        colIndex === 6 ? link : String(data.activity1Link || '').trim(),
        colIndex === 7 ? link : String(data.activity2Link || '').trim(),
        colIndex === 8 ? link : String(data.activity3Link || '').trim(),
        agreed,
        'No'
      ];
      sheet.appendRow(rowData);
      rowIndex = sheet.getLastRow();
    } else {
      sheet.getRange(rowIndex, 1).setValue(timestamp);
      sheet.getRange(rowIndex, colIndex).setValue(link);
      sheet.getRange(rowIndex, 9).setValue(agreed);
      const certCell = sheet.getRange(rowIndex, 10);
      if (!certCell.getValue()) {
        certCell.setValue('No');
      }
    }

    return jsonResponse_({
      ok: true,
      action: 'submit_activity',
      activityId: activityId,
      row: rowIndex,
      submissionId: String(data.submissionId || '')
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : 'Server error while saving submission.'
    });
  } finally {
    lock.releaseLock();
  }
}
