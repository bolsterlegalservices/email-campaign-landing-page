"use strict";
/* Saves each demo request as a row in data/leads.csv (opens in Excel / Google Sheets). */
const fs = require("node:fs");
const path = require("node:path");

const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, "..", "data"));
const FILE = path.join(DATA_DIR, "leads.csv");

const COLUMNS = [
  "received_at", "first_name", "last_name", "email", "phone", "firm_name", "firm_size", "interests", "message",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "landing_page", "referrer", "ip"
];

function cell(v) {
  let s = String(v == null ? "" : v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function saveLead(lead) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "﻿" + COLUMNS.join(",") + "\r\n", "utf8");
  }
  const row = { ...lead, received_at: lead.received_at || new Date().toISOString() };
  fs.appendFileSync(FILE, COLUMNS.map((c) => cell(row[c])).join(",") + "\r\n", "utf8");
}

module.exports = { saveLead, LEADS_FILE: FILE, COLUMNS };
