// Google Apps Script cloud backup endpoint
// 1. Create a Google Spreadsheet.
// 2. Extensions > Apps Script; paste this code.
// 3. Deploy > New deployment > Web app.
//    Execute as: Me | Who has access: Anyone
// 4. Copy the /exec URL into the app's Backup & Sync screen.
const SHEET_NAME = 'AttendanceBackup';
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  sh.appendRow([new Date(), JSON.stringify(data)]);
  return ContentService.createTextOutput('OK');
}
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME);
  let payload = null;
  if (sh && sh.getLastRow() >= 1) {
    const raw = sh.getRange(sh.getLastRow(), 2).getValue();
    try { payload = JSON.parse(raw); } catch (err) {}
  }
  const callback = (e && e.parameter && e.parameter.callback) || '';
  const json = JSON.stringify(payload || {});
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}