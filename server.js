"use strict";
const fs = require("node:fs");
const path = require("node:path");

// Load .env if present (Node >= 20.12 built-in).
const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

const express = require("express");
const helmet = require("helmet");
const compression = require("compression");
const mailer = require("./src/mailer");
const { LEADS_FILE } = require("./src/leads");

const isProd = process.env.NODE_ENV === "production";

const app = express();
app.disable("x-powered-by");
if (process.env.TRUST_PROXY) {
  const tp = process.env.TRUST_PROXY;
  app.set("trust proxy", /^\d+$/.test(tp) ? Number(tp) : tp === "true" ? true : tp);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "https://www.googletagmanager.com"],
        styleSrc: ["'self'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "https://bolsterlegal.ai", "https://www.googletagmanager.com", "https://www.google-analytics.com"],
        connectSrc: ["'self'", "https://www.googletagmanager.com", "https://www.google-analytics.com", "https://*.google-analytics.com", "https://*.analytics.google.com"],
        formAction: ["'self'"],
        frameAncestors: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        upgradeInsecureRequests: isProd ? [] : null
      }
    },
    crossOriginEmbedderPolicy: false
  })
);

app.use(compression());
app.use(express.json({ limit: "32kb" }));

/* ---------- SEO ----------
   SITE_URL: the public address (e.g. https://campaign.bolsterlegal.ai), used for the
   canonical link, social cards, structured data and the sitemap. Without it the
   address of the incoming request is used.
   NOINDEX=1 keeps a staging copy out of search engines. */
const SITE_URL = (process.env.SITE_URL || "").trim().replace(/\/+$/, "");
const NOINDEX = /^(1|true|yes)$/i.test(process.env.NOINDEX || "");
app.locals.noindex = NOINDEX;
// Changes on every start, so browsers fetch fresh CSS/JS after a deploy and can cache them long otherwise.
app.locals.assetV = Date.now().toString(36);
app.use((req, res, next) => {
  res.locals.siteUrl = SITE_URL || `${req.protocol}://${req.get("host")}`;
  if (NOINDEX) res.set("X-Robots-Tag", "noindex, nofollow");
  next();
});

app.use(express.static(path.join(__dirname, "public"), { maxAge: isProd ? "30d" : 0 }));

app.locals.rich = require("./src/view-helpers").rich;

app.use("/", require("./src/routes/public"));

app.use((req, res) => res.status(404).render("not-found"));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.too.large") return res.status(413).json({ ok: false, error: "Request too large." });
  if (err.type === "entity.parse.failed") return res.status(400).json({ ok: false, error: "Invalid request." });
  res.status(500).send("Something went wrong. Please try again later.");
});

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";
app.listen(port, host, () => {
  console.log(`Bolster landing page running at http://localhost:${port}`);
  console.log(`Demo requests are saved to ${LEADS_FILE}`);
  if (!mailer.enabled()) {
    console.log("Email alerts are off. Set SMTP_HOST and NOTIFY_EMAIL in .env to email each request to your team.");
  }
  console.log(require("./src/sheets").enabled()
    ? "Demo requests are also sent to the Google Sheet."
    : "Google Sheet is off. Set GOOGLE_SHEETS_WEBHOOK_URL and GOOGLE_SHEETS_SECRET in .env (see README).");
});
