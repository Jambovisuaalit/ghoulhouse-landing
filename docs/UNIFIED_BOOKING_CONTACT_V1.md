# Unified booking/contact candidate

Isolated candidate, not production activation. Studio ghoulhouse.fi; Growth growth.ghoulhouse.fi; OS ghoulhouse.app.

## Catalogue source
Canonical editorial projection: **ghoulhouse-landing/src/commercial/catalog.json**. Growth carries an exact vendored snapshot from this source, not an independently edited catalogue. Revision `owner-prices-2027-01-02-v1`; SHA-256 `bb4812e9744713d69bbf5bd3e0731a8df93d6e9a701bc578aa39a87199f9d406`. CI checks the expected source hash in each repository and validates codes, prices and terms; cross-repo equality is verified in delivery evidence. To change prices update the Studio source under owner approval, propagate the exact bytes and reviewed hash to Growth, and review both PRs together. A stale replica must fail CI. This is a price projection, **not an approved OS catalogue release or a parallel CRM**. Real OS catalogue/version/product IDs are null and hasOSCatalogBinding returns false. No automatic catalogue writes or releases.

990/1500/2490 EUR monthly net, ALV added; Studio Core min3 months only. No guessed Growth term, Pro2990 or invented bundle cost allocation. Cost centres retained; exact allocation and real OS identities remain BLOCKED. Historical legacy750 public product is not rewritten by this scoped change; production still requires explicit catalogue/route migration.

## BookingCTA and Calendar
Shared identical server-rendered BookingCTA implementation routes to /contact with allowlisted product code only, no PII in URL. Contact and booking are distinct. Calendar accepts only HTTPS calendar.google.com/calendar/appointments/schedules/<id> or calendar.app.google/<id>, no query/fragment/credentials/ports. Owner supplies GH_CALENDAR_BOOKING_URL and approval/duration20 flags after confirming actual organizer and slot duration. Host/path validation cannot establish duration/organizer on its own. Preview is blocked even with inherited production flags unless GH_CALENDAR_PREVIEW_LINK_APPROVED is explicitly true. No embed, API credentials, OAuth flow, event creation, email or calendar write. No fake booking link.

Actual calendar URL/organizer/20min schedule was not discoverable; the unavailable state is intentional, not a claim of completed booking integration. Redirecting out to Google does not prove an OS booking event. Event ID, tenant/contact matching, time-zone, reschedule/cancel/no-show and durable webhook/reconciliation contract remain BLOCKED.

## OS intake
Reuse existing per-repository hardened intake; Preview remains zero-delivery. Product selection is allowlisted server-side. Existing OS receiver schemas are not silently extended with new cost-centre/catalog fields; source and verified IDs require approved OS contract. No new DB/CRM, SaaS, mail sender or catalogue master. Inbound inquiry is not consent for outbound campaigns.

## Release boundary
No main merge, DNS/domain mutation, production deploy, production credentials or real lead/booking. Actual OS contract and catalogue identities, complete verified privacy, Calendar organizer/URL/duration and OS event sync, WAF and final owner release approval remain required. Existing approval flags are not activated.

## Rollback
Close this isolated PR before release. No migration/data rollback needed. Retain old paths and no-send Preview semantics. Never remove existing suppression records or change production catalogue history. Exact published commit and CI/Preview outcomes are maintained in the PR review.

## Implemented route/mapping boundaries
Studio /contact reuses the existing native StudioInquiryForm and /api/studio/leads. Studio Core productCode is allowlisted and appended server-side with catalogue revision to the existing bounded message; invalid other-brand codes cannot be posted to Studio attribution. Existing /studio remains functional and the confirmation redirects there to preserve the scoped receipt cookie. Other-brand selection on Studio is explicitly unavailable rather than sent to the wrong cost centre or linked blindly into the currently non-working Growth DNS host.

Growth /contact reuses QualificationForm and /api/contact, allowlists Growth product selection, maps it server-side to a product code/revision in existing message text, and retains timeout/UUID/receipt semantics. Existing /kartoitus is retained for compatibility; new route inventory is 10 content pages, not falsely described as the old nine. No new top-level fields are imposed on the unapproved OS HTTP contract.

BookingCTA and catalogue/booking helper files are byte-identical in both candidate trees. This delivery proves snapshot equality, not a live OS catalogue API or automatic cross-repo releases. CI's pinned hash forces a deliberate owner-reviewed change/propagation; it does not approve missing OS IDs or validate actual Calendar availability.

## Local QA
TypeScript/ESLint/optimized Next15 build PASS; 87 Node regression tests PASS, including Calendar URL/Preview approval tests, product tampering, and existing generic intake/receipt compatibility. Local /contact responsive/axe/native-submit evidence is attached to the review. No new dependency or asset overwrite.

## Remaining release requirements
BLOCKED: exact approved Google Calendar schedule URL/organizer and verified20min duration; OS calendar event-ID/tenant/contact/reschedule/cancel reconciliation contract; approved real OS intake and catalogue/product IDs; bundle cost allocation; complete privacy and abuse-control UAT. Sending an inquiry, opening Calendar and a confirmed booking remain distinct. No appointment success or paid customer event is manufactured by UI navigation.

## CI publication boundary
GitHub publisher cannot modify workflow files; no workflow change is included. Catalogue hash verification runs through the existing npm run lint command, already required by each current CI workflow. No workflow permission, bypass or protection change requested.
