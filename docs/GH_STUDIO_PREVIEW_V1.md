# GhoulHouse Studio preview V1

## Scope and baseline

Original GhoulHouse Studio editorial redesign, inspired by general portfolio-driven design principles rather than duplication. Existing canonical marketing repository: Jambovisuaalit/ghoulhouse-landing; baseline main ca8823b78eb43bf3b5697a72594f904fb1e6498e. Never merge or deploy this branch to production without release approval. Source remains Finnish.

## Routes

New/reworked: /, /palvelut, /palvelut/{brandi,sisallot,verkkosivut,kampanjat}, /tyot, /tyot/{ghoulhouse-verkkosivut,tyomaa-sisalto-konsepti,kylpyhuone-konsepti}, /studio, /hinnasto, /growth-pilot, /journal, /journal/{verkkosivut-itse-vai-ammattilaiselta,rakennusyrityksen-some,tyomaakuvat-sosiaaliseen-mediaan}, /yhteys, /evasteet, 404.
Intentional permanent redirects: /referenssit → /tyot; /growth → /growth-pilot. Journal summaries canonicalize to original longer guides. Original legal, onboarding, confirmation and legacy SEO routes are retained, with existing content. Legacy commercial statements/terms require separate catalogue and legal reconciliation before any production rollout. Home keeps old major anchor entry points.

## Brand/visual decisions

Ink #111111; Signal Red #C9282D; Ghost #F7F4EF; Bone #E6DFD5; white inverse UI only. Montserrat local variable display faces; Inter variable from Fontsource (OFL). Exact primary and reverse SVG wordmark/lockup and full mark exported from the approved supplied Full Logo Pack v1.0 PDF, page 5 vector paths (no raster tracing). Previous legacy logo assets are unchanged. The approved identity remains intact on new Studio routes. Own website screenshot and existing concept imagery are reused only with truthful labels; concepts are not client work. Existing portrait usage/permissions and all client portfolio rights must be confirmed before release. Hero static priority image rather than video to limit LCP. CSS/IntersectionObserver motion instead of a large animation dependency; supports reduced motion.

## Environment and integration boundaries

- `GH_STUDIO_PREVIEW_PASSWORD`: Vercel encrypted branch-scoped Preview only; HTTP Basic username studio. Middleware denies if absent; do not copy credentials into source, logs or public docs.
- `GH_STUDIO_PREVIEW_CATALOG`: encrypted branch-scoped Preview only; numeric JSON map studio/growth/combined from Q1 approved planning catalogue. Server only. No draft price values in source or public static assets. Price routes dynamic.
- `VERCEL_ENV`: built-in; protected Preview returns noindex and safeguards existing production-bound APIs. Existing web tracking disabled on preview.
- Existing legacy /api/leads only accepts websites/social/seo, so Studio/Growth catalogue interest mapping cannot be assumed. Dedicated /api/studio-assessment validates structured requests, size/content type/origin/honeypot; valid payload receives 503 preview_disabled. No database/API/email/Slack call and no fake success. No production data was needed. Legacy lead, Stripe webhook, health routes are blocked in Preview. Candidate form does not create opportunities, invoices, schedules or messages.
- Production release requires verified, authorized staging intake contract, idempotency, rate-limit and timeout guarantees with isolated fixtures for success/duplicate/rate-limit/upstream failure; final production copy, privacy/consent, domain-wide catalogue reconciliation and asset permissions. Current preview intentionally does not simulate completed operational delivery.

## Run locally

```bash
npm ci
npm run typecheck
npm run lint
VERCEL_ENV=development npm run build
VERCEL_ENV=development npm run start
# QA: CHROMIUM_PATH=/usr/bin/chromium QA_BASE_URL=http://127.0.0.1:3000 node scripts/studio-preview-qa.cjs
```

Local test pricing values may be configured via runtime environment per approved planning catalogue, not committed. Vercel preview is protected; do not configure production settings for this task.

## Release gate

Preview design and user journeys are reviewable, not a production launch. Existing product pricing/contract acceptance surfaces are unchanged on production. No production deployment or marketing campaigns.
