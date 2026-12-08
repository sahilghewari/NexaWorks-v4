/**
 * Appends a row to the "Muster Community Applications" Google Sheet through the Apps Script
 * web app in COMMUNITY_SHEET_WEBHOOK (source: scripts/community-sheet.gs). The script picks the
 * tab from `record.type`: "trial" rows go to "Trial signups", everything else to "Applications".
 */
export type SheetStatus = "saved" | "not_configured" | "rejected" | "failed";

export async function appendToSheet(record: Record<string, unknown>, tag: string): Promise<SheetStatus> {
  const url = process.env.COMMUNITY_SHEET_WEBHOOK?.trim().replace(/^["']|["']$/g, "");
  if (!url) {
    console.error(`[${tag}] COMMUNITY_SHEET_WEBHOOK is not set on this deployment`);
    return "not_configured";
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(record),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const text = await res.text();
    let ok = false;
    try {
      ok = JSON.parse(text)?.ok === true;
    } catch {
      /* not JSON: Google returned an error page */
    }
    if (ok) {
      console.log(`[${tag}] saved to sheet email=${String(record.email ?? "")}`);
      return "saved";
    }
    console.error(`[${tag}] sheet rejected status=${res.status} body=${text.slice(0, 200)}`);
    return "rejected";
  } catch (err) {
    console.error(`[${tag}] sheet save FAILED email=${String(record.email ?? "")}`, err);
    return "failed";
  }
}
