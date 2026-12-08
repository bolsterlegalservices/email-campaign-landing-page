"use strict";
/* Optional email alert for new leads. Enabled only when SMTP_HOST and NOTIFY_EMAIL are set. */
const nodemailer = require("nodemailer");

let transport = null;

function enabled() {
  return Boolean(process.env.SMTP_HOST && process.env.NOTIFY_EMAIL);
}

function getTransport() {
  if (!transport) {
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE || "false") === "true",
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
    });
  }
  return transport;
}

async function notifyNewLead(lead) {
  if (!enabled()) return;
  const lines = [
    `Name: ${lead.first_name} ${lead.last_name}`,
    `Firm: ${lead.firm_name} (${lead.firm_size})`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Workflows: ${lead.interests || "—"}`,
    `Message: ${lead.message || "—"}`,
    "",
    `Campaign: ${[lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ") || "direct"}`
  ];
  await getTransport().sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER || process.env.NOTIFY_EMAIL,
    to: process.env.NOTIFY_EMAIL,
    replyTo: lead.email,
    subject: `New demo request: ${lead.firm_name}`,
    text: lines.join("\n")
  });
}

module.exports = { notifyNewLead, enabled };
