/**
 * VIBHUVAN TECHNOLOGIES — Member Portal backend
 *
 * 1. Create a new Google Sheet.
 * 2. In Extensions > Apps Script, paste this file as Code.gs.
 * 3. Set SPREADSHEET_ID below to the ID from your Google Sheet URL.
 * 4. Add Portal.html as an HTML file and paste the supplied Portal.html.
 * 5. Deploy > New deployment > Web app; Execute as: Me; Who has access: Anyone.
 * 6. Copy the deployment URL into the iframe src in index.html.
 *
 * Privacy: this stores only the profile fields listed below. Do not store passwords
 * or OTPs in the spreadsheet. The included email+mobile login is a basic record
 * lookup, NOT strong identity verification. Add an OTP provider before treating
 * this as secure authentication or exposing private account information.
 */
const SPREADSHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Registrations';
const HEADERS = [
  'Registration ID', 'Registration Date', 'Full Name',
  'Email Address', 'Mobile Number', 'Candidate Category', 'Account Status'
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Portal')
    .setTitle('Vibhuvan Technologies | Member Portal')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getSheet_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID.indexOf('PASTE_') === 0) {
    throw new Error('Administrator setup is incomplete. Add the Google Sheet ID in Code.gs.');
  }
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold').setBackground('#102744').setFontColor('#F2D48E');
    sheet.autoResizeColumns(1, HEADERS.length);
  }
  return sheet;
}

function registerMember(form) {
  const data = validateForm_(form);
  const sheet = getSheet_();
  const rows = sheet.getDataRange().getValues();
  const email = data.email.toLowerCase();
  const mobile = data.mobile;
  for (let i = 1; i < rows.length; i++) {
    const existingEmail = String(rows[i][3] || '').toLowerCase();
    const existingMobile = String(rows[i][4] || '');
    if (existingEmail === email || existingMobile === mobile) {
      return { ok: false, message: 'An account with this email address or mobile number is already registered. Please use Login or contact the administrator.' };
    }
  }
  const id = 'VBT-' + Utilities.getUuid().slice(0, 8).toUpperCase();
  sheet.appendRow([id, new Date(), data.name, email, mobile, data.category, 'Registered']);
  return { ok: true, message: 'Registration received. Your member profile has been created.', registrationId: id };
}

/**
 * Basic account lookup only. Matching email + mobile does not prove identity.
 * Do not use this as secure login until email/SMS OTP verification is added.
 */
function lookupMember(form) {
  const email = String(form.email || '').trim().toLowerCase();
  const mobile = String(form.mobile || '').replace(/\D/g, '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{10,15}$/.test(mobile)) {
    return { ok: false, message: 'Enter a valid email address and mobile number.' };
  }
  const sheet = getSheet_();
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][3] || '').toLowerCase() === email &&
        String(rows[i][4] || '').replace(/\D/g, '') === mobile) {
      return { ok: true, message: 'A matching registration was found. For secure access, complete OTP verification when enabled.', name: String(rows[i][2] || ''), category: String(rows[i][5] || '') };
    }
  }
  return { ok: false, message: 'No matching account was found. Please check your details or create an account.' };
}

function validateForm_(form) {
  const name = String(form.name || '').trim();
  const email = String(form.email || '').trim();
  const mobile = String(form.mobile || '').replace(/\D/g, '');
  const category = String(form.category || '').trim();
  const allowed = ['Student', 'Professional', 'Job Seeker', 'Other'];
  if (name.length < 2 || name.length > 100) throw new Error('Enter your full name (2–100 characters).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter a valid email address.');
  if (!/^\d{10,15}$/.test(mobile)) throw new Error('Enter a valid mobile number including country code if needed.');
  if (allowed.indexOf(category) === -1) throw new Error('Choose a candidate category.');
  if (String(form.consent) !== 'yes') throw new Error('Please agree to the privacy notice to continue.');
  return { name, email, mobile, category };
}
