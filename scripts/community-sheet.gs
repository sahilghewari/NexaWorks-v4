/**
 * Muster website forms -> Google Sheet ("Muster Community Applications").
 * Community applications go to the "Applications" tab; free trial signups (type: "trial")
 * go to the "Trial signups" tab.
 * Paste into the sheet's Extensions > Apps Script, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). The website posts each application here.
 * To update an existing deployment without changing its URL: Deploy > Manage deployments >
 * pencil icon > Version: New version > Deploy.
 */
const KEY = "PASTE_YOUR_KEY_HERE"; // must match the ?key= in the COMMUNITY_SHEET_WEBHOOK Vercel setting

function doPost(e) {
  if (!e || !e.parameter || e.parameter.key !== KEY) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }
  const d = JSON.parse(e.postData.contents || "{}");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    // Leading apostrophe stops Sheets from treating user text as a formula.
    const safe = (v) => {
      const s = String(v || "").slice(0, 300);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };
    if (d.type === "trial") {
      let sheet = book.getSheetByName("Trial signups");
      if (!sheet) {
        sheet = book.insertSheet("Trial signups");
        sheet.appendRow(["Submitted at", "Name", "Work email", "Company", "Role", "CS team size", "Tools used", "Product emails", "Signed up from", "Submission ID", "Status"]);
        sheet.setFrozenRows(1);
      }
      sheet.appendRow([
        new Date(), safe(d.name), safe(d.email), safe(d.company), safe(d.role), safe(d.teamSize),
        safe(d.tools), d.productEmails ? "Yes" : "No", safe(d.page), safe(d.submissionId), "New",
      ]);
    } else {
      const sheet = book.getSheetByName("Applications");
      sheet.appendRow([new Date(), safe(d.name), safe(d.email), safe(d.title), safe(d.linkedin), safe(d.location), safe(d.whatsapp), "Pending"]);
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
