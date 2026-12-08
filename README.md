# Bolster AI — Email Campaign Landing Page

A simple landing page for the Bolster AI email campaign, served by a small Node.js (Express) server.
There is no login, sign-up or admin area. Visitors read the page and request a demo.

- **Content and structure:** copied word for word from https://bolsterlegal.ai/ (the FAQ is left out on purpose).
- **Colours and design style:** taken from https://bolsterai.vercel.app/ (primary #CA142E, the red gradient #E1402F → #CA142E → #900C24, warm ink neutrals, Google Sans, pill buttons, soft-shadowed rounded cards). None of that site's content is used.

**What happens when someone requests a demo**

1. The server checks the form (required fields, valid email and phone) and blocks spam bots.
2. The request is added as a row to `data/leads.csv`, which opens in Excel or Google Sheets.
3. If email is set up in `.env`, the request is also emailed to `NOTIFY_EMAIL`.

## Requirements

Node.js 20.12 or newer.

## Run locally

```bash
npm install
npm start          # http://localhost:3000
```

## Edit the page

- **Text:** all headings, services, numbers, images and contact details are in `src/content.js`. Edit that file and restart the server. Wrap words in `*asterisks*` to show them in the brand gradient.
- **Colours:** the palette tokens are at the top of `public/css/landing.css`.
- **Design style:** `public/css/theme.css` (loaded last) holds the font, buttons, cards and hero look.
- **Section layouts:** `public/css/sections.css`. Their behaviour (headline rotation, feature tabs, "View as" switch) is in `public/js/sections.js`.

The animated product illustrations use sample data from `services.visuals` in the same file:
- `intake`, `rfr`, `chronology` and `demand`: shown beside Client Intake, Medical Records Retrieval (RFR), Medical Record Summarization and AI Demand Letter Drafting (a service shows one when it has a matching `visual` key). The demand letter shows its sections, cited exhibits and signature block, with no amounts.

Their styles are in `public/css/visuals.css`. They play once when scrolled into view and show their finished state to visitors who prefer reduced motion.

## Deploy

1. Upload the project to any Node.js host (VPS with PM2/nginx, Render, Railway, etc.).
2. Run `npm install --omit=dev`, then `npm start`.
3. Copy `.env.example` to `.env` and fill in the SMTP settings so requests are emailed to your team.
4. Keep `DATA_DIR` on persistent storage so `leads.csv` survives restarts.
5. Serve it over HTTPS, for example on `campaign.bolsterlegal.ai`.

## Google Sheets

Each "Get Started" request can also be added as a row in a Google Sheet. It is still saved to `leads.csv` as well.

1. Open the Sheet, then **Extensions → Apps Script**.
2. Delete what is in `Code.gs`, paste in all of `google-sheets/apps-script.gs`, and save.
3. Pick a long random secret (for example from a password manager). In Apps Script open **Project Settings → Script properties → Add script property**: name `SECRET`, value your secret.
4. **Deploy → New deployment**, type **Web app**. Set *Execute as* **Me** and *Who has access* **Anyone**, then **Deploy** and allow access when Google asks. Copy the **Web app URL** (it ends in `/exec`).
5. In `.env` set `GOOGLE_SHEETS_WEBHOOK_URL` to that URL and `GOOGLE_SHEETS_SECRET` to the same secret, then restart the server. It prints "Demo requests are also sent to the Google Sheet."
6. Send a test request from the form. A header row is added the first time, then one row per request on the first tab.

The secret stops anyone else who finds the URL from adding rows. If you change the script later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same. If a row cannot be added, the visitor still sees "Thank you" and the error is printed in the server log.

## SEO

What the page already does:

- **Title and description:** set in `seo` at the top of `src/content.js`. Every phrase comes from bolsterlegal.ai.
- **Canonical link:** always points to the clean address, so email links with `?utm_…` tracking count as one page in Google, not many.
- **Social previews:** Open Graph and Twitter cards use `public/img/og-image.png` (1200 × 630).
- **Structured data:** JSON-LD tells Google about the organization (name, logo, phone, email, Bengaluru address), the website, the page and the five services.
- **Crawling:** `/robots.txt` allows the page, blocks `/api/` and points to `/sitemap.xml`. The 404 page is marked `noindex`.
- **Speed:** responses are gzip-compressed. CSS and JS carry a version tag that changes on every restart, so browsers cache them for 30 days in production and still pick up new versions after a deploy. The header logo loads first, and lower images load lazily.

Before going live:

1. Set `SITE_URL` in `.env` to the real address, for example `https://campaign.bolsterlegal.ai`. Without it, the address from each request is used.
2. Serve the site over HTTPS, and redirect `http://` and `www.` to the single address in `SITE_URL`.
3. Add the site in [Google Search Console](https://search.google.com/search-console), verify it, and submit `https://<your-address>/sitemap.xml`.
4. Check the structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results), and the social card with the LinkedIn Post Inspector.
5. On a staging copy, set `NOINDEX=1` so it never competes with the live page.

## Links from the email and the main website

- Main website form link: `https://<landing-domain>/#request-demo`
- Email links with tracking: `https://<landing-domain>/?utm_source=email&utm_medium=newsletter&utm_campaign=<name>`
- Pre-select workflows in the form: add `&interest=ai-demand-letter-drafting,medical-record-summarization`

Tracking values are saved with each request.
