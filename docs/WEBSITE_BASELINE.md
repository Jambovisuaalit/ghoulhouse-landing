# GhoulHouse website — working baseline

Reviewed 20 October 2026 against main b59341e. This describes the implementation,
not a promise of future release status. See [the documentation index](README.md).

## Product and content

- Main audience: renovation and LVI service companies in Uusimaa.
- Main service: 12 original IG/FB contents in 30 days, 490 € + ALV;
  planning, copy, publication, one revision round and a light report.
- Websites and SEO are separately scoped services. Do not change prices or claims
  during technical cleanup. Price copy exists in several TS/TSX sources; search all
  occurrences before a separately authorized price update.
- Company facts: src/config/site.ts. Public contact: hanna@ghoulhouse.fi.
- Social CTA: two free content examples; SOME 12: start inquiry; website CTA:
  website assessment; SEO: /?service=seo#yhteys. Preserve service and intent.
- LeadForm does not upload photos; photo delivery is agreed in the reply.
- Current proof is our own website, explicitly not a customer reference.

## Routes

20 indexable content URLs: /, /rakennusyrityksille, /lvi-yrityksille,
/saneerausyrityksille, /some-sisallontuotanto, /instagram-sisallontuotanto,
/some-12, /some-sisallontuotanto/hinta, /verkkosivut-yritykselle,
/verkkosivut/hinta, /verkkosivut/rakennus, /verkkosivut/lvi, /verkkosivut/sahko,
/referenssit, /tyot/ghoulhouse-verkkosivut, /resurssit,
/oppaat/verkkosivut-itse-vai-ammattilaiselta, /oppaat/rakennusyrityksen-some,
/oppaat/tyomaakuvat-sosiaaliseen-mediaan, /joulukampanja. The executable list is src/app/sitemap.ts.

/tietosuoja and /kiitos are noindex support pages. Technical endpoints include
POST /api/leads, GET /api/qa-version, GET /api/health/lead-storage,
/brand-icons/[size], /opengraph-image, /manifest.webmanifest, /robots.txt and /sitemap.xml.

The December 2026 campaign is a separate 750 € + ALV / month offer: Social,
one service landing page and agreed message handling. Publication volume, service
hours and contract term are confirmed in writing. It does not replace SOME 12.
Keep its page under src/app; a root app directory shadows the entire website.

## UI and brand sources

Homepage composition: src/app/page.tsx. Shared inner-page navigation/footer:
SiteChrome, MotionOverlayMenu and LiquidGlassFooter. Keep the existing
CSS cascade until a separate, measured visual cleanup is approved.

| Scope | CSS import order |
| --- | --- |
| Root layout | site.css → global-chrome.css → liquid-glass-footer.css → analytics-consent.css → official-brand.css → social-editorial.css → editorial-system.css → motion-overlay-menu.css |
| Homepage | homepage.css → homepage-swiss.css → editorial-home.css |
| Proof pages | proof.css |

Brand tokens are in site.css; editorial-system.css aliases them. Ink #111111,
Signal Red #C9282D, Ghost #F7F4EF, Bone #E6DFD5. Editorial dark surface #0B0B0B
and auxiliary colors are also present. Display: Georgia/Times New Roman;
body and labels: local Montserrat, declared in layout.tsx, licensed in fonts/OFL.txt.
No Anton font is loaded. No src/app/globals.css exists.

Current original files and rights status: [resource register](RESOURCE_REGISTER.md).
Do not restore older neon-green brands, proof examples or removed components from
archived material without a specific reviewed reason.

## Release and operational gates

Work from this repository/main, on a feature branch. Run resource QA, regression tests,
typecheck, lint and build; check the exact Vercel Preview commit. Browser QA must cover
320/390/768/1024/1440/1920 widths, navigation, consent, contact CTAs and keyboard use.
Never submit a real production lead as an incidental QA check. Mocked/local tests
and read-only health checks are safe; actual delivery testing needs an agreed method.
Merge only with successful required CI and no unresolved critical issues, then verify
Production READY, aliases, /api/qa-version SHA and read-only health.

20 October inventory observations: all 21 HTML routes HTTP 200; production SHA
b59341e7642e78f1746c70a1c5020b85cc42a99c; health returned ok:true. These are dated
HTTP checks, not a fresh responsive or email-delivery test.

Open performance task: the 17 October LCP report measured Preview mobile medians
3182 ms (home) and 2808 ms (website service), three runs/URL, Lighthouse 12.8.2.
Do not treat these as current production field data. Reproduce on a fixed SHA before
choosing a performance change. A cleanup does not justify a redesign.

## Temporary Next migration comparison (21 December 2026)

PR #131 is migrating away from a separate static production site. Its base commit
3cc44f17b6645f121f030e014609c764c9ba2c10 also builds only the campaign route, so
neither current production nor that base provides a comparable Next website.
For **that exact PR base only**, `scripts/lib/qa-baseline.mjs` pins the original
PR preview at 9946fcf1ad4dbe79fc21fdc5ca91ae3c051e2d5f as a historical comparison.
It is not a release candidate: it predates the dependency security patches.
No test leads are submitted to the comparison deployment.

Browser QA always validates the candidate website routes first. Both browser and
Lighthouse comparisons require the baseline's exact SHA, environment and immutable
hostname. A failed identity check does not trigger a fallback. Lighthouse retains
five measured runs per page/version and all existing performance, accessibility,
CLS and relative LCP gates. Results name the comparison kind and explicitly state
that this checks subsequent dependency/QA changes, **not** regression against static
production or the full migration. Other PR bases retain the normal production/base
SHA comparison. Remove the temporary pin after the approved Next migration.

A passing migration comparison does not approve production: the static-to-Next
route/content transition and the real test lead's CRM record and notification
receipt still require release review. Do not promote the historical baseline.

## Retained marketing partnership page

`/markkinointikumppanuus` is a separate page, not a redirect to `/joulukampanja`.
Its offer/contact copy comes from the current static deployment's original HTML
(source UID `863f0a01c13492ac0f8cc2e031324d73e43befba`, matching the archived file
on `seo/production-static-20261208`). Do not use the later copy-edited recovery
branch as current-production copy. The test fixture preserves all pre-form text.
The offer remains 750 €/month + VAT, 3 months / 2250 € + VAT, eight original
content packages per month, and all existing scope/exclusion/non-renewal clauses.

Shared Next navigation, consent and styling replace the static chrome/scripts.
The inquiry form uses `/api/leads` rather than the unavailable legacy `/api/lead`.
It asks for an explicit supported service priority (Social, Websites or SEO),
never silently classifies a broad partnership request as Social, and prefixes
the stored message with an allowlisted marketing-partnership context. Submit
copy and confirmation stay generic, not a SOME 12 purchase or photo request.
Legacy phone, email and WhatsApp links in the page content remain unchanged.
This addition does not authorize redirecting other legacy URLs or publishing.

### Approved content expansion

The owner authorized deeper partnership copy on 21 December. The original offer,
contact text, prices and exclusions remain; two explicitly marked content sections
explain material/approval responsibilities, the eight-content scope and the
90-day planning/reporting process without adding delivery promises. The construction
example is hypothetical, not a reference. Helsinki identifies GhoulHouse; other
cities are conditional examples of a customer's actual service area. Tests exclude
only the two additive sections when comparing the retained original text.

## Construction marketing landing layout

The owner requested a template-based layout for the approved construction-marketing
copy. Vercel's Finwise SaaS template was considered for its section model (hero,
features/services, FAQ and CTA); BaseHub Marketing adds an unnecessary CMS and
Odyssey uses a different framework. No third-party template source, assets or
runtime dependencies were copied. The implementation is original, built within
the existing Next app, shared chrome, local typography and consent system.
Reference: https://vercel.com/templates/next.js/finwise-saas-landing-page

`/rakennusalan-markkinointi` serves the broad construction/remontti/LVI/electrical
marketing landing page. `/rakennusyrityksille` remains the distinct Social page.
The layout has four service cards, four industry panels, process, honestly labelled
own-work/example sections, FAQ and an assessment form. No unsupported ratings,
client logos, delivery claims, campaign continuation or service-area promises.
The three-development-points promise appears in hero and contact. Explicit service
selection is required; allowlisted construction context reaches the stored message,
and assessment confirmation is generic rather than a SOME 12 purchase. No real
leads are submitted by QA. Other legacy paths are not changed by this addition.
