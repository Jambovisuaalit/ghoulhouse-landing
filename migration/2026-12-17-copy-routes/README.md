# GhoulHouse.fi — Copy & route alignment
Date: 2026-12-17
Status: proposed migration; NOT applied to production.
Verified production: Vercel ghoulhouse-home, dpl_3jT2wRhShatg7ExAukaw26Lpd5eP. The deployed source is a static HTML/CSS/JS build (src/build.mjs), not the Next.js main tree of this repository. Do not deploy this repository to the production domain without reconciling source parity.

## Canonical routes
| URL | Role |
| --- | --- |
| / | Home |
| /markkinointikumppanuus | Main offer and December campaign |
| /kampanja | 307 to /markkinointikumppanuus |
| /joulukampanja | 308 to /markkinointikumppanuus |
| /somepalvelut | Social |
| /verkkosivut-rakennusyrityksille | Websites |
| /google-nakyvyys | Google visibility |
| /rakennusalan-markkinointi | Industry |
| /lvi-yrityksille | HVAC |
| /saneerausyrityksille | Renovation |
| /referenssit | References |
| /tietosuoja | Privacy |
Keep existing deep links, guides, API and asset URLs. Existing campaign redirect rules in deployed vercel.json already match this map. Use canonical routes in nav, footer, service cards, sitemap, llms.txt, canonical tags and OG URL. Preserve UTM parameters. No domain transfers.

## Copy source of truth
Brand: GhoulHouse; legal entity: Ghoulhouse Oy.
Primary CTA: Pyydä maksuton markkinointikartoitus.
CTA must use the existing functional lead form or verified contact route; do not create a speculative anchor.
Secondary CTA: Keskustele WhatsAppissa, using verified existing contact configuration.
Home H1: Sinä hoidat työt. Me hoidamme markkinoinnin.
Home lead: GhoulHouse on ulkoistettu markkinointikumppani rakennus-, remontointi- ja palvelualan yrityksille. Autamme yritystäsi näkymään, erottumaan ja tavoittamaan oikeat asiakkaat.
Brand line: Hyvä työ ansaitsee tulla nähdyksi.
Partnership H1: Oma markkinointivastaava. Ilman oman markkinointiosaston kustannuksia.
Social H1: Somemarkkinointi yrityksille
Social lead: Työmaakuvat sisään. Valmis some ulos.
Web H1: Verkkosivut, jotka tukevat myyntiä.
Google H1: Google-näkyvyys ja paikallinen asiakashankinta
Industry H1: Markkinointia rakennusalan yrittäjille
Campaign: 750 €/kk + alv; 3 kk; 2 250 € + alv total. Use exact existing approved scope and terms; do not conflate client-specific offers with standard campaign. Verify publication deadline, contact details, service counts and SLA against approved commercial source before release.
After campaign expiration: retain evergreen canonical URL; remove or replace expired price/offer only with approved terms.
No unverified customer claims, guaranteed leads or ranking.

## Implementation and safety
1. Recover full current production source (including CSS, lead endpoint, consent/analytics scripts, SEO QA); source retrieval is currently truncated.
2. Version it without secrets; compare it to current GitHub main and retain current deployment as rollback reference.
3. Edit existing HTML sections rather than replacing functional DOM; preserve form IDs, JS hooks, API contract, honeypot, consent and existing analytics configuration.
4. Update canonical links and metadata; keep sitemap only for canonical indexable pages.
5. Run npm test and npm run build on recovered static source, then run route-contract.mjs against preview. Verify desktop and mobile, UTM retention, and authorized test lead plus conversion event.
6. Only promote an accepted staged production build. Do not change project/domain routing or lead integration during copy-only change.
