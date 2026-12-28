const LEADS_SHEET_NAME = 'Leads';
const LEAD_HEADERS = ['Received at', 'Name', 'Phone', 'City', 'Project type'];
const ALLOWED_PROJECT_TYPES = ['A single room', 'My whole home', 'A new build', 'A business or stay'];

function doPost(event) {
  try {
    const payload = JSON.parse(event.parameter.payload);

    if (String(payload.website || '').trim()) {
      return jsonResponse({ ok: true });
    }

    const name = cleanValue(payload.name, 100);
    const phone = cleanValue(payload.phone, 24);
    const city = cleanValue(payload.city, 100);
    const projectType = cleanValue(payload.projectType, 40);

    if (name.length < 2 || phone.replace(/\D/g, '').length < 10 || phone.replace(/\D/g, '').length > 15) {
      return jsonResponse({ ok: false, error: 'Please check the name and phone number.' });
    }
    if (!ALLOWED_PROJECT_TYPES.includes(projectType)) {
      return jsonResponse({ ok: false, error: 'Please select a valid project type.' });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error('Bind this script to the Google Sheet that should receive leads.');
    }

    let sheet = spreadsheet.getSheetByName(LEADS_SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(LEADS_SHEET_NAME);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(LEAD_HEADERS);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      safeCell(name),
      safeCell(phone),
      safeCell(city),
      safeCell(projectType),
    ]);

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: 'The enquiry could not be saved.' });
  }
}

function cleanValue(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function safeCell(value) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
