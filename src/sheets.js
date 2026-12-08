"use strict";
/* Sends each demo request to a Google Sheet through a Google Apps Script web app.
   Setup: README > "Google Sheets". The script itself is in google-sheets/apps-script.gs. */
const { COLUMNS } = require("./leads");

const URL_ = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim();
const SECRET = (process.env.GOOGLE_SHEETS_SECRET || "").trim();

function enabled() {
  return Boolean(URL_ && SECRET);
}

async function sendLead(lead) {
  if (!enabled()) return;
  const row = { ...lead, received_at: lead.received_at || new Date().toISOString() };
  const values = {};
  for (const c of COLUMNS) values[c] = row[c] == null ? "" : String(row[c]);

  const res = await fetch(URL_, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: SECRET, columns: COLUMNS, lead: values }),
    redirect: "follow",
    signal: AbortSignal.timeout(15000)
  });
  const text = await res.text();
  let out = null;
  try { out = JSON.parse(text); } catch { /* not JSON: Google returned an HTML error page */ }
  if (!res.ok || !out || out.ok !== true) {
    const why = out && out.error ? out.error : `HTTP ${res.status}`;
    throw new Error(`Google Sheet did not accept the row (${why})`);
  }
}

module.exports = { enabled, sendLead };
