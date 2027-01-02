# GH_STUDIO_INDUSTRIAL_EDITORIAL_IMPLEMENTATION_V1 — P1–P3

Approved route namespace: /studio. Implemented /studio, /studio/services, /studio/about plus inert /studio/contact so navigation and CTAs have a real destination. P4 work/cases and P5 pricing/journal remain unimplemented; do not link to unfinished routes.

This branch is review-only. **Do not merge its vercel.json into main.** The branch replaces deployment build configuration with an allowlisted, static Studio export instead of the full marketing application. The original production cron and function config remain on main. Before any eventual merger, restore/review production deployment configuration and complete P4–P8 with separate approval.

The isolated export builder copies only Studio presentation components, content, and the licensed Montserrat font into a temporary Next.js project. No production API, middleware, env file, client references, global analytics, database/Stripe/Resend code, cron or form is exported. Build subprocess receives only a limited OS environment. Production deployment mode is refused. Strict CSP blocks form posts and external connections; robots block indexing. This is data/functional isolation, not an authentication guarantee. Do not put confidential content in the preview.

Master palette is unchanged, ordinary textual branding until exact master logo match and publication rights, no fabricated cases, photos, results or prices. Contact page is intentionally inactive until the native intake gate. No production system is invoked.
