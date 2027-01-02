/** The explicit Preview path cannot call any production receiver, even if a
 * deployment inherits STUDIO_LEADS_ENABLED or production credentials. */
export function isStudioPreview() {
  return process.env.VERCEL_ENV === 'preview' ||
    (process.env.VERCEL_ENV !== 'production' && process.env.STUDIO_PREVIEW_MODE === 'true');
}

/** Independent release authorization, false by default. Never configure before
 * catalogue, ownership, native receiver/notification and privacy gates pass. */
export function isStudioLive() {
  return process.env.VERCEL_ENV === 'production' &&
    process.env.STUDIO_LEADS_ENABLED === 'true' &&
    process.env.STUDIO_RELEASE_APPROVED === 'true';
}

export function isStudioReceipt(value: unknown): value is string {
  return typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

/** Approved paper pricing is available only in the explicitly isolated review,
 * including the owner-approved Vercel environment protected by SSO. Production
 * remains quote-only until independently approved catalogue/release work. */
export function isStudioPricingReview() {
  return isStudioPreview();
}
