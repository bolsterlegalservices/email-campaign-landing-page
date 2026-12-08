"use strict";
const express = require("express");
const { CONTENT } = require("../content");
const { saveLead } = require("../leads");
const { rateLimit } = require("../security");
const mailer = require("../mailer");
const sheets = require("../sheets");

const router = express.Router();

router.get("/", (req, res) => {
  res.render("landing", { c: CONTENT });
});

router.get("/health", (req, res) => res.json({ ok: true }));

/* ---------- SEO: robots.txt and sitemap.xml ---------- */
const CONTENT_UPDATED = (() => {
  try { return require("node:fs").statSync(require.resolve("../content")).mtime; } catch { return new Date(); }
})();

router.get("/robots.txt", (req, res) => {
  const lines = req.app.locals.noindex
    ? ["User-agent: *", "Disallow: /"]
    : ["User-agent: *", "Allow: /", "Disallow: /api/", "", `Sitemap: ${res.locals.siteUrl}/sitemap.xml`];
  res.type("text/plain").send(lines.join("\n") + "\n");
});

router.get("/sitemap.xml", (req, res) => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${res.locals.siteUrl}/</loc>
    <lastmod>${CONTENT_UPDATED.toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  res.type("application/xml").send(xml);
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function line(v, max) {
  return String(v == null ? "" : v).replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}

function validateLead(body, content) {
  const errors = {};
  const lead = {
    first_name: line(body.first_name, 80),
    last_name: line(body.last_name, 80),
    email: line(body.email, 160).toLowerCase(),
    phone: line(body.phone, 40),
    firm_name: line(body.firm_name, 160),
    firm_size: line(body.firm_size, 80),
    message: String(body.message || "").replace(/\r\n?/g, "\n").trim().slice(0, 3000)
  };

  if (!lead.first_name) errors.first_name = "This field is required.";
  if (!lead.last_name) errors.last_name = "This field is required.";
  if (!EMAIL_RE.test(lead.email)) errors.email = "Please enter a valid email address.";
  if (lead.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone number.";
  if (!lead.firm_name) errors.firm_name = "This field is required.";
  if (!content.demo.firmSizes.includes(lead.firm_size)) errors.firm_size = "Please select an option.";
  const consent = body.consent === true || body.consent === "yes" || body.consent === "on";
  if (!consent) errors.consent = "Please confirm so we can contact you.";

  // Only accept workflows that exist on the page.
  const allowed = new Set(content.services.items.map((s) => s.title));
  const raw = Array.isArray(body.interests) ? body.interests : body.interests ? [body.interests] : [];
  lead.interests = [...new Set(raw.map((v) => line(v, 160)).filter((v) => allowed.has(v)))].join(", ");

  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    lead[k] = line(body[k], 200);
  }
  lead.landing_page = line(body.landing_page, 500);
  lead.referrer = line(body.referrer, 500);
  return { lead, errors };
}

router.post(
  "/api/leads",
  rateLimit({ windowMs: 10 * 60 * 1000, max: 8, message: "Too many requests. Please try again in a few minutes." }),
  async (req, res) => {
    const body = req.body || {};

    // Honeypot: bots fill this hidden field. Pretend success, store nothing.
    if (body.company_website) return res.json({ ok: true });

    const content = CONTENT;
    const { lead, errors } = validateLead(body, content);
    if (Object.keys(errors).length) {
      return res.status(422).json({ ok: false, error: "Please complete the highlighted fields.", fields: errors });
    }

    lead.ip = req.ip || "";
    lead.received_at = new Date().toISOString();

    let savedToFile = true;
    try {
      saveLead(lead);
    } catch (err) {
      savedToFile = false;
      console.error("[leads] Failed to save lead:", err.message);
    }

    // Google Sheet: normally sent in the background. If the file save failed,
    // wait for the Sheet so the request is not lost without anyone knowing.
    const toSheet = sheets.sendLead(lead).then(
      () => true,
      (err) => { console.error("[sheets] Failed to add lead to Google Sheet:", err.message); return false; }
    );
    if (!savedToFile) {
      const savedToSheet = sheets.enabled() && (await toSheet);
      if (!savedToSheet && !mailer.enabled()) {
        return res.status(500).json({ ok: false, error: "We couldn't save your request. Please call us instead." });
      }
    }

    mailer.notifyNewLead(lead).catch((err) => {
      console.error("[mailer] Failed to send lead notification:", err.message);
    });

    res.status(201).json({ ok: true });
  }
);

module.exports = router;
