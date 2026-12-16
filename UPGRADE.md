# Corporate hybrid upgrade

Vercel is the intended deployment platform. This branch retains the existing static site and WhatsApp serverless endpoint, adds /tools/ and a corporate stylesheet. No production merge has been performed.

## Source audit and release blockers
- WhatsApp endpoint contained literal escaped newlines and an unreachable status GET branch. These were corrected. Webhook HMAC currently uses reserialized JSON rather than the original raw request bytes; verify and correct raw-body handling before production webhook use.
- Existing Python Flask app accepts arbitrary URLs for server-side requests (SSRF risk). Do not deploy or expose its URL-audit endpoint without robust network restrictions. Python files are retained for review; verify Vercel framework detection and output settings before release.
- Existing contact form opens a mail client; it does not persist leads.
- PageSpeed reporting depends on Google's service availability and quota.
- Existing example results are illustrative; verify all marketing claims before publishing.
- No live AI model integration, database or subscription billing was added.
- No browser or deployment tests have been run.

## Preview acceptance checklist
1. Confirm Vercel preview builds and serves static HTML, /tools/, /seo-report/, /whatsapp-marketing/ and /api/whatsapp.
2. Check desktop/mobile navigation, keyboard focus, ROI sliders, pricing tabs, contact mailto and report export.
3. Test acquisition calculator: spend 10000, customers 20, revenue 40000 gives CAC 500 and ROAS 4.00.
4. Test UTM encoding, existing query parameters, invalid URL rejection and copy.
5. Verify WhatsApp configuration and webhook raw signature handling using test credentials; do not send unsolicited messages.
6. Run Lighthouse and accessibility checks. Merge only after acceptance.
