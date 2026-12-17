# GhoulHouse production source recovery — 17.12.2026

**RELEASE BLOCKED.** The current production deployment remains unchanged. This branch is based on the verified static archive, not Next.js main. 24/25 original source files were located and their raw SHA-1 hashes matched Vercel source UIDs. The missing file is `api/lead.js` (expected SHA-1: `f776a52f6bb74f6194e27e3e61c19f30e2f2debc`). The connector response for this file is truncated; do not reconstruct it from a prefix. Recover the exact source from an authorized Vercel download or the original workspace. Inspect for embedded secrets before committing; keep secret-bearing code out of the public repository.

Eight HTML files were copy-edited only after baseline hash verification. The tag/attribute sequence, inline scripts and complete form blocks were identical before and after the edit. Readback verified 8/8 pages with 6 checks per page: one H1, canonical, common CTA, valid internal routes against the known file inventory, preserved form action or form link, no campaign aliases in links. These are source checks, not browser or production tests. Existing commercial conditions, metadata, campaign redirect configuration, contact.js, analytics.js and CSS are unchanged. Header short contact CTA and form labels were intentionally retained to avoid changing mobile layout or form semantics. 

Run from this directory after exact backend recovery:

```sh
node release-source-gate.mjs && npm test && npm run build
````

Then use preview for mobile/desktop UI, live redirect/UTM tests, consent and authorized lead-to-CRM integration tests. Do not deploy or merge into the Next.js production path until all checks pass and project linkage is explicitly reconciled.
