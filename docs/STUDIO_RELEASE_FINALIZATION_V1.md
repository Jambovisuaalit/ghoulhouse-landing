# Studio release finalization V1

## Scope and decision
Base: PR #140, 4f245a69ee21a5b4bacc9d23a48303ad38107946, built on live main d7a4e704. This is an isolated technical candidate, **NO-GO production** until remaining gates are resolved. Existing ghoulhouse.fi remains untouched. No main merge, DNS/domain change, production deployment, actual customer contact, database migration, paid SaaS or activation of SQL/Edge candidates.

Growth is separately finalized from its independent nine-route candidate, not from the different /growth RC in PR #141. Domain architecture remains Studio ghoulhouse.fi, Growth growth.ghoulhouse.fi, OS ghoulhouse.app. This Studio change does not replace the apex homepage or alter existing service prices elsewhere.

## Web changes
- Studio's endpoint and form are non-sending in every non-production deployment, even with inherited enable/config flags. Native HTML POST validates input, returns explicit Preview status and never calls storeLead.
- Production Studio requires the existing enable flag AND independent intake/privacy approvals plus an owner-set dedicated server-side receipt signing value. No value is provided here; the owner configures it only after the real pipeline and notice are approved.
- Successful production status is shown only with a short-lived signed HttpOnly/Secure/SameSite=Strict cookie, scoped to /studio, issued after storage returns a UUID. It contains only an opaque receipt UUID/time, not form fields. It is a UI receipt, NOT authentication, authorization, an OS end-to-end/delivery guarantee or a calendar booking.
- Direct ?lead=received links no longer claim receipt. Expired/future/tampered receipts are not accepted; Preview token cannot assert production receipt. All flags/secret absence fail closed.
- Native no-JS error and Preview success path remain available. Studio redirects use relative same-origin Location headers, avoiding loss of the receipt cookie through a reconstructed internal host; the legacy generic redirect path is unchanged. No new client form dependency, CRM, DB or persistent browser PII storage.
- Added owner-locked Studio Core **990 EUR/month + VAT, minimum 3 months**. Exact scope is confirmed in writing, not invented. Existing other service pages/prices and generic /api/leads semantics remain unchanged.
- Added scoped Studio OG/Twitter metadata and a local text-only OG PNG; no original logo, portrait, font or approved asset overwritten. No brand/font switch or English rollout.
- Browser axe caught a pre-existing label/content mismatch in the global WhatsApp link; accessible name now starts with its visible text, without changing the actual contact destination.

## Verification
Local typecheck, ESLint, optimized Next 15 build PASS. Node regression suite **83/83 PASS**, including existing generic lead regressions, Studio SQL candidate/mock Edge tests and new non-sending Preview / production gate / signed receipt-state tests. Existing SQL candidate tests are isolated; no SQL candidate was activated.

Resource registry **PASS: 23 unchanged hashed assets**. Production dependency audit **0 known vulnerabilities**. No product dependencies added.

Browser verification PASS: five widths (320/390/768/1024/1440), two axe scans at 390/1440 with zero automated WCAG A/AA violations, forged query, native JavaScript-disabled Preview submit, invalid input 400, OG PNG 200. Full results and exact published-head Preview/CI are recorded in the PR after verification. Local proof is not production proof.

## Gate status
| Gate | Status | Reason |
|---|---|---|
| Locked Studio Core price | PASS owner input / BLOCKED active OS catalogue mapping | 990/month+VAT min3 preserved; not fabricated catalogue release. |
| Technical build/regressions | PASS scoped local candidate | Counts above; CI/remote smoke tracked by exact published head. |
| Preview isolation | PASS scoped endpoint tests | No storeLead even if flags inherited. General legacy endpoint is NOT claimed isolated by this change. Never submit a real or positive generic /api/leads request during Preview QA. |
| Signed production UI receipt | PASS local functional tests | Does not prove real workload/OS receipt or actual notification delivery. |
| Real Studio pipeline | BLOCKED | PR #140 SQL/Edge/receiver candidates need reviewed native UAT, actual source/tenant/cost-center/grants and exact approved target. No production migration/write test authorized. |
| Privacy | BLOCKED | Full verified notice must cover actual data flow, processors, retention/transfers/rights and the new necessary receipt-state cookie (10 min); approval flags alone do not create facts or a notice. |
| Brand/proof | BLOCKED | Existing asset uses preserved; master/licensing/new channel permissions and external cases need evidence. No invented client/metric/testimonial. |
| Apex information architecture | BLOCKED for replacement | Current homepage/SEO/service routes are intentionally preserved. A complete Studio-apex redesign needs approved route/content migration rather than silently replacing current pages. |
| Production release | NO-GO | Remaining external gates and exact deploy/domain operation need final evidence. General CEO intent is not treated as permission to bypass those gates. |

## Rollback / operation
Before release, close/reject this candidate; no production rollback needed. In a later separately approved release, disable Studio flags before reverting web code; preserve pending queues/receipts/history and backward-compatible receiver paths as documented in sync/STUDIO_ACTIVATION_GATE.md. Never drop data or roll back the generic production lead pipeline as collateral. Keep Studio noindex until actual release criteria pass. Cookie expiry/secret rotation clears ability to display old status but must not delete intake records or trigger automatic resubmission.

## Required owner actions
Approve final real-org catalogue/scope and brand/privacy facts. Have OS owner verify the real source-specific receiver contract/grants and test without notifications. Enter production secret/flags themselves only after review. No credentials in chat/repo and no new paid infrastructure required by this candidate.

## Changed files relative to PR #140 base

- .env.example (names/default-disabled flags only)
- src/app/api/leads/route.ts (Studio-specific branches; generic behavior preserved/tested)
- src/app/layout.tsx (WhatsApp accessible name only)
- src/app/studio/page.tsx (receipt-aware UI, Preview disclosure, owner-locked Core price, metadata)
- src/app/studio/studio.module.css (scoped sizing/focus/price styles)
- src/app/studio/opengraph-image/route.tsx (local text-only image)
- src/lib/studio-receipt.ts (server-only necessary UI receipt helper)
- tests/studio-lead-activation.test.mjs (explicit isolated production fixture)
- tests/studio-finalization.test.mjs (Preview zero-storage, native redirect, approval/receipt tests)
- docs/STUDIO_RELEASE_FINALIZATION_V1.md

Package manifests, original brand assets, SQL candidates, Edge functions, Vercel settings, cron definitions and DNS are unchanged relative to this candidate base. Existing candidate SQL is still review-only, not activated.
